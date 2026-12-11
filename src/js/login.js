import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { loginUser, createApiKey } from "./api/auth.js";

renderHeader();
renderFooter();

const loginForm = document.querySelector("#login-form");
const loginMessage = document.querySelector("#login-message");
const submitButton = loginForm.querySelector("button[type='submit']");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;

    const userData = {
        email,
        password,
    };

    loginMessage.textContent = "";
    loginMessage.className = "";
    submitButton.disabled = true;
    submitButton.textContent = "Logging in..."

    try {
        const user = await loginUser(userData);

        if (!localStorage.getItem("apiKey")) {
            const apiKey = await createApiKey(user.accessToken);
            localStorage.setItem("apiKey", apiKey);
        }

        localStorage.setItem("accessToken", user.accessToken);
        localStorage.setItem("username", user.name);

        loginMessage.className = "alert alert-success";
        loginMessage.textContent = "Successfully logged in!";

        loginForm.reset();
        window.location.href = "./index.html";

    } catch (error) {
        loginMessage.className = "alert alert-danger";
        loginMessage.textContent = error.message;
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "LOG IN";
    }
})