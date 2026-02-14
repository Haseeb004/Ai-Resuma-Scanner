// JAVASCRIPT/register.js
import { auth } from "./auth-config.js";
import { createUserWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const regBtn = document.getElementById('regBtn');

regBtn.addEventListener('click', () => {
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;

    createUserWithEmailAndPassword(auth, email, pass)
        .then(() => {
            alert("Account Created Successfully!");
            window.location.href = "index.html"; // Login page
        })
        .catch((error) => {
            console.error(error.code, error.message);
            alert("Registration Error: " + error.message);
        });
});
