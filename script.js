
$(document).ready(function () {

    // Contact form validation
    $("#contactForm").submit(function (event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" || message === "") {
            $("#result")
                .css("color", "red")
                .text("Please fill all the fields!");
        }
        else {
            let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                $("#result")
                    .css("color", "red")
                    .text("Please enter a valid email address!");
            }
            else {
                $("#result")
                    .css("color", "green")
                    .text("Form submitted successfully!");

                $("#contactForm")[0].reset();
            }
        }
    });

    // jQuery hover effect
    $(".card").hover(
        function () {
            $(this).css("transform", "scale(1.01)");
        },
        function () {
            $(this).css("transform", "scale(1)");
        }
    );

});
