"use strict";
const $ = (id) => document.getElementById(id),
  C = AtlasCore;
let state = {
    version: 1,
    atlasSize: 1024,
    grid: 4,
    padding: 4,
    activeSourceId: "demo",
    sources: [],
    tiles: [],
  },
  images = new Map(),
  selected = 2,
  quad = [],
  undoStack = [],
  redoStack = [],
  busy = false;
const src = $("sourceCanvas"),
  sc = src.getContext("2d"),
  atlas = $("atlas"),
  ac = atlas.getContext("2d"),
  preview = $("preview"),
  pc = preview.getContext("2d");
function status(message, error = false) {
  $("status").textContent = message;
  $("status").classList.toggle("error", error);
}
function active() {
  return state.sources.find((s) => s.id === state.activeSourceId);
}
function setBusy(value) {
  busy = value;
  document.querySelector("header").inert = value;
  document.querySelector(".workspace").inert = value;
  document.querySelector(".workspace").setAttribute("aria-busy", String(value));
}
function clone(v) {
  return JSON.parse(JSON.stringify(v));
}
function snapshot() {
  return {
    state: clone(state),
    selected,
    quad: clone(quad),
    name: $("regionName").value,
    imageRefs: new Map(images),
  };
}
function record() {
  undoStack.push(snapshot());
  if (undoStack.length > 25) undoStack.shift();
  redoStack = [];
}
function restore(s) {
  state = clone(s.state);
  images = new Map(s.imageRefs);
  selected = s.selected;
  quad = clone(s.quad);
  $("regionName").value = s.name;
  render();
}
function download(blob, name) {
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function png(canvas, name) {
  canvas.toBlob((b) => {
    if (b) download(b, name);
    else status("PNG export failed. Please try a smaller source.", true);
  }, "image/png");
}
function safeName(name) {
  return (
    (name || "texture").replace(/[^a-zA-Z0-9_-]+/g, "-").slice(0, 65) ||
    "texture"
  );
}
function jsonDownload(data, name) {
  download(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
    name,
  );
}
function decode(dataURL) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () =>
      reject(new Error("A source image could not be decoded."));
    im.src = dataURL;
  });
}
function readData(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(new Error("Could not read that file."));
    r.readAsDataURL(file);
  });
}
function fullQuad(s) {
  return [
    { x: 0, y: 0 },
    { x: s.width - 1, y: 0 },
    { x: s.width - 1, y: s.height - 1 },
    { x: 0, y: s.height - 1 },
  ];
}
function raster(sourceId, q) {
  const img = images.get(sourceId);
  if (!img) throw new Error("Source image unavailable.");
  const temp = document.createElement("canvas");
  temp.width = img.naturalWidth;
  temp.height = img.naturalHeight;
  const tc = temp.getContext("2d", { willReadFrequently: true });
  tc.drawImage(img, 0, 0);
  const input = tc.getImageData(0, 0, temp.width, temp.height),
    out = document.createElement("canvas");
  out.width = 248;
  out.height = 248;
  const oc = out.getContext("2d"),
    pixels = oc.createImageData(248, 248),
    H = C.solveHomography(
      [
        { x: 0, y: 0 },
        { x: 247, y: 0 },
        { x: 247, y: 247 },
        { x: 0, y: 247 },
      ],
      q,
    );
  for (let y = 0; y < 248; y++)
    for (let x = 0; x < 248; x++) {
      const p = C.mapPoint(H, { x, y }),
        sx = Math.max(0, Math.min(temp.width - 1, p.x)),
        sy = Math.max(0, Math.min(temp.height - 1, p.y)),
        ix = Math.floor(sx),
        iy = Math.floor(sy),
        jx = Math.min(ix + 1, temp.width - 1),
        jy = Math.min(iy + 1, temp.height - 1),
        fx = sx - ix,
        fy = sy - iy;
      for (let k = 0; k < 4; k++)
        pixels.data[(y * 248 + x) * 4 + k] =
          input.data[(iy * temp.width + ix) * 4 + k] * (1 - fx) * (1 - fy) +
          input.data[(iy * temp.width + jx) * 4 + k] * fx * (1 - fy) +
          input.data[(jy * temp.width + ix) * 4 + k] * (1 - fx) * fy +
          input.data[(jy * temp.width + jx) * 4 + k] * fx * fy;
    }
  oc.putImageData(pixels, 0, 0);
  return out;
}
function drawSource() {
  const s = active();
  src.width = s.width;
  src.height = s.height;
  sc.drawImage(images.get(s.id), 0, 0);
  const scale = Math.max(1, s.width / 500),
    valid = C.validateQuad(quad, s.width, s.height);
  sc.lineWidth = 2.5 * scale;
  sc.strokeStyle = valid ? "#d8f697" : "#e35d38";
  sc.fillStyle = "#d8f69725";
  sc.beginPath();
  quad.forEach((p, i) => (i ? sc.lineTo(p.x, p.y) : sc.moveTo(p.x, p.y)));
  sc.closePath();
  sc.fill();
  sc.stroke();
  quad.forEach((p, i) => {
    sc.beginPath();
    sc.arc(p.x, p.y, 8 * scale, 0, Math.PI * 2);
    sc.fillStyle = "#172a37";
    sc.fill();
    sc.strokeStyle = "#fff";
    sc.lineWidth = 2 * scale;
    sc.stroke();
    sc.fillStyle = "#fff";
    sc.font = `bold ${10 * scale}px sans-serif`;
    sc.textAlign = "center";
    sc.textBaseline = "middle";
    sc.fillText(String(i + 1), p.x, p.y);
  });
  $("sourceCaption").textContent = `${s.name} · ${s.width} × ${s.height}px`;
  syncCoords();
}
function updatePreview() {
  const s = active();
  pc.clearRect(0, 0, 248, 248);
  const valid = C.validateQuad(quad, s.width, s.height);
  $("commit").disabled = !valid || busy;
  $("exportTile").disabled = !valid || busy;
  if (valid) pc.drawImage(raster(s.id, quad), 0, 0);
  else
    status(
      "Corners must form a convex four-sided region without crossing. Move a handle or reset corners.",
      true,
    );
}
function drawAtlas() {
  ac.clearRect(0, 0, 1024, 1024);
  ac.imageSmoothingEnabled = false;
  for (const t of state.tiles) {
    const tile = raster(t.sourceId, t.quad),
      b = C.fixedSlotBounds(t.slot),
      x = b.x,
      y = b.y,
      w = b.width,
      p = b.padding;
    ac.drawImage(tile, x, y);
    ac.drawImage(tile, 0, 0, w, 1, x, y - p, w, p);
    ac.drawImage(tile, 0, w - 1, w, 1, x, y + w, w, p);
    ac.drawImage(tile, 0, 0, 1, w, x - p, y, p, w);
    ac.drawImage(tile, w - 1, 0, 1, w, x + w, y, p, w);
    for (const [sx, sy, dx, dy] of [
      [0, 0, x - p, y - p],
      [w - 1, 0, x + w, y - p],
      [0, w - 1, x - p, y + w],
      [w - 1, w - 1, x + w, y + w],
    ])
      ac.drawImage(tile, sx, sy, 1, 1, dx, dy, p, p);
  }
}
function refreshSlots() {
  const t = state.tiles.find((t) => t.slot === selected),
    b = C.fixedSlotBounds(selected);
  [...$("slots").children].forEach((el, i) => {
    const tile = state.tiles.find((t) => t.slot === i);
    el.classList.toggle("selected", i === selected);
    el.setAttribute("aria-pressed", String(i === selected));
    el.setAttribute(
      "aria-label",
      `Slot ${i + 1}: ${tile ? tile.name : "empty"}`,
    );
  });
  $("count").textContent = `${state.tiles.length} / 16 used`;
  $("slotTitle").textContent =
    `Slot ${String(selected + 1).padStart(2, "0")} · ${t ? t.name : "Empty"}`;
  $("slotDescription").textContent =
    `Content: x ${b.x}, y ${b.y} · ${b.width} × ${b.height}px. ${t ? "Replace this tile without moving any other slot." : "Ready for a new texture."}`;
  $("commit").textContent = t ? "Replace selected slot" : "Fill selected slot";
  $("clearSlot").disabled = !t;
  $("undo").disabled = !undoStack.length;
  $("redo").disabled = !redoStack.length;
}
function render() {
  const select = $("sourceSelect");
  select.replaceChildren();
  for (const s of state.sources) {
    const o = document.createElement("option");
    o.value = s.id;
    o.textContent = s.name;
    select.append(o);
  }
  select.value = state.activeSourceId;
  drawSource();
  updatePreview();
  drawAtlas();
  refreshSlots();
}
function syncCoords() {
  const p = quad[Number($("cornerSelect").value)];
  $("cornerX").value = Math.round(p.x);
  $("cornerY").value = Math.round(p.y);
  $("cornerX").max = active().width - 1;
  $("cornerY").max = active().height - 1;
}
function chooseSlot(i) {
  selected = i;
  const t = state.tiles.find((t) => t.slot === i);
  if (t) {
    state.activeSourceId = t.sourceId;
    quad = clone(t.quad);
    $("regionName").value = t.name;
  } else $("regionName").value = "New texture";
  render();
}
for (let i = 0; i < 16; i++) {
  const b = document.createElement("button");
  b.className = "slot";
  const span = document.createElement("span");
  span.textContent = String(i + 1).padStart(2, "0");
  b.append(span);
  b.onclick = () => chooseSlot(i);
  $("slots").append(b);
}
$("importImage").onclick = () => $("imageFile").click();
$("openProject").onclick = () => $("projectFile").click();
$("imageFile").onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  setBusy(true);
  status("Reading image on your device…");
  try {
    if (!["image/png", "image/jpeg"].includes(file.type))
      throw new Error("Please choose a PNG or JPEG image.");
    if (file.size > 20 * 1024 * 1024)
      throw new Error("Image files must be smaller than 20 MB.");
    if (state.sources.length >= 32)
      throw new Error(
        "A project supports at most 32 source images per project.",
      );
    const dataURL = await readData(file);
    if (
      state.sources.reduce((n, s) => n + s.dataURL.length, 0) + dataURL.length >
      40000000
    )
      throw new Error(
        "This project has reached its 40 MB embedded-image limit. Use smaller images or open a different project.",
      );
    const im = await decode(dataURL);
    if (
      im.naturalWidth < 2 ||
      im.naturalHeight < 2 ||
      im.naturalWidth > 4096 ||
      im.naturalHeight > 4096
    )
      throw new Error("Use an image between 2 and 4096 pixels on each side.");
    record();
    const id =
      "image-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
    images.set(id, im);
    state.sources.push({
      id,
      name: file.name.slice(0, 200),
      dataURL,
      width: im.naturalWidth,
      height: im.naturalHeight,
    });
    state.activeSourceId = id;
    quad = fullQuad(active());
    $("regionName").value = file.name.replace(/\.[^.]+$/, "").slice(0, 100);
    render();
    status(
      "Image loaded. Adjust the four corners, then fill or replace the selected slot.",
    );
  } catch (err) {
    status(err.message, true);
  } finally {
    setBusy(false);
    render();
  }
};
$("projectFile").onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  setBusy(true);
  status("Opening project and checking embedded images…");
  try {
    if (file.size > 50 * 1024 * 1024)
      throw new Error("Project files must be smaller than 50 MB.");
    const candidate = JSON.parse(await file.text()),
      check = C.validateProject(candidate);
    if (!check.valid) throw new Error(check.errors[0]);
    const staged = new Map();
    for (const s of candidate.sources) {
      const im = await decode(s.dataURL);
      if (im.naturalWidth !== s.width || im.naturalHeight !== s.height)
        throw new Error(
          "Saved image dimensions do not match the embedded image.",
        );
      staged.set(s.id, im);
    }
    record();
    images = staged;
    state = clone(candidate);
    selected = state.tiles.length ? state.tiles[0].slot : 0;
    const tile = state.tiles.find((t) => t.slot === selected);
    if (tile) {
      state.activeSourceId = tile.sourceId;
      quad = clone(tile.quad);
      $("regionName").value = tile.name;
    } else {
      quad = fullQuad(active());
      $("regionName").value = "New texture";
    }
    status(
      "Project opened. Embedded source images and fixed tile positions restored.",
    );
  } catch (err) {
    status(
      "Could not open project: " +
        (err instanceof SyntaxError
          ? "The file is not valid JSON."
          : err.message) +
        " Your current project is unchanged.",
      true,
    );
  } finally {
    setBusy(false);
    render();
  }
};
$("saveProject").onclick = () => {
  jsonDownload(state, "atlas-workbench-project.json");
  status(
    "Project downloaded with embedded images and placed tiles. Unapplied corner edits are not saved; use Fill / Replace first.",
  );
};
$("sourceSelect").onchange = (e) => {
  state.activeSourceId = e.target.value;
  quad = fullQuad(active());
  drawSource();
  updatePreview();
};
$("resetCorners").onclick = () => {
  quad = fullQuad(active());
  drawSource();
  updatePreview();
  status("Selection reset to the full image.");
};
$("cornerSelect").onchange = syncCoords;
$("setCorner").onclick = () => {
  const x = Number($("cornerX").value),
    y = Number($("cornerY").value);
  if (!Number.isFinite(x) || !Number.isFinite(y))
    return status("Enter numeric corner coordinates.", true);
  quad[Number($("cornerSelect").value)] = {
    x: Math.max(0, Math.min(active().width - 1, x)),
    y: Math.max(0, Math.min(active().height - 1, y)),
  };
  drawSource();
  updatePreview();
};
let dragging = -1;
function pointerPos(e) {
  const r = src.getBoundingClientRect();
  return {
    x: Math.max(
      0,
      Math.min(src.width - 1, ((e.clientX - r.left) * src.width) / r.width),
    ),
    y: Math.max(
      0,
      Math.min(src.height - 1, ((e.clientY - r.top) * src.height) / r.height),
    ),
  };
}
src.onpointerdown = (e) => {
  const p = pointerPos(e),
    r = src.getBoundingClientRect();
  let best = Infinity;
  quad.forEach((q, i) => {
    const d = Math.hypot(
      ((p.x - q.x) * r.width) / src.width,
      ((p.y - q.y) * r.height) / src.height,
    );
    if (d < best) {
      best = d;
      dragging = i;
    }
  });
  if (best > 35) {
    dragging = -1;
    return;
  }
  src.setPointerCapture(e.pointerId);
  $("cornerSelect").value = String(dragging);
};
src.onpointermove = (e) => {
  if (dragging < 0) return;
  quad[dragging] = pointerPos(e);
  drawSource();
};
function finishDrag() {
  if (dragging >= 0) {
    dragging = -1;
    updatePreview();
  }
}
src.onpointerup = finishDrag;
src.onpointercancel = finishDrag;
$("commit").onclick = () => {
  const name = $("regionName").value.trim();
  if (!name) return status("Give this texture a name before placing it.", true);
  if (!C.validateQuad(quad, active().width, active().height))
    return status("Choose a valid four-corner region first.", true);
  const replaced = state.tiles.some((t) => t.slot === selected);
  record();
  state.tiles = state.tiles.filter((t) => t.slot !== selected);
  state.tiles.push({
    slot: selected,
    name: name.slice(0, 100),
    sourceId: state.activeSourceId,
    quad: clone(quad),
  });
  state.tiles.sort((a, b) => a.slot - b.slot);
  drawAtlas();
  refreshSlots();
  status(
    `Slot ${selected + 1} ${replaced ? "replaced" : "filled"}. Every other tile kept its exact position.`,
  );
};
$("nextEmpty").onclick = () => {
  const i = Array.from({ length: 16 }, (_, i) => i).find(
    (i) => !state.tiles.some((t) => t.slot === i),
  );
  if (i === undefined)
    return status(
      "All 16 slots are full. Select an occupied slot to replace it, or clear a slot.",
      true,
    );
  chooseSlot(i);
  status(
    `Empty slot ${i + 1} selected. Adjust your source region and fill it.`,
  );
};
$("clearSlot").onclick = () => {
  record();
  state.tiles = state.tiles.filter((t) => t.slot !== selected);
  drawAtlas();
  refreshSlots();
  status(`Slot ${selected + 1} cleared. Other slots did not move.`);
};
$("undo").onclick = () => {
  if (!undoStack.length) return;
  redoStack.push(snapshot());
  restore(undoStack.pop());
  status("Last project edit undone.");
};
$("redo").onclick = () => {
  if (!redoStack.length) return;
  undoStack.push(snapshot());
  restore(redoStack.pop());
  status("Project edit restored.");
};
$("exportTile").onclick = () =>
  png(preview, safeName($("regionName").value) + ".png");
