import { coreMetrics } from "../data/week.js";
import Section from "./Section.jsx";

export default function WeekMetrics() {
  return (
    <Section label="本週核心指標">
      <div className="grid grid-cols-1 gap-8 min-[28rem]:grid-cols-3 min-[28rem]:gap-6">
        {coreMetrics.map((metric) => (
          <div key={metric.id}>
            <p className="text-base text-mist">{metric.label}</p>
            <p className="mt-3 whitespace-nowrap text-3xl font-medium tracking-tight">
              {metric.value}{" "}
              <span className="text-base font-normal text-mist">{metric.unit}</span>
            </p>
            <p className="mt-2 text-base text-mist">{metric.detail}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
