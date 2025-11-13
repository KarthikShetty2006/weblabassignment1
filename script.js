$(document).ready(function() {
    $("#contactForm").on("submit", function(e) {
        e.preventDefault();
        const name = $("#name").val();
        $("#response").html(`<p>Thank you, ${name}! Your message has been sent successfully.</p>`);
        $(this).trigger("reset");
    });
});
