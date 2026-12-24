
$(document).ready(function () {

    $("#year").text(new Date().getFullYear());

    $("#theme").click(function () {
        $("body").toggleClass("dark");
    });

    $("#contactForm").submit(function (e) {
        e.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" || message === "") {
            $("#result").text("Please fill all fields.");
        } else {
            $("#result").text("Thank you, " + name + "!");
            this.reset();
        }
    });

});