$("exportAtlas").onclick = () => {
  png(atlas, "atlas-1024.png");
  status("Atlas PNG downloaded. Export the UV manifest separately if needed.");
};
$("exportManifest").onclick = () => {
  jsonDownload(
    {
      format: "Atlas Workbench UV manifest",
      version: 1,
      image: "atlas-1024.png",
      width: 1024,
      height: 1024,
      origin: "top-left",
      uvConvention:
        "u increases right; v increases down; coordinates describe content edges, excluding padding",
      padding: 4,
      tiles: state.tiles.map((t) => ({
        name: t.name,
        ...C.fixedSlotBounds(t.slot),
      })),
    },
    "atlas-uv-manifest.json",
  );
  status(
    "UV manifest downloaded. Coordinates use a top-left origin and exclude the 4px padding.",
  );
};
async function init() {
  const c = document.createElement("canvas");
  c.width = c.height = 400;
  const x = c.getContext("2d");
  x.fillStyle = "#d8c8ae";
  x.fillRect(0, 0, 400, 400);
  for (let row = 0; row < 13; row++) {
    x.strokeStyle = "#bca989";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(0, row * 32);
    x.lineTo(400, row * 32);
    x.stroke();
    for (let col = 0; col < 7; col++) {
      let xx = col * 70 + (row % 2) * 35;
      x.beginPath();
      x.moveTo(xx, row * 32);
      x.lineTo(xx, row * 32 + 32);
      x.stroke();
    }
  }
  x.fillStyle = "#334b58";
  x.fillRect(35, 42, 146, 145);
  x.fillStyle = "#b0c8c2";
  x.fillRect(44, 51, 128, 127);
  x.fillStyle = "#607d81";
  x.fillRect(51, 58, 50, 51);
  x.fillRect(115, 58, 50, 51);
  x.fillRect(51, 122, 50, 49);
  x.fillRect(115, 122, 50, 49);
  x.fillStyle = "#f1ede0";
  x.fillRect(40, 112, 135, 7);
  x.fillRect(104, 49, 8, 128);
  x.fillStyle = "#c35c37";
  x.fillRect(217, 46, 145, 140);
  x.fillStyle = "#f9e8bc";
  x.font = "bold 21px sans-serif";
  x.textAlign = "center";
  x.fillText("WORKSHOP", 289, 96);
  x.font = "13px sans-serif";
  x.fillText("OPEN DAILY", 289, 124);
  x.fillRect(241, 139, 96, 3);
  x.fillStyle = "#3a5148";
  x.fillRect(36, 224, 146, 145);
  for (let i = 0; i < 7; i++) {
    x.fillStyle = i % 2 ? "#607463" : "#536956";
    x.fillRect(43 + i * 19, 231, 16, 131);
  }
  x.fillStyle = "#dcd294";
  x.beginPath();
  x.arc(155, 300, 5, 0, 7);
  x.fill();
  x.fillStyle = "#ece9d8";
  x.fillRect(217, 224, 145, 145);
  for (let r = 0; r < 6; r++)
    for (let col = 0; col < 6; col++) {
      x.fillStyle = (r + col) % 2 ? "#294655" : "#dce69b";
      x.fillRect(223 + col * 22, 230 + r * 22, 22, 22);
    }
  const dataURL = c.toDataURL("image/png"),
    im = await decode(dataURL);
  images.set("demo", im);
  state.sources = [
    {
      id: "demo",
      name: "Demo facade · illustration",
      dataURL,
      width: 400,
      height: 400,
    },
  ];
  state.tiles = [
    {
      slot: 0,
      name: "Workshop window",
      sourceId: "demo",
      quad: [
        { x: 35, y: 42 },
        { x: 180, y: 42 },
        { x: 180, y: 186 },
        { x: 35, y: 186 },
      ],
    },
    {
      slot: 1,
      name: "Workshop sign",
      sourceId: "demo",
      quad: [
        { x: 217, y: 46 },
        { x: 361, y: 46 },
        { x: 361, y: 185 },
        { x: 217, y: 185 },
      ],
    },
  ];
  quad = [
    { x: 217, y: 224 },
    { x: 361, y: 224 },
    { x: 361, y: 368 },
    { x: 217, y: 368 },
  ];
  $("regionName").value = "Calibration checker";
  render();
}
setBusy(true);
init()
  .then(() =>
    status("Sample ready. Select a slot to edit it, or import your own photo."),
  )
  .catch((error) =>
    status("Could not initialize the sample: " + error.message, true),
  )
  .finally(() => {
    setBusy(false);
    if (active()) updatePreview();
  });
