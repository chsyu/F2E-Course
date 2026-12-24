(function () {
  const openButton = document.querySelector("[data-record-open]");
  const panel = document.querySelector("[data-record-panel]");
  const form = document.querySelector("[data-record-form]");
  const status = document.querySelector("[data-record-status]");
  const todoList = document.querySelector("[data-todo-list]");
  const todoCount = document.querySelector("[data-todo-count]");

  if (!openButton || !panel || !form || !status || !todoList || !todoCount) {
    return;
  }

  function setPanelOpen(open) {
    panel.hidden = !open;
    openButton.setAttribute("aria-expanded", String(open));
    if (open) {
      const firstField = form.querySelector("input, textarea");
      if (firstField) {
        firstField.focus();
      }
    }
  }

  function updateTodoCount() {
    const remaining = todoList.querySelectorAll("[data-todo-item]").length;
    todoCount.textContent = "剩餘 " + remaining + " 項";
  }

  openButton.addEventListener("click", function () {
    setPanelOpen(panel.hidden);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const noteField = form.querySelector("[name='note']");
    const note = noteField ? noteField.value.trim() : "";

    if (!note) {
      status.textContent = "請先寫下今天的紀錄。";
      return;
    }

    status.textContent = "已記下今日紀錄。";
    form.reset();
    setPanelOpen(true);
  });

  todoList.querySelectorAll("[data-todo-done]").forEach(function (button) {
    button.addEventListener("click", function () {
      const item = button.closest("[data-todo-item]");
      if (item) {
        item.remove();
        updateTodoCount();
      }
    });
  });
})();
