// ----- Motivation -----
const motivations = [
  "Believe in yourself!",
  "Push harder than yesterday!",
  "Success is no accident!",
  "Small steps lead to big results.",
  "Stay positive, work hard, make it happen!"
];

function refreshMotivation() {
  const random = Math.floor(Math.random() * motivations.length);
  document.getElementById("motivation").innerText = motivations[random];
}
refreshMotivation();

// ----- Timetable -----
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskTime = document.getElementById("taskTime");
  if (taskInput.value && taskTime.value) {
    const li = document.createElement("li");
    li.textContent = `${taskTime.value} - ${taskInput.value}`;
    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
    taskTime.value = "";
  } else {
    alert("Please enter task and time!");
  }
}

// ----- Expenses -----
let totalExpense = 0;
let monthlyBudget = 0;

function addExpense() {
  const amount = parseInt(document.getElementById("expenseAmount").value);
  if (amount > 0) {
    totalExpense += amount;
    const li = document.createElement("li");
    li.textContent = `₹${amount}`;
    document.getElementById("expenseList").appendChild(li);
    document.getElementById("totalExpense").innerText = totalExpense;

    checkBudget();
    document.getElementById("expenseAmount").value = "";
  }
}

function setBudget() {
  const budget = prompt("Enter your monthly budget:");
  if (budget) {
    monthlyBudget = parseInt(budget);
    document.getElementById("budgetStatus").innerText = `Your budget: ₹${monthlyBudget}`;
    checkBudget();
  }
}

function checkBudget() {
  const status = document.getElementById("budgetStatus");
  if (monthlyBudget > 0) {
    if (totalExpense > monthlyBudget) {
      status.innerHTML = `⚠️ Over Budget by ₹${totalExpense - monthlyBudget}`;
      status.style.color = "red";
    } else {
      status.innerHTML = `✅ Within Budget (Remaining ₹${monthlyBudget - totalExpense})`;
      status.style.color = "green";
    }
  }
}

// ----- Notes -----
function saveNote() {
  const title = document.getElementById("noteTitle").value;
  const content = document.getElementById("noteContent").value;
  if (title && content) {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${title}</strong>: ${content}`;
    document.getElementById("noteList").appendChild(li);
    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";
  } else {
    alert("Please enter title and note content!");
  }
}