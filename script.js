document.getElementById("generateBtn").addEventListener("click", generatePassword);

function generatePassword() {
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const digits = "0123456789";
    const symbols = "!@#$%^&*_-+=?";
    const all = lower + upper + digits + symbols;

    const lengthInput = document.getElementById("length");
    const errorDiv = document.getElementById("error");
    const outputDiv = document.getElementById("output");

    let length = parseInt(lengthInput.value);

    errorDiv.textContent = "";

    if (isNaN(length)) {
        errorDiv.textContent = "Введіть довжину пароля.";
        outputDiv.textContent = "";
        return;
    }

    if (length < 4 || length > 40) {
        errorDiv.textContent = "Довжина має бути від 4 до 40 символів.";
        outputDiv.textContent = "";
        return;
    }

    let password = "";
    for (let i = 0; i < length; i++) {
        const index = Math.floor(Math.random() * all.length);
        password += all[index];
    }

    outputDiv.textContent = password;
}
