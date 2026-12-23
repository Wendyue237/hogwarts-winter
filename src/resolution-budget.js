// Measure sustained throughput, not a single slow frame while an interior
// compiles. A longer recovery window avoids changing scale on every cut.
export function createResolutionBudget() {
  const scales = [1, 0.88, 0.77, 0.68];
  let level = 0,
    elapsed = 0,
    frames = 0,
    headroom = 0;
  const reset = () => {
    elapsed = 0;
    frames = 0;
    headroom = 0;
  };
  return {
    get scale() {
      return scales[level];
    },
    reset,
    observe(ms) {
      if (ms <= 0 || ms >= 600) {
        reset();
        return false;
      }
      elapsed += Math.min(100, ms);
      frames++;
      if (elapsed < 2700) return false;
      const mean = elapsed / frames;
      elapsed = frames = 0;
      headroom = mean < 18.4 ? headroom + 1 : 0;
      if (mean > 25.8 && level < scales.length - 1) {
        level++;
      } else if (level > 0 && headroom >= 4) {
        level--;
      } else return false;
      reset();
      return true;
    },
  };
}
