const STORAGE_KEY = "supermarket-list-items";

const listInput = document.querySelector("#list-input");
const buildListButton = document.querySelector("#build-list");
const appendListButton = document.querySelector("#append-list");
const clearCheckedButton = document.querySelector("#clear-checked");
const clearAllButton = document.querySelector("#clear-all");
const shoppingList = document.querySelector("#shopping-list");
const statusText = document.querySelector("#status-text");
const progressBar = document.querySelector("#progress-bar");
const emptyState = document.querySelector("#empty-state");

let items = loadItems();

items = orderItems(items);

function loadItems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveItems() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function orderItems(list) {
  const activeItems = [];
  const checkedItems = [];

  for (const item of list) {
    if (item.checked) {
      checkedItems.push(item);
      continue;
    }

    activeItems.push(item);
  }

  return [...activeItems, ...checkedItems];
}

function normaliseLines(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((label) => ({
      id: crypto.randomUUID(),
      label,
      checked: false,
    }));
}

function render() {
  shoppingList.innerHTML = "";

  for (const item of items) {
    const row = document.createElement("li");
    row.className = `shopping-item${item.checked ? " done" : ""}`;

    const toggle = document.createElement("label");
    toggle.className = "item-toggle";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.checked;
    checkbox.setAttribute("aria-label", `Mark ${item.label} as picked up`);
    checkbox.addEventListener("change", () => {
      item.checked = checkbox.checked;
      items = orderItems(items);
      saveItems();
      render();
    });

    const label = document.createElement("span");
    label.className = "item-label";
    label.textContent = item.label;
    toggle.append(checkbox, label);

    const removeButton = document.createElement("button");
    removeButton.className = "delete-item";
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Remove ${item.label}`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => {
      items = items.filter((entry) => entry.id !== item.id);
      saveItems();
      render();
    });

    row.append(toggle, removeButton);
    shoppingList.append(row);
  }

  const checkedCount = items.filter((item) => item.checked).length;
  const totalCount = items.length;
  statusText.textContent = `${checkedCount} of ${totalCount} picked up`;
  progressBar.style.width = totalCount ? `${(checkedCount / totalCount) * 100}%` : "0%";
  emptyState.classList.toggle("hidden", totalCount > 0);
}

function replaceItems() {
  const nextItems = normaliseLines(listInput.value);
  items = orderItems(nextItems);
  saveItems();
  render();
}

function appendItems() {
  const nextItems = normaliseLines(listInput.value);
  if (!nextItems.length) {
    return;
  }

  items = orderItems([...items, ...nextItems]);
  saveItems();
  render();
  listInput.value = "";
}

buildListButton.addEventListener("click", replaceItems);
appendListButton.addEventListener("click", appendItems);

clearCheckedButton.addEventListener("click", () => {
  items = items.filter((item) => !item.checked);
  saveItems();
  render();
});

clearAllButton.addEventListener("click", () => {
  items = [];
  saveItems();
  render();
});

listInput.addEventListener("keydown", (event) => {
  const isSubmit = (event.metaKey || event.ctrlKey) && event.key === "Enter";
  if (!isSubmit) {
    return;
  }

  replaceItems();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

render();
