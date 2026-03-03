function validateLogin() {

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    function redirect() {
        window.location.href = "todo.html";
    }

    if (user === "admin" && pass === "12345") {
        redirect();  // callback
    } else {
        alert("Invalid Credentials");
    }
}