// Helper Function to quickly create elements with optional class and content
function createElement(tag, className, content) {
    const el = document.createElement(tag);
    if (className) el.classList.add(className);
    if (content) el.innerHTML = content;
    return el;
}

// Function to add mouse events (3D hover effect) for each card
function addCardEvents(card) {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * 25;
        const rotateY = ((x - centerX) / centerX) * 25;
        card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0)";
    });
}
// Function to build a single extension card from data
function createCard(dataItem) {
    const card = createElement("div", "extension-card");

    // 🔹 Header section (logo + title + description)
    const cardHeader = createElement("div", "extension-header");
    const logoImg = createElement("img", "extension-logo");
    logoImg.src = dataItem.logo;
    logoImg.alt = dataItem.logo.slice(9, -4);

    const cardBody = document.createElement("div");
    const extensionTitle = createElement("p", "extension-title", dataItem.name);
    const extensionDesc = createElement("p", "extension-desc", dataItem.description);

    cardBody.append(extensionTitle, extensionDesc);
    cardHeader.append(logoImg, cardBody);

    // Footer section (Remove button + toggle switch)
    const cardFooter = createElement("div", "card-footer");

    // Remove button with click event
    const removeBtn = createElement("button", "remove", "Remove");
    removeBtn.addEventListener("click", () =>  card.remove());

    // Toggle switch with circle inside
    const toggleSwitch = createElement("div", "toggle-switch");
    if (dataItem.isActive) toggleSwitch.classList.add("is-active");
    const toggleCircle = createElement("div", "toggle-circle");
    toggleSwitch.addEventListener("click", function() {
        toggleSwitch.classList.toggle("is-active");
        dataItem.isActive = !dataItem.isActive;
    })
    toggleSwitch.appendChild(toggleCircle);

    cardFooter.append(removeBtn, toggleSwitch);

    // Append all parts together
    card.append(cardHeader, cardFooter);

    // Add mouse events to the card
    addCardEvents(card);

    return card;
}

// Fetch data and render all cards inside the container
fetch("data.json")
    .then(response => response.json())
    .then(data => {
        const container = document.querySelector(".extensions-list-container");
        data.forEach(item => {
            const card = createCard(item);
            container.appendChild(card);
        });

        const cards = document.querySelectorAll(".extension-card");
        const filterButtons = document.querySelectorAll(".filter-buttons button");

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
                filterButtons.forEach(el => el.classList.remove("is-active"));
                button.classList.add("is-active");
                if (button.innerHTML === "Active") {
                    cards.forEach(card => card.classList.add("is-hidden"));
                    document.querySelectorAll(".extension-card .toggle-switch.is-active")
                        .forEach(toggle => toggle.closest(".extension-card").classList.remove("is-hidden"));
                } else if (button.innerHTML === "Inactive") {
                    cards.forEach(card => card.classList.add("is-hidden"));
                    document.querySelectorAll(".extension-card .toggle-switch:not(.is-active)")
                        .forEach(toggle => toggle.closest(".extension-card").classList.remove("is-hidden"));
                } else {
                    cards.forEach(card => card.classList.remove("is-hidden"));
                }
            });
        });
    })
    .catch(error => console.error("Error loading JSON:", error));


    // ✅ Navbar profile toggle (light/dark mode)
    const navbarProfile = document.querySelector(".navbar-profile");
    navbarProfile.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const icon = navbarProfile.querySelector(".navbar-profile-icon");
        icon.src = document.body.classList.contains("light-mode")
        ? "images/icon-moon.svg"
        : "images/icon-sun.svg";
    });