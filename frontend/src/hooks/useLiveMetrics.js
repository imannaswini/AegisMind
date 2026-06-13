import { useEffect, useState } from "react";
import {
  heroMetricBase,
  intelligenceMetricBase,
  threatFeed,
  threatSeriesBase
} from "../data/mockData";
import { clamp } from "../lib/utils";

function shiftMetric(metric, tick) {
  const variance = ((tick % 5) - 2) * (typeof metric.value === "number" ? 1 : 0);
  const nextValue =
    typeof metric.value === "number"
      ? Number((metric.value + variance * (metric.value > 100 ? 14 : 0.16)).toFixed(metric.value < 100 ? 1 : 0))
      : metric.value;

  return { ...metric, value: nextValue };
}

export function useLiveMetrics() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTick((current) => current + 1);
    }, 2400);

    return () => window.clearInterval(timer);
  }, []);

  const heroMetrics = heroMetricBase.map((metric) => shiftMetric(metric, tick));

  const intelligenceMetrics = intelligenceMetricBase.map((metric, index) => {
    if (metric.label === "Risk Score") {
      const nextValue = clamp(Number((metric.value + Math.sin((tick + index) / 2) * 0.6).toFixed(1)), 5.2, 8.4);
      return { ...metric, value: nextValue };
    }

    return shiftMetric(metric, tick + index);
  });

  const threatSeries = threatSeriesBase.map((point, index) => ({
    ...point,
    blocked: point.blocked + ((tick + index) % 4) * 6,
    warnings: point.warnings + ((tick + index) % 3) * 3,
    trust: clamp(point.trust - ((tick + index) % 3), 86, 96)
  }));

  const pulseFeed = threatFeed.map((event, index) => ({
    ...event,
    pulse: (tick + index) % 2 === 0
  }));

  return {
    heroMetrics,
    intelligenceMetrics,
    threatSeries,
    pulseFeed
  };
}
