/* The test grid on the Local AI Lab page.
   Without this file the page still works: every task description is simply open.
   With it, one task is open at a time on a laptop, and rows open and close on a phone. */

const wrap = document.querySelector(".grid-wrap");
const wide = window.matchMedia("(min-width: 62rem)");   // same width as in style.css
const rows = [...document.querySelectorAll("#grid tr[data-task]")];
let chosen = "index";                                    // the row that is open at the start

// Open or close one row and tell screen readers about it.
function setOpen(row, open) {
  row.classList.toggle("is-open", open);
  row.querySelector("button").setAttribute("aria-expanded", String(open));
  document.getElementById("task-" + row.dataset.task).hidden = !open;
}

// Open one row and close all the others.
function showOnly(task) {
  rows.forEach((row) => setOpen(row, row.dataset.task === task));
}

rows.forEach((row) => {
  const task = row.dataset.task;

  // Turn the row name into a real button, so it works with a keyboard.
  const name = row.querySelector(".task-name");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "task-name";
  button.setAttribute("aria-controls", "task-" + task);
  button.append(...name.childNodes);
  name.replaceWith(button);

  button.addEventListener("click", () => {
    if (wide.matches) {
      chosen = task;
      showOnly(task);
    } else {
      setOpen(row, !row.classList.contains("is-open"));
    }
  });

  // On a laptop, moving the mouse over a row is enough to see the task.
  row.addEventListener("mouseenter", () => { if (wide.matches) showOnly(task); });
  button.addEventListener("focus", () => { if (wide.matches) showOnly(task); });
});

// When the mouse leaves the table, go back to the chosen row.
document.getElementById("grid").addEventListener("mouseleave", () => {
  if (wide.matches) showOnly(chosen);
});

// If the window changes size, start again from the chosen row.
wide.addEventListener("change", () => showOnly(chosen));

wrap.classList.add("has-panel");
showOnly(chosen);
