import { useEffect, useRef, useState } from "react";
import Section from "./Section.jsx";

export default function RecordPanel() {
  const noteRef = useRef(null);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (noteRef.current) {
      noteRef.current.focus();
    }
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    if (!note.trim()) {
      setStatus("請先寫下今天的紀錄。");
      return;
    }

    setStatus("已記下今日紀錄。");
    setNote("");
  }

  return (
    <Section labelledBy="record-heading">
      <div id="record-panel">
        <h2 id="record-heading" className="text-2xl font-medium">
          今日紀錄
        </h2>
        <form className="mt-5 space-y-5" onSubmit={handleSubmit}>
          <label className="block space-y-2">
            <span className="text-base text-mist">今天完成了什麼</span>
            <textarea
              ref={noteRef}
              name="note"
              rows="4"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              className="w-full border border-line bg-canvas px-4 py-3 text-base text-moss"
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-full bg-leaf px-6 py-3 text-base font-medium text-white hover:bg-leaf-deep"
            >
              儲存今日紀錄
            </button>
          </div>
          <p className="text-base text-mist" role="status">
            {status}
          </p>
        </form>
      </div>
    </Section>
  );
}
