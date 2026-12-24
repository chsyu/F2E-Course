import Section from "./Section.jsx";

export default function TodoList({ todos, onMarkDone }) {
  return (
    <Section labelledBy="todo-heading">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="todo-heading" className="text-2xl font-medium">
          今日待辦
        </h2>
        <span className="text-base text-mist">剩餘 {todos.length} 項</span>
      </div>

      <ul className="mt-4 divide-y divide-line">
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center justify-between gap-4 py-6">
            <div className="space-y-2">
              <p className="text-lg">{todo.title}</p>
              <p className="text-base text-mist">{todo.estimate}</p>
            </div>
            <button
              type="button"
              onClick={() => onMarkDone(todo.id)}
              className="shrink-0 text-base text-leaf"
            >
              標為完成
            </button>
          </li>
        ))}
      </ul>
    </Section>
  );
}
