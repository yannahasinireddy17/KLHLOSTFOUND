const backendURL = "http://localhost:5001";

// 🔹 Show a section by ID
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  // Load items automatically when viewing reports
  if (id === "items") loadItems();
}

// 🔹 Handle form submission
document.getElementById("reportForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    type: document.getElementById("type").value,
    name: document.getElementById("name").value,
    item: document.getElementById("item").value,
    description: document.getElementById("description").value,
    location: document.getElementById("location").value,
    email: document.getElementById("email").value
  };

  const msg = document.getElementById("message");
  msg.textContent = "Submitting your report...";
  msg.style.color = "gray";

  try {
    const res = await fetch(`${backendURL}/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (res.ok) {
      msg.textContent = "✅ Your report has been submitted successfully!";
      msg.style.color = "green";
      e.target.reset();

      // ⏩ Immediately refresh items and go to list
      await loadItems();
      showSection("items");
    } else {
      const err = await res.text();
      msg.textContent = `❌ Error: ${err}`;
      msg.style.color = "red";
    }
  } catch (err) {
    console.error(err);
    msg.textContent = "❌ Could not connect to the server.";
    msg.style.color = "red";
  }
});

// 🔹 Load all items
async function loadItems() {
  const list = document.getElementById("itemsList");
  list.innerHTML = "<p>Loading items...</p>";

  try {
    const res = await fetch(`${backendURL}/api/items`);
    if (!res.ok) throw new Error("Failed to fetch items");

    const items = await res.json();
    list.innerHTML = "";

    if (items.length === 0) {
      list.innerHTML = "<p>No items reported yet.</p>";
      return;
    }

    items.forEach(it => {
      const div = document.createElement("div");
      div.classList.add("item-card");
      div.innerHTML = `
        <h3>${it.item}</h3>
        <p><strong>Type:</strong> ${it.type}</p>
        <p><strong>Description:</strong> ${it.description}</p>
        <p><strong>Location:</strong> ${it.location}</p>
        <p><strong>Reported by:</strong> ${it.name}</p>
        <p><strong>Email:</strong> ${it.email}</p>
      `;
      list.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    list.innerHTML = "<p style='color:red;'>⚠️ Failed to load items.</p>";
  }
}

// 🔹 Home Page Card Buttons
document.getElementById("lostCard")?.addEventListener("click", () => {
  showSection("report");
  document.getElementById("type").value = "Lost";
});

document.getElementById("foundCard")?.addEventListener("click", () => {
  showSection("report");
  document.getElementById("type").value = "Found";
});

document.getElementById("fastCard")?.addEventListener("click", () => {
  showSection("items");
});

// 🔹 Navbar / Menu Links
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = e.target.getAttribute("data-target");
    if (target) showSection(target);
  });
});
