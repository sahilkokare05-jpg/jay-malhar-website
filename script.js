function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("eventForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let event = document.getElementById("event").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let message = document.getElementById("message").value;

    let whatsappText =
        "नाव: " + name + "%0A" +
        "कार्यक्रम: " + event + "%0A" +
        "दिनांक: " + date + "%0A" +
        "वेळ: " + time + "%0A" +
        "माहिती: " + message;

    let url = "https://wa.me/919730157877?text=" + whatsappText;
    window.open(url, "_blank");
});
