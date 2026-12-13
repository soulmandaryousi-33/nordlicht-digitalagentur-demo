"use strict";

const STORAGE_KEY = "nordlicht-bis-demo-tasks-v1";
const STATUSES = ["Offen", "In Bearbeitung", "In Prüfung", "Erledigt"];
const PROJECTS = ["Website-Relaunch", "Mobile App Kundenportal", "UX-Optimierung Kundenportal", "Online-Shop Erweiterung"];
const SEED_TASKS = [
  { id: "demo-1", title: "Startseite entwickeln", project: "Website-Relaunch", priority: "Hoch", status: "Offen" },
  { id: "demo-2", title: "Wireframes abstimmen", project: "Website-Relaunch", priority: "Mittel", status: "In Bearbeitung" },
  { id: "demo-3", title: "Login-Flow implementieren", project: "Mobile App Kundenportal", priority: "Hoch", status: "In Bearbeitung" },
  { id: "demo-4", title: "App-Prototyp freigeben", project: "Mobile App Kundenportal", priority: "Hoch", status: "In Prüfung" },
  { id: "demo-5", title: "Usability-Interview auswerten", project: "UX-Optimierung Kundenportal", priority: "Mittel", status: "Erledigt" },
  { id: "demo-6", title: "Produktfilter testen", project: "Online-Shop Erweiterung", priority: "Niedrig", status: "In Prüfung" }
];

function validTask(item) {
  return item && typeof item.id === "string" && typeof item.title === "string" &&
    PROJECTS.includes(item.project) && ["Hoch", "Mittel", "Niedrig"].includes(item.priority) && STATUSES.includes(item.status);
}
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.every(validTask)) return saved;
  } catch (e) { console.warn("Gespeicherte Testdaten konnten nicht gelesen werden", e); }
  return structuredClone(SEED_TASKS);
}
let tasks = loadTasks();
const board = document.querySelector("#board");
const search = document.querySelector("#search");
const projectFilter = document.querySelector("#project-filter");
const form = document.querySelector("#task-form");
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
  catch (e) { console.warn("Lokales Speichern nicht möglich", e); }
}
function element(name, className, value) {
  const node = document.createElement(name);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}
function makeTaskCard(task) {
  const card = element("article", "task");
  card.append(element("h3", "", task.title));
  card.append(element("span", "tag", task.project.split(" ")[0]));
  card.append(element("p", "project", task.project));
  const bottom = element("div", "task-bottom");
  const priorityClass = {Hoch:"high", Mittel:"medium", Niedrig:"low"}[task.priority];
  const priority = element("span", "priority " + priorityClass, task.priority);
  const select = element("select");
  select.setAttribute("aria-label", "Status für " + task.title + " ändern");
  for (const status of STATUSES) {
    const option = element("option", "", status);
    option.value = status;
    select.append(option);
  }
  select.value = task.status;
  select.addEventListener("change", () => {
    task.status = select.value;
    persist();
    render();
  });
  bottom.append(priority, select);
  card.append(bottom);
  return card;
}
function render() {
  const query = search.value.trim().toLocaleLowerCase("de");
  const selectedProject = projectFilter.value;
  const filtered = tasks.filter(task =>
    (!selectedProject || task.project === selectedProject) &&
    (!query || (task.title + " " + task.project).toLocaleLowerCase("de").includes(query))
  );
  board.replaceChildren();
  for (const status of STATUSES) {
    const lane = element("section", "lane");
    lane.dataset.status = status;
    const header = element("div", "lane-header");
    const title = element("span");
    title.append(element("span", "lane-dot"), document.createTextNode(status));
    const matching = filtered.filter(task => task.status === status);
    header.append(title, element("span", "count", String(matching.length)));
    lane.append(header);
    if (!matching.length) lane.append(element("p", "empty", "Keine Aufgaben in dieser Ansicht"));
    for (const task of matching) lane.append(makeTaskCard(task));
    board.append(lane);
  }
  document.querySelector("#metric-total").textContent = String(tasks.length);
  document.querySelector("#metric-open").textContent = String(tasks.filter(t => t.status === "Offen").length);
  document.querySelector("#metric-review").textContent = String(tasks.filter(t => t.status === "In Prüfung").length);
  document.querySelector("#metric-done").textContent = String(tasks.filter(t => t.status === "Erledigt").length);
}
function fillProjects() {
  for (const project of PROJECTS) {
    for (const select of [projectFilter, document.querySelector("#new-project")]) {
      const option = element("option", "", project);
      option.value = project;
      select.append(option);
    }
  }
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const title = String(data.get("title") || "").trim();
  const project = String(data.get("project") || "");
  const priority = String(data.get("priority") || "");
  if (!title || title.length > 90 || !PROJECTS.includes(project) || !["Hoch","Mittel","Niedrig"].includes(priority)) return;
  tasks.unshift({id: crypto.randomUUID(), title, project, priority, status: "Offen"});
  persist();
  form.reset();
  search.value = "";
  projectFilter.value = "";
  document.querySelector("#status-message").textContent = "Aufgabe „" + title + "“ erstellt (Status: Offen).";
  render();
});
document.querySelector("#reset-btn").addEventListener("click", () => {
  if (!window.confirm("Alle lokalen Änderungen verwerfen und Beispieldaten laden?")) return;
  tasks = structuredClone(SEED_TASKS);
  search.value = "";
  projectFilter.value = "";
  persist();
  render();
});
search.addEventListener("input", render);
projectFilter.addEventListener("change", render);
fillProjects();
render();
