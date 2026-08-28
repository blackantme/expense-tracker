const form = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const expenseList = document.getElementById("expenseList");
const totalElement = document.getElementById("total");
const emptyMessage = document.getElementById("emptyMessage");

let expenses = [];
try {
  expenses = JSON.parse(localStorage.getItem("expenses")) || [];
} catch (err) {
  console.warn("Could not read saved expenses (localStorage unavailable):", err);
  expenses = [];
}

dateInput.valueAsDate = new Date();

function saveExpenses() {
  try {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  } catch (err) {
    // If storage isn't available (e.g. opening the file directly via
    // file:// in some browsers), don't let it break the app — the
    // expense list will still work for the current session, it just
    // won't persist after the page is closed.
    console.warn("Could not save expenses (localStorage unavailable):", err);
  }
}

function displayExpenses() {
  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }

  let total = 0;

  expenses.forEach((expense, index) => {
    total += Number(expense.amount);

    const item = document.createElement("div");
    item.className = "expense";

    item.innerHTML = `
      <div class="expense-info">
        <strong>${escapeHTML(expense.title)}</strong>
        <small>${escapeHTML(expense.category)} • ${expense.date}</small>
      </div>
      <div class="expense-right">
        <strong>₹${Number(expense.amount).toFixed(2)}</strong>
        <br>
        <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
      </div>
    `;

    expenseList.appendChild(item);
  });

  totalElement.textContent = `₹${total.toFixed(2)}`;
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveExpenses();
  displayExpenses();
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, function(char) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return entities[char];
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const expense = {
    title: titleInput.value.trim(),
    amount: Number(amountInput.value),
    category: categoryInput.value,
    date: dateInput.value
  };

  expenses.push(expense);
  displayExpenses();
  saveExpenses();

  form.reset();
  dateInput.valueAsDate = new Date();
});

displayExpenses();
