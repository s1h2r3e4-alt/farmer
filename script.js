// Preloaded workers
let workers = [
  { name: "Ram", location: "Gulbarga", skills: "Ploughing, Harvesting" },
  { name: "Sita", location: "Bijapur", skills: "Irrigation, Harvesting" },
  { name: "Gopal", location: "Raichur", skills: "Ploughing, Sowing" }
];

// Screen navigation
function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');

  if (screenId === "workers") displayWorkers();
}

// Choose user type
function selectUser(type) {
  if (type === "owner") {
    goTo('ownerLogin');
  } else if (type === "worker") {
    goTo('workerProfile');
  }
}

// Worker creates profile
function saveWorkerProfile() {
  const name = document.getElementById('workerName').value.trim();
  const location = document.getElementById('workerLocation').value.trim();
  const skills = document.getElementById('workerSkills').value.trim();

  if (!name || !location || !skills) {
    alert("Please fill all details!");
    return;
  }

  // Save profile in array
  workers.push({ name, location, skills });
  alert("Profile created successfully!");
  goTo('userSelect');
}

// Show worker list for owners
function displayWorkers() {
  const container = document.getElementById('workerList');
  container.innerHTML = "";

  workers.forEach(w => {
    const card = document.createElement('div');
    card.className = "worker-card";
    card.innerHTML = `
      <div class="worker-name">${w.name}</div>
      <div>${w.location}</div>
      <div>${w.skills}</div>
    `;
    card.onclick = () => hireWorker(w.name);
    container.appendChild(card);
  });
}

// Hire worker confirmation
function hireWorker(name) {
  const task = document.getElementById('task').value || "Harvesting";
  const location = document.getElementById('location').value || "Shivamogga";
  const duration = document.getElementById('duration').value;

  document.getElementById('confTask').innerText = task;
  document.getElementById('confLocation').innerText = location;
  document.getElementById('confDuration').innerText = duration;
  document.getElementById('confWorker').innerText = name;

  goTo('confirmation');
}