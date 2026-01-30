const ALL_QUESTIONS = [
  {
    q: "BFS uses which data structure?",
    o: ["Stack", "Queue", "Tree", "Graph"],
    a: 1,
  },
  {
    q: "Binary Search time complexity?",
    o: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    a: 1,
  },
  {
    q: "Which avoids deadlock?",
    o: ["Paging", "Scheduling", "Banker's Algorithm", "Threading"],
    a: 2,
  },
  { q: "Fastest memory?", o: ["RAM", "Cache", "ROM", "HDD"], a: 1 },
  {
    q: "OSI encryption layer?",
    o: ["Session", "Presentation", "Transport", "Application"],
    a: 1,
  },
  {
    q: "Best average sorting algorithm?",
    o: ["Bubble", "Insertion", "Quick", "Selection"],
    a: 2,
  },
  {
    q: "Removes transitive dependency?",
    o: ["1NF", "2NF", "3NF", "BCNF"],
    a: 2,
  },
  { q: "Secure web protocol?", o: ["HTTP", "FTP", "SMTP", "HTTPS"], a: 3 },
  {
    q: "OOPS multiple forms?",
    o: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"],
    a: 2,
  },
  {
    q: "SQL remove rows keep table?",
    o: ["DELETE", "DROP", "TRUNCATE", "REMOVE"],
    a: 2,
  },
  { q: "Which memory is volatile?", o: ["ROM", "Cache", "SSD", "DVD"], a: 1 },
  {
    q: "TCP is?",
    o: ["Connectionless", "Connection-oriented", "Unreliable", "Stateless"],
    a: 1,
  },
];

const SET_SIZE = 10;

// get used questions
let used = JSON.parse(localStorage.getItem("usedQ")) || [];

// reset if insufficient questions
if (ALL_QUESTIONS.length - used.length < SET_SIZE) {
  used = [];
  localStorage.removeItem("usedQ");
}

// available questions
let available = ALL_QUESTIONS.filter((_, i) => !used.includes(i));
available.sort(() => Math.random() - 0.5);

// pick 10
let questions = available.slice(0, SET_SIZE);

// save used
questions.forEach((q) => {
  let idx = ALL_QUESTIONS.indexOf(q);
  used.push(idx);
});
localStorage.setItem("usedQ", JSON.stringify(used));

let current = 0;
let score = 0;

function loadQuestion() {
  let q = questions[current];
  document.getElementById("question").innerText = `${current + 1}. ${q.q}`;

  let btns = document.getElementsByClassName("option");
  for (let i = 0; i < btns.length; i++) {
    btns[i].innerText = q.o[i];
    btns[i].disabled = false;
    btns[i].style.background = "#f1f1f1";
    btns[i].style.color = "#000";
  }

  document.getElementById("progress-bar").style.width =
    (current / questions.length) * 100 + "%";
}

function checkAnswer(i) {
  let btns = document.getElementsByClassName("option");
  if (i === questions[current].a) {
    score++;
    btns[i].style.background = "green";
    btns[i].style.color = "white";
  } else {
    btns[i].style.background = "red";
    btns[i].style.color = "white";
  }
  for (let b of btns) b.disabled = true;
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-card").innerHTML = `
            <h2>✅ Quiz Completed</h2>
            <p style="text-align:center;">Score: ${score} / ${questions.length}</p>
            <button onclick="location.reload()">🔄 New Set</button>
        `;
  }
}

function restartQuiz() {
  location.reload();
}

loadQuestion();
