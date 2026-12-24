import { weekLog } from "../data/week.js";
import Section from "./Section.jsx";

export default function WeekLog() {
  return (
    <Section labelledBy="week-log-heading">
      <h2 id="week-log-heading" className="text-2xl font-medium">
        本週紀事
      </h2>
      <ol className="mt-5 divide-y divide-line">
        {weekLog.map((entry) => (
          <li key={entry.id} className="py-5">
            <p className="text-base text-mist">{entry.date}</p>
            <p className="mt-1 text-lg">{entry.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
