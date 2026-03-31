async function apiRequest(path, options = {}) {
    const response = await fetch(path, {
        credentials: "same-origin",
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        },
        ...options
    });

    if (!response.ok) {
        let message = "Request failed.";
        try {
            const payload = await response.json();
            if (payload?.error) {
                message = payload.error;
            }
        } catch {
            message = response.statusText || message;
        }
        throw new Error(message);
    }

    return response.status === 204 ? null : response.json();
}

const elements = {
    form: document.querySelector("[data-login-form]"),
    message: document.querySelector("[data-login-message]"),
    passwordInput: document.querySelector("[data-password-input]"),
    passwordToggle: document.querySelector("[data-password-toggle]")
};

async function checkExistingSession() {
    try {
        const session = await apiRequest("/api/auth/session");
        if (session?.authenticated) {
            window.location.href = "./index.html";
        }
    } catch (error) {
        console.error(error);
    }
}

async function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(elements.form);
    const username = String(formData.get("username") || "").trim();
    const password = String(formData.get("password") || "");

    elements.message.textContent = "";

    try {
        await apiRequest("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ username, password })
        });
        window.location.href = "./index.html";
    } catch (error) {
        elements.message.textContent = error.message || "Login failed.";
    }
}

function handlePasswordToggle() {
    const isHidden = elements.passwordInput.type === "password";
    elements.passwordInput.type = isHidden ? "text" : "password";
    elements.passwordToggle.textContent = isHidden ? "Hide" : "Show";
    elements.passwordToggle.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
}

elements.form.addEventListener("submit", handleLogin);
elements.passwordToggle.addEventListener("click", handlePasswordToggle);
checkExistingSession();
