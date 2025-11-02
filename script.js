const votes = JSON.parse(localStorage.getItem("votes")) || { 1: 0, 2: 0, 3: 0 };
let currentUser = localStorage.getItem("user") || "";
let votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || [];

// Chart.js Setup
const ctx = document.getElementById("voteChart")?.getContext("2d");
let voteChart;

function renderChart() {
  const totalVotes = [votes[1], votes[2], votes[3]];
  if (voteChart) voteChart.destroy();

  voteChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Candidate A", "Candidate B", "Candidate C"],
      datasets: [
        {
          data: totalVotes,
          backgroundColor: ["#2563eb", "#f59e0b", "#10b981"],
          borderWidth: 2,
        },
      ],
    },
    options: {
      plugins: { legend: { position: "bottom" } },
    },
  });
}

function totalVotes() {
  return votes[1] + votes[2] + votes[3];
}

function updateResults() {
  const total = totalVotes();

  for (let i = 1; i <= 3; i++) {
    const percent = total ? (votes[i] / total) * 100 : 0;
    document.getElementById(`bar${i}`).style.width = `${percent}%`;
    document.getElementById(`count${i}`).textContent = `${votes[i]} votes (${percent.toFixed(1)}%)`;
  }

  document.getElementById("totalVotes").textContent = `Total Votes: ${total}`;
  renderChart();
}

// Show specific section
function showSection(id) {
  document.querySelectorAll("section").forEach(s => (s.style.display = "none"));
  document.getElementById(id).style.display = "block";
}

// Login
document.getElementById("loginBtn").addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  if (!username) return alert("Please enter your name!");

  currentUser = username;
  localStorage.setItem("user", username);

  document.getElementById("userDisplay").textContent = username;

  if (votedUsers.includes(username)) {
    showSection("resultsSection");
    alert("⚠️ You have already voted. Viewing results only.");
  } else {
    showSection("votingSection");
  }

  updateResults();
});

// Voting
document.querySelectorAll(".vote-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (votedUsers.includes(currentUser)) {
      alert("⚠️ You have already voted!");
      return;
    }

    const id = btn.parentElement.getAttribute("data-id");
    votes[id]++;
    votedUsers.push(currentUser);

    localStorage.setItem("votes", JSON.stringify(votes));
    localStorage.setItem("votedUsers", JSON.stringify(votedUsers));

    showSection("resultsSection");
    updateResults();
    alert(`✅ ${currentUser}, your vote for Candidate ${id} has been recorded!`);
  });
});

// Admin Reset
document.getElementById("resetBtn").addEventListener("click", () => {
  const pass = prompt("Enter admin password:");
  if (pass === "admin123") {
    localStorage.clear();
    location.reload();
  } else {
    alert("❌ Incorrect password!");
  }
});

// Auto-login
if (currentUser) {
  document.getElementById("userDisplay").textContent = currentUser;
  if (votedUsers.includes(currentUser)) showSection("resultsSection");
  else showSection("votingSection");
  updateResults();
} else {
  showSection("loginSection");
}


