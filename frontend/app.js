// Relative URL: nginx forwards /api/* to the backend container,
// so the browser only ever talks to one origin (no CORS needed).
const API = "/api/tasks";

const list = document.getElementById("list");
const empty = document.getElementById("empty");
const errorBox = document.getElementById("error");
const form = document.getElementById("add-form");
const input = document.getElementById("new-title");

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.hidden = !msg;
}

async function request(url, options) {
  try {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error("Request failed (" + res.status + ")");
    showError("");
    return res.status === 204 ? null : await res.json();
  } catch (err) {
    showError("Could not reach the API: " + err.message);
    throw err;
  }
}

function render(tasks) {
  list.innerHTML = "";
  empty.hidden = tasks.length > 0;

  for (const task of tasks) {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.addEventListener("change", async () => {
      await request(API + "/" + task.id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: check.checked }),
      });
      load();
    });

    const text = document.createElement("span");
    text.textContent = task.title; // textContent avoids HTML injection

    const del = document.createElement("button");
    del.className = "del";
    del.textContent = "Delete";
    del.addEventListener("click", async () => {
      await request(API + "/" + task.id, { method: "DELETE" });
      load();
    });

    li.append(check, text, del);
    list.appendChild(li);
  }
}

async function load() {
  try {
    render(await request(API));
  } catch (_) { /* error already shown */ }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  await request(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  input.value = "";
  load();
});

load();
