import { useEffect, useState } from "react";
import { formatCompact } from "../../lib/utils";

export default function AnimatedCounter({ value, suffix = "", compact = false }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 36;
    const startValue = displayValue;

    const animate = () => {
      frame += 1;
      const progress = frame / totalFrames;
      const nextValue = startValue + (value - startValue) * progress;

      if (frame < totalFrames) {
        setDisplayValue(nextValue);
        window.requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    const id = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(id);
  }, [value]);

  const resolved =
    typeof value === "number" && value % 1 !== 0 ? displayValue.toFixed(1) : Math.round(displayValue);

  return (
    <span>
      {compact ? formatCompact(Number(resolved)) : resolved}
      {suffix}
    </span>
  );
}
