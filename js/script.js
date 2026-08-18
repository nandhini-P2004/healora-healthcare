// =========================
// APPOINTMENT FORM
// =========================

const appointmentForm = document.querySelector(".appointment-form");

appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;

    if (name === "" || doctor === "" || date === "") {
        alert("Please fill in all required details.");
        return;
    }

    alert(
        "Appointment booked successfully!\n\n" +
        "Patient: " + name + "\n" +
        "Doctor: " + doctor + "\n" +
        "Date: " + date
    );

    appointmentForm.reset();

});