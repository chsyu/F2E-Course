import { weekLabel } from "../data/week.js";

export default function PageHeader({ isRecordOpen, onToggleRecord }) {
  return (
    <header className="flex flex-col gap-6 min-[28rem]:flex-row min-[28rem]:items-end min-[28rem]:justify-between">
      <div className="space-y-3">
        <p className="text-base text-mist">{weekLabel}</p>
        <h1 className="text-4xl font-medium tracking-tight">晨間日常紀錄</h1>
        <p className="max-w-xl text-base leading-8 text-mist">
          這週把閱讀、太極、慢跑和筆記記在同一頁。先看本週狀態，再補上今天的內容。
        </p>
      </div>
      <button
        type="button"
        aria-expanded={isRecordOpen}
        aria-controls="record-panel"
        onClick={onToggleRecord}
        className="self-start whitespace-nowrap rounded-full bg-leaf px-6 py-3 text-base font-medium text-white transition-colors hover:bg-leaf-deep min-[28rem]:self-auto"
      >
        新增今日紀錄
      </button>
    </header>
  );
}
