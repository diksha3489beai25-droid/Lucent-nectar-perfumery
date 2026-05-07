function mySearch() {
    let input = document.querySelector(".search-bar input").value.toLowerCase();

    let products = document.querySelectorAll(".products .container");

    let found = false;

    products.forEach(function(item) {
        let text = item.innerText.toLowerCase();

        if (text.includes(input)) {
            item.style.display = "block";
            found = true;
        } else {
            item.style.display = "none";
        }
    });

    if (!found) {
        alert("No matching perfume found!");
    }
}

//add to cart
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart 🛒");
}


function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.innerText = cart.length;
    }
}


function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({ name, price });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    showPopup(name + " added to cart 🛒");
}

function showPopup(message) {
    let popup = document.createElement("div");
    popup.innerText = message;
    popup.style.position = "fixed";
    popup.style.bottom = "20px";
    popup.style.right = "20px";
    popup.style.background = "black";
    popup.style.color = "white";
    popup.style.padding = "10px 15px";
    popup.style.borderRadius = "5px";
    popup.style.zIndex = "1000";

    document.body.appendChild(popup);

    setTimeout(() => {
        popup.remove();
    }, 2000);
}


document.addEventListener("DOMContentLoaded", function () {
    let searchInput = document.querySelector(".search-bar input");

    if (searchInput) {
        searchInput.addEventListener("keyup", function () {
            let input = searchInput.value.toLowerCase();
            let items = document.querySelectorAll(".container, .card");

            items.forEach(item => {
                let text = item.innerText.toLowerCase();

                if (text.includes(input)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    }

    updateCartCount();
});


function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


window.onscroll = function () {
    let btn = document.getElementById("topBtn");
    if (!btn) return;

    if (document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};


function signup() {
    let user = document.getElementById("newUser").value;
    let pass = document.getElementById("newPass").value;

    if(user === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    alert("Signup successful! Please login.");
    window.location.href = "login.html";
}


function login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");

    if(user === storedUser && pass === storedPass) {
        localStorage.setItem("loggedIn", "true");

        alert("Login successful ");
        window.location.href = "index.html";
    } else {
        alert("Invalid username or password ");
    }
}


function checkLogin() {
    let status = localStorage.getItem("loggedIn");

    if(status !== "true") {
        window.location.href = "login.html";
    }
}

//logout
function logout() {
    localStorage.removeItem("loggedIn");
    alert("Logged out successfully");
    window.location.href = "login.html";
}