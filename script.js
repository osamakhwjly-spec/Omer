let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

function bookTicket() {
    let name = document.getElementById("name").value.trim();
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;
    let passengers = document.getElementById("passengers").value;

    if(!name || !from || !to || !date){
        alert("يرجى ملء جميع البيانات");
        return;
    }
    if(from === to){
        alert("مدينة المغادرة والوصول ما ممكن تكون واحدة");
        return;
    }
    if(new Date(date) < new Date().setHours(0,0,0,0)){
        alert("التاريخ لازم يكون من اليوم ولي قدام");
        return;
    }

    let price = Math.floor(Math.random() * 300) + 150;
    let ticket = {name, from, to, date, passengers, price, id: Date.now()};
    tickets.push(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));

    document.getElementById("result").innerHTML =
    `<div class="ticket">
        <h3>تم الحجز بنجاح ✅</h3>
        <p><strong>رقم التذكرة:</strong> #${ticket.id}</p>
        <p><strong>الاسم:</strong> ${name}</p>
        <p><strong>المسار:</strong> ${from} → ${to}</p>
        <p><strong>التاريخ:</strong> ${date}</p>
        <p><strong>عدد الركاب:</strong> ${passengers}</p>
        <p><strong>السعر الكلي:</strong> ${price * passengers} جنيه</p>
        <button class="btn-print" onclick="printTicket(${ticket.id})">🖨️ طباعة</button>
    </div>`;
    
    document.getElementById("ticketForm").reset();
    showAllTickets();
}

function showAllTickets(){
    let list = document.getElementById("allTickets");
    if(tickets.length === 0) return;
    list.innerHTML = "<h2>حجوزاتي السابقة</h2>";
    tickets.slice().reverse().forEach(t => {
        list.innerHTML += `
        <div class="ticket-card">
            <span>#${t.id} | ${t.from} → ${t.to} | ${t.date}</span>
            <button class="btn-delete" onclick="deleteTicket(${t.id})">حذف</button>
        </div>`;
    });
}

function deleteTicket(id){
    if(confirm("متأكد عايز تحذف الحجز؟")){
        tickets = tickets.filter(t => t.id !== id);
        localStorage.setItem("tickets", JSON.stringify(tickets));
        showAllTickets();
    }
}

function printTicket(id){
    let t = tickets.find(x => x.id === id);
    let w = window.open();
    w.document.write(`<h1 style="text-align:center">تذكرة سفر</h1><hr><p>الاسم: ${t.name}</p><p>من: ${t.from} إلى: ${t.to}</p><p>التاريخ: ${t.date}</p><p>الركاب: ${t.passengers}</p><p>السعر: ${t.price * t.passengers} جنيه</p>`);
    w.print();
}

// Dark Mode
document.getElementById("darkModeBtn").onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}
if(localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

window.onload = showAllTickets;