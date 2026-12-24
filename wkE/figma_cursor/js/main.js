const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll("[data-scroll]").forEach((el) => {
  el.addEventListener("click", (event) => {
    const target = document.querySelector(el.getAttribute("data-scroll"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
