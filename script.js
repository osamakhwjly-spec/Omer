function bookTicket() {

    let name = document.getElementById("name").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;

    if(name === "" || from === "" || to === "" || date === ""){
        alert("يرجى ملء جميع البيانات");
        return;
    }

    document.getElementById("result").innerHTML =
    `
    <h3>تم الحجز بنجاح ✅</h3>
    <p><strong>الاسم:</strong> ${name}</p>
    <p><strong>من:</strong> ${from}</p>
    <p><strong>إلى:</strong> ${to}</p>
    <p><strong>التاريخ:</strong> ${date}</p>
    `;
}