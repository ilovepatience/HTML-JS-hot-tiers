const buttons = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        contents.forEach(c => c.classList.remove("active"));

        const tabId = btn.dataset.tab;
        document.getElementById(tabId).classList.add("active");
    });
});

document.getElementById("profile").classList.add("active");

let profile = document.getElementById("profile");
let settings = document.getElementById("settings");
let ticketsBlock = document.getElementById("tickets");

profile.innerHTML = `
    Ваш профіль активний
`;

settings.innerHTML = `
    Налаштуйте ваш профіль
`;

let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

ticketsBlock.innerHTML = `
    <h3>Ваші квитки:</h3>
    ${tickets.length > 0
    ? tickets.map(t => `<p>Квиток №${t}</p>`).join("")
    : "<p>Немає замовлених квитків</p>"
}
`;


