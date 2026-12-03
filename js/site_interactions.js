document.addEventListener("DOMContentLoaded", function() {

    const form = document.querySelector("form[name='form1']");

    if (!form) return;

    const confirmation = form.querySelector("input[placeholder='Confirm Password']");
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        if (!confirmation) return;

        const email = form.querySelector("input[placeholder='Enter Email address']").value;
        const password = form.querySelector("input[placeholder='Enter Password']").value;
        const confirmPassword = confirmation.value;


        if (password !== confirmPassword) {
            alert("Password and Confirm Password do not match!");
            return;
        }

        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }
    });
});

