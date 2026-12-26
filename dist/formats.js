export const formats = {
  landscape: { width: 960, height: 600 },
  square: { width: 960, height: 960 },
  portrait: { width: 768, height: 960 },
};

// Fit without stretching and center the part that extends beyond the canvas.
export function cover(width, height, target) {
  const scale = Math.max(target.width / width, target.height / height);
  return { scale, x: (target.width - width * scale) / 2, y: (target.height - height * scale) / 2 };
}
