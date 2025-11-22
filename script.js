let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const form = document.getElementById("expense-form");
const tableBody = document.getElementById("expense-table-body");
const totalAmount = document.getElementById("total-amount");

const editModal = document.getElementById("edit-modal");
const closeModalBtn = document.getElementById("close-modal");
const editForm = document.getElementById("edit-form");

renderTable();
updateTotal();

/* ---------------- ADD EXPENSE ---------------- */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const expense = {
    id: Date.now(),
    name: document.getElementById("expense-name").value,
    amount: parseFloat(document.getElementById("expense-amount").value),
    category: document.getElementById("expense-category").value,
    date: document.getElementById("expense-date").value,
  };

  expenses.push(expense);
  save();
  renderTable();
  updateTotal();
  form.reset();
});

/* ---------------- TABLE RENDER ---------------- */
function renderTable() {
  tableBody.innerHTML = "";

  expenses.forEach((exp) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
            <td>${exp.name}</td>
            <td>$${exp.amount.toFixed(2)}</td>
            <td>${exp.category}</td>
            <td>${exp.date}</td>

            <td><button class="edit-btn" onclick="openEdit(${
              exp.id
            })">Edit</button></td>
            <td><button class="delete-btn" onclick="deleteExpense(${
              exp.id
            })">X</button></td>
        `;

    tableBody.appendChild(tr);
  });
}

/* ---------------- DELETE EXPENSE ---------------- */
function deleteExpense(id) {
  expenses = expenses.filter((e) => e.id !== id);
  save();
  renderTable();
  updateTotal();
}

/* ---------------- OPEN EDIT MODAL ---------------- */
function openEdit(id) {
  const exp = expenses.find((e) => e.id === id);

  document.getElementById("edit-id").value = exp.id;
  document.getElementById("edit-name").value = exp.name;
  document.getElementById("edit-amount").value = exp.amount;
  document.getElementById("edit-category").value = exp.category;
  document.getElementById("edit-date").value = exp.date;

  editModal.style.display = "flex";
}

/* ---------------- CLOSE MODAL ---------------- */
closeModalBtn.addEventListener("click", () => {
  editModal.style.display = "none";
});

/* ---------------- SAVE EDIT ---------------- */
editForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = parseInt(document.getElementById("edit-id").value);

  const updatedExpense = {
    id,
    name: document.getElementById("edit-name").value,
    amount: parseFloat(document.getElementById("edit-amount").value),
    category: document.getElementById("edit-category").value,
    date: document.getElementById("edit-date").value,
  };

  expenses = expenses.map((exp) => (exp.id === id ? updatedExpense : exp));

  save();
  renderTable();
  updateTotal();
  editModal.style.display = "none";
});

/* ---------------- TOTAL ---------------- */
function updateTotal() {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  totalAmount.textContent = total.toFixed(2);
}

/* ---------------- LOCAL STORAGE ---------------- */
function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}
