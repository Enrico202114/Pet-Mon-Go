const container = document.getElementById("container");

document
.getElementById("register")
.addEventListener("click", () => {
        container.classList.add("active");
});

document
.getElementById("login")
.addEventListener("click", () => {
        container.classList.remove("active");
});

const cadastroForm = document.getElementById("cadastroForm");

cadastroForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const email =
        cadastroForm.querySelector('input[type="email"]').value;

    const senha =
        cadastroForm.querySelector('input[type="password"]').value;

    localStorage.setItem("email", email);
    localStorage.setItem("senha", senha);

    alert("Cadastro realizado com sucesso!");

    container.classList.remove("active");
});

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const email =
        loginForm.querySelector('input[type="email"]').value;

    const senha =
        loginForm.querySelector('input[type="password"]').value;

    const emailSalvo =
        localStorage.getItem("email");

    const senhaSalva =
        localStorage.getItem("senha");

    if (email === emailSalvo &&
        senha === senhaSalva) {

        window.location.href = "index.html";

    } else {

        alert("Email ou senha incorretos");

    }
});