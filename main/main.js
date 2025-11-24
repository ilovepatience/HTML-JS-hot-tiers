let orderTicket = document.getElementById("order-ticket");
orderTicket.addEventListener("click", function (event) {
    event.preventDefault();
    const popup = document.createElement("div");
    popup.classList.add("popup");
    function randomTicket() {
        return Math.floor(Math.random() * 900000) + 100000;
    }

    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

    let newTicket = randomTicket();

    tickets.push(newTicket);

    localStorage.setItem("tickets", JSON.stringify(tickets));

    popup.innerHTML = `
        <div class="popup-content">
                <p>Ви успішно замовили квиток №${newTicket}, переглянути квиток можна в особистому кабінеті</p>
            <button class="close-btn">Закрити</button>
        </div>
    `;
    document.body.appendChild(popup);
    document.body.classList.add("no-scroll");


    popup.querySelector(".close-btn").addEventListener("click", function (event) {
        popup.remove();
        document.body.classList.remove("no-scroll");
    })

})

let soonActivitiesBtns = document.getElementsByClassName("soon-activities-btn");

for (let btn of soonActivitiesBtns) {
    btn.addEventListener("click", function (event) {
        event.preventDefault();
        const popup = document.createElement("div");
        popup.classList.add("popup");
        function randomTicket() {
            return Math.floor(Math.random() * 900000) + 100000;
        }

        let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

        let newTicket = randomTicket();

        tickets.push(newTicket);

        localStorage.setItem("tickets", JSON.stringify(tickets));
        localStorage.setItem("ticketNumber", tickets);
        popup.innerHTML = `
            <div class="popup-content">
                <p>Ви успішно замовили квиток ${newTicket} на подію. Перегляньте квиток в особистому кабінеті</p>
                <button class="close-btn">Закрити</button>
            </div>
        `;
        document.body.appendChild(popup);
        document.body.classList.add("no-scroll");

        popup.querySelector(".close-btn").addEventListener("click", function () {
            popup.remove();
            document.body.classList.remove("no-scroll");
        });
    });
}


const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const params = new URLSearchParams(new FormData(form));

    console.log("GET запит відправлено з параметрами:");
    console.log(params.toString());

    alert("Форма успішно відправлена!");
});


document.addEventListener("keydown", function(e) {
    if (document.querySelector(".popup") && e.key === "Enter") {
        e.preventDefault();
    }
});
