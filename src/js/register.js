import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { registerUser } from "./api/auth.js";

renderHeader();
renderFooter();

const registerForm = document.querySelector("#register-form");
const registerMessage = document.querySelector("#register-message");
const submitButton = registerForm.querySelector("button[type='submit']");

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.querySelector("#username").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;

    if (!email.toLowerCase().endsWith("@stud.noroff.no")) {
        registerMessage.className = "alert alert-danger";
        registerMessage.textContent =
            "Please use a valid Noroff student email address.";
        return;
    }

    const userData = {
        name,
        email,
        password,
    };

    registerMessage.textContent = "";
    registerMessage.className = "";
    submitButton.disabled = true;
    submitButton.textContent = "Registering...";

    try {

        await registerUser(userData);

        registerMessage.className = "alert alert-success";
        registerMessage.textContent =
            "Account created successfully! You can now log in.";

        registerForm.reset();
        setTimeout(() => {
            window.location.href = "./login.html";
        }, 2000);

    } catch(error) {

        registerMessage.className = "alert alert-danger";
        registerMessage.textContent = error.message;

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "REGISTER";
    }
});