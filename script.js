/* --------------------------------
   SECTION SWITCHER
--------------------------------*/
function showSection(id) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active-section"));
    document.getElementById(id).classList.add("active-section");
}

/* --------------------------------
   DARK MODE
--------------------------------*/
const toggleBtn = document.getElementById("darkToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

/* --------------------------------
   EXPENSE TRACKER (LOCALSTORAGE)
--------------------------------*/

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let total = 0;

document.addEventListener("DOMContentLoaded", loadExpenses);

function addExpense() {
    const name = document.getElementById("expName").value.trim();
    const amount = Number(document.getElementById("expAmount").value);

    if (name === "" || amount <= 0) {
        alert("Enter valid expense!");
        return;
    }

    const exp = { name, amount };
    expenses.push(exp);
    saveAndRender();

    document.getElementById("expName").value = "";
    document.getElementById("expAmount").value = "";
}

function saveAndRender() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    loadExpenses();
}

function loadExpenses() {
    const list = document.getElementById("expenseList");
    list.innerHTML = "";
    total = 0;

    expenses.forEach((exp, index) => {
        total += exp.amount;

        let li = document.createElement("li");
        li.innerHTML = `${exp.name} - ₹${exp.amount} 
            <button class="delete-btn" onclick="deleteExpense(${index})">X</button>`;

        list.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveAndRender();
}

/* --------------------------------
   PASSWORD GENERATOR + COPY
--------------------------------*/
function generatePassword() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!";
    let pass = "";

    for (let i = 0; i < 12; i++) {
        pass += chars[Math.floor(Math.random() * chars.length)];
    }

    document.getElementById("passwordOutput").value = pass;
}

function copyPassword() {
    let pass = document.getElementById("passwordOutput");

    if (!pass.value) return alert("Generate password first!");

    pass.select();
    document.execCommand("copy");

    alert("Password Copied!");
}
