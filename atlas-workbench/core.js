"use strict";

const AtlasCore = (() => {
  const imageSize = 1024;
  const cellSize = 256;
  const padding = 4;
  const textureSize = cellSize - 2 * padding;

  function fixedSlotBounds(slot) {
    const cellX = (slot % 4) * cellSize;
    const cellY = Math.floor(slot / 4) * cellSize;
    const x = cellX + padding;
    const y = cellY + padding;
    return {
      slot,
      x,
      y,
      width: textureSize,
      height: textureSize,
      cellX,
      cellY,
      cellSize,
      padding,
      u0: x / imageSize,
      v0: y / imageSize,
      u1: (x + textureSize) / imageSize,
      v1: (y + textureSize) / imageSize,
    };
  }

  function validateQuad(points, width, height) {
    if (
      !Array.isArray(points) ||
      points.length !== 4 ||
      !points.every(
        (point) =>
          point &&
          Number.isFinite(point.x) &&
          Number.isFinite(point.y) &&
          point.x >= 0 &&
          point.x < width &&
          point.y >= 0 &&
          point.y < height,
      )
    )
      return false;

    return points.every((a, index) => {
      const b = points[(index + 1) % 4];
      const c = points[(index + 2) % 4];
      return (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x) > 1e-6;
    });
  }

  function solveHomography(source, target) {
    const rows = source.flatMap(({ x, y }, index) => {
      const { x: u, y: v } = target[index];
      return [
        [x, y, 1, 0, 0, 0, -u * x, -u * y, u],
        [0, 0, 0, x, y, 1, -v * x, -v * y, v],
      ];
    });

    for (let column = 0; column < 8; column++) {
      let pivot = column;
      for (let row = column + 1; row < 8; row++) {
        if (Math.abs(rows[row][column]) > Math.abs(rows[pivot][column]))
          pivot = row;
      }
      [rows[column], rows[pivot]] = [rows[pivot], rows[column]];
      const divisor = rows[column][column];
      if (Math.abs(divisor) < 1e-10)
        throw new Error("These corners cannot be straightened.");
      rows[column] = rows[column].map((value) => value / divisor);
      for (let row = 0; row < 8; row++) {
        if (row === column) continue;
        const scale = rows[row][column];
        rows[row] = rows[row].map(
          (value, index) => value - scale * rows[column][index],
        );
      }
    }
    return rows.map((row) => row[8]);
  }

  function mapPoint(matrix, { x, y }) {
    const scale = matrix[6] * x + matrix[7] * y + 1;
    return {
      x: (matrix[0] * x + matrix[1] * y + matrix[2]) / scale,
      y: (matrix[3] * x + matrix[4] * y + matrix[5]) / scale,
    };
  }

  function validateProject(project) {
    const reject = (error) => ({ valid: false, errors: [error] });
    const label = (value, length) =>
      typeof value === "string" && value.length > 0 && value.length <= length;
    const dimension = (value) =>
      Number.isInteger(value) && value >= 2 && value <= 4096;
    if (
      !project ||
      project.version !== 1 ||
      project.atlasSize !== 1024 ||
      project.grid !== 4 ||
      project.padding !== 4
    )
      return reject("This project format is unsupported.");
    if (
      !Array.isArray(project.sources) ||
      project.sources.length < 1 ||
      project.sources.length > 32
    ) {
      return reject("A project must contain between one and 32 source images.");
    }
    const sources = new Map();
    let total = 0;
    for (const source of project.sources) {
      if (
        !source ||
        !label(source.id, 200) ||
        sources.has(source.id) ||
        !label(source.name, 200) ||
        !dimension(source.width) ||
        !dimension(source.height) ||
        typeof source.dataURL !== "string" ||
        !/^data:image\/(png|jpeg);base64,[a-z0-9+/=]+$/i.test(source.dataURL)
      ) {
        return reject("A source image has invalid data or dimensions.");
      }
      total += source.dataURL.length;
      if (total > 40000000)
        return reject("Embedded source images exceed the 40 MB project limit.");
      sources.set(source.id, source);
    }
    if (
      !sources.has(project.activeSourceId) ||
      !Array.isArray(project.tiles) ||
      project.tiles.length > 16
    ) {
      return reject("The active source or atlas tiles are invalid.");
    }
    const slots = new Set();
    for (const tile of project.tiles) {
      const source = tile && sources.get(tile.sourceId);
      if (
        !source ||
        !Number.isInteger(tile.slot) ||
        tile.slot < 0 ||
        tile.slot >= 16 ||
        slots.has(tile.slot) ||
        !label(tile.name, 100) ||
        !validateQuad(tile.quad, source.width, source.height)
      ) {
        return reject("An atlas tile has an invalid slot, source, or region.");
      }
      slots.add(tile.slot);
    }
    return { valid: true, errors: [] };
  }

  return {
    fixedSlotBounds,
    validateQuad,
    solveHomography,
    mapPoint,
    validateProject,
  };
})();
