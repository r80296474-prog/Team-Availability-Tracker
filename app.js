// Calls your Flask API and returns { ok, status, data }. It never throws, so one place handles every error.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

// Picks a readable message from an error reply such as {"error": "..."} or {"errors": {"name": "..."}}.
function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

// Team Availability page (starter). Complete every TODO.
const grid = document.getElementById("members");
const message = document.getElementById("message");
let members = [];

function updateCount() {
  const availableCount = members.filter(member => member.available).length;

  document.getElementById("available-count").textContent = availableCount;
  document.getElementById("total-count").textContent = members.length;
}
function makeCard(member) {
  const card = document.createElement("article");
  card.className = "card " + (member.available ? "on" : "off");

  const name = document.createElement("h2");
  name.textContent = member.name;

  const role = document.createElement("p");
  role.textContent = member.role;

  const label = document.createElement("label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("role", "switch");
  checkbox.checked = member.available;

  checkbox.addEventListener("change", () => toggle(member.id, checkbox, card));

  label.append(checkbox, document.createTextNode(" Available"));

  card.append(name, role, label);

  return card;
}

function render() {
  grid.replaceChildren(...members.map(makeCard));
  updateCount();
}

async function toggle(id, checkbox, card) {
  const wanted = checkbox.checked;
  checkbox.disabled = true;
  card.classList.add("pending");

  const result = await api("PATCH", `/members/${id}`, {
    available: wanted
  });

  if (result.ok) {
    members = members.map(member =>
      member.id === id ? result.data : member
    );

    card.classList.toggle("on", result.data.available);
    card.classList.toggle("off", !result.data.available);

    message.textContent = "";
    updateCount();

  } else {
    checkbox.checked = !wanted;
    message.textContent = errorText(result.data);
  }

  card.classList.remove("pending");
  checkbox.disabled = false;
}

async function loadMembers() {
  const result = await api("GET", "/members");

  if (result.ok) {
    members = result.data;
    render();
  } else {
    message.textContent = errorText(result.data);
  }
}
loadMembers();
