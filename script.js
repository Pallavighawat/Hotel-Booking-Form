const form = document.getElementById("bookingForm");
const errorMsg = document.getElementById("errorMsg");

let today = new Date().toISOString().split("T")[0];
document.getElementById("checkin").setAttribute("min", today);
document.getElementById("checkout").setAttribute("min", today);

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let checkin = document.getElementById("checkin").value;
    let checkout = document.getElementById("checkout").value;

    errorMsg.innerText = "";

    if (checkin === "" || checkout === "") {
        errorMsg.innerText = "Please select both dates!";
        return;
    }

    let checkinDate = new Date(checkin);
    let checkoutDate = new Date(checkout);

    if (checkoutDate <= checkinDate) {
        errorMsg.innerText = "Check-out date must be after Check-in date!";
        return;
    }

    errorMsg.style.color = "green";
    errorMsg.innerText = "Booking Successful ✅";
});
const checkinInput = document.getElementById("checkin");
const checkoutInput = document.getElementById("checkout");

checkinInput.addEventListener("change", function() {
    let checkinDate = new Date(this.value);

    checkinDate.setDate(checkinDate.getDate() + 1);

    let minCheckout = checkinDate.toISOString().split("T")[0];
    checkoutInput.setAttribute("min", minCheckout);
});