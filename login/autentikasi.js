const submit_btn = document.getElementById("submit");
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
    const password_inp = document.getElementById("password");
    password_inp.type = (password_inp.type === "password") ? "text" : "password";
});

submit_btn.addEventListener("click", () => {
    console.log("login");
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // username = ahmad2017, password = integrity
    if (username === "ahmad2017" && password === "integrity") {
        alert("Login Sukses");
        window.location.href = "home.html";
    } else {
        alert("Login Gagal");
    }
});
