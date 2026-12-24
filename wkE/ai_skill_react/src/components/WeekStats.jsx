import { weekStats } from "../data/week.js";
import Section from "./Section.jsx";

export default function WeekStats() {
  return (
    <Section labelledBy="week-stats-heading">
      <h2 id="week-stats-heading" className="text-2xl font-medium">
        其他本週數字
      </h2>
      <dl className="mt-5 grid grid-cols-1 gap-6 min-[28rem]:grid-cols-3">
        {weekStats.map((stat) => (
          <div key={stat.id}>
            <dt className="text-base text-mist">{stat.label}</dt>
            <dd className="mt-2 text-2xl font-medium">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-base leading-8 text-mist">
        7 篇筆記裡有 3 篇是課程紀錄，其餘是閱讀摘錄。
      </p>
    </Section>
  );
}
