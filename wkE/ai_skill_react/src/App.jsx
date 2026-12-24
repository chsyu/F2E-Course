import { useState } from "react";
import PageHeader from "./components/PageHeader.jsx";
import RecordPanel from "./components/RecordPanel.jsx";
import TodoList from "./components/TodoList.jsx";
import WeekLog from "./components/WeekLog.jsx";
import WeekMetrics from "./components/WeekMetrics.jsx";
import WeekStats from "./components/WeekStats.jsx";
import { initialTodos } from "./data/week.js";

export default function App() {
  const [isRecordOpen, setIsRecordOpen] = useState(false);
  const [todos, setTodos] = useState(initialTodos);

  function handleToggleRecord() {
    setIsRecordOpen((open) => !open);
  }

  function handleMarkDone(todoId) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== todoId));
  }

  return (
    <div className="min-h-screen bg-canvas font-sans text-base text-moss antialiased">
      <main className="mx-auto max-w-3xl space-y-10 px-6 py-12 md:px-10 md:py-16">
        <PageHeader isRecordOpen={isRecordOpen} onToggleRecord={handleToggleRecord} />
        {isRecordOpen ? <RecordPanel /> : null}
        <WeekMetrics />
        <WeekStats />
        <WeekLog />
        <TodoList todos={todos} onMarkDone={handleMarkDone} />
      </main>
    </div>
  );
}
