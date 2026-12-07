// CafeHoppers: interactive cafe discovery prototype.
// All cafe listings and amenity details are illustrative sample data.

const cafes = [
    {
        id: 1, name: "The Slow Room", area: "Bandra West",
        category: "Coffee & quiet corners", price: 550,
        description: "A softly lit sample listing imagined for slow mornings, journaling and a second cup.",
        image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=80",
        vibes: ["quiet", "solo", "study", "artsy"]
    },
    {
        id: 2, name: "Goodkind Coffee", area: "Khar",
        category: "Coffee & laptop days", price: 450,
        description: "A sample neighbourhood coffee spot for planning sessions and catching up on your own time.",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80",
        vibes: ["work", "solo", "study"]
    },
    {
        id: 3, name: "Sunday Elsewhere", area: "Juhu",
        category: "Brunch & outdoors", price: 700,
        description: "A sample listing for long brunches, leafy corners and plans with nowhere to rush.",
        image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
        vibes: ["outdoor", "date", "solo", "pet"]
    },
    {
        id: 4, name: "Little Fern Cafe", area: "Andheri",
        category: "Garden-inspired", price: 400,
        description: "A fictional sample concept with a garden-inspired mood and room for a change of scene.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
        vibes: ["pet", "outdoor", "artsy", "solo"]
    },
    {
        id: 5, name: "Paper & Pour", area: "Fort",
        category: "Books, coffee & focus", price: 500,
        description: "A sample idea for book lovers, thoughtful conversations and getting a few pages done.",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
        vibes: ["quiet", "study", "work", "solo", "artsy"]
    },
    {
        id: 6, name: "Velvet Hour", area: "Colaba",
        category: "Date-night atmosphere", price: 850,
        description: "A fictional, intimate-feeling cafe concept for an unhurried catch-up or a little occasion.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        vibes: ["date", "artsy", "outdoor"]
    },
    {
        id: 7, name: "Moss & Milk", area: "Bandra",
        category: "Plants & slow coffee", price: 480,
        description: "A sample listing built around earthy textures, a relaxed pace and solo coffee breaks.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
        vibes: ["pet", "quiet", "solo", "artsy"]
    },
    {
        id: 8, name: "Daylight Social", area: "Bandra West",
        category: "Brunch & conversations", price: 650,
        description: "A sample place for a bright table, a catch-up that runs long and a weekend reset.",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
        vibes: ["date", "outdoor", "work", "artsy"]
    },
    {
        id: 9, name: "The Corner Chapter", area: "Andheri",
        category: "Study & solo time", price: 350,
        description: "A sample budget-conscious concept for a notebook, a task list and time to yourself.",
        image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80",
        vibes: ["study", "work", "quiet", "solo"]
    }
];

const vibeNames = {
    pet: "Pet-friendly",
    work: "Work-friendly",
    quiet: "Quiet & reading",
    date: "Date night",
    outdoor: "Outdoor seating",
    solo: "Solo-friendly",
    study: "Study-friendly",
    artsy: "Artsy & aesthetic"
};

const loginPage = document.getElementById("login-page");
const homePage = document.getElementById("home-page");
const authForm = document.getElementById("auth-form");
const nameField = document.getElementById("name-field");
const formTitle = document.getElementById("form-title");
const formDescription = document.getElementById("form-description");
const switchLabel = document.getElementById("switch-label");
const switchButton = document.getElementById("switch-button");
const submitButton = document.getElementById("submit-button");
const authError = document.getElementById("auth-error");
const dropdownButton = document.getElementById("dropdown-button");
const dropdownMenu = document.getElementById("dropdown-menu");
const dropdownLabel = document.getElementById("dropdown-label");
const cafeList = document.getElementById("cafe-list");
const savedList = document.getElementById("saved-list");

let isSignup = false;
let selectedVibes = [];
let appliedVibes = [];
let savedIds = JSON.parse(localStorage.getItem("cafehoppers-saved") || "[]");
let currentUser = JSON.parse(localStorage.getItem("cafehoppers-demo-user") || "null");

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

function enterHome(user) {
    currentUser = user;
    localStorage.setItem("cafehoppers-demo-user", JSON.stringify(user));
    loginPage.classList.add("hidden");
    homePage.classList.remove("hidden");
    document.querySelector(".profile-button").textContent =
        (user.name || user.email || "G").charAt(0).toUpperCase();
    renderCafes();
    renderSaved();
    window.scrollTo(0, 0);
}

function showLogin() {
    localStorage.removeItem("cafehoppers-demo-user");
    currentUser = null;
    homePage.classList.add("hidden");
    loginPage.classList.remove("hidden");
    authForm.reset();
    setAuthMode(false);
    window.scrollTo(0, 0);
}

function setAuthMode(signup) {
    isSignup = signup;
    nameField.classList.toggle("hidden", !signup);
    document.getElementById("name").required = signup;
    formTitle.textContent = signup ? "Make yourself at home." : "Welcome back.";
    formDescription.textContent = signup
        ? "Create a little space for your cafe discoveries."
        : "Sign in and find a space that feels like yours.";
    switchLabel.textContent = signup ? "Already have an account?" : "New around here?";
    switchButton.textContent = signup ? "Sign in" : "Create an account";
    submitButton.textContent = signup ? "Create account ↗" : "Sign in ↗";
    authError.textContent = "";
}

switchButton.addEventListener("click", () => setAuthMode(!isSignup));

authForm.addEventListener("submit", event => {
    event.preventDefault();
    authError.textContent = "";

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const name = document.getElementById("name").value.trim();

    if (password.length < 4) {
        authError.textContent = "Please enter at least 4 characters for this demo.";
        return;
    }

    if (isSignup && !name) {
        authError.textContent = "Please enter your name.";
        return;
    }

    // Demo only: passwords are never saved or checked by a server.
    enterHome({
        name: isSignup ? name : email.split("@")[0],
        email: email
    });
});

document.getElementById("guest-button").addEventListener("click", () => {
    enterHome({ name: "Guest", email: "" });
});

document.getElementById("logout-button").addEventListener("click", () => {
    if (confirm("Sign out of the CafeHoppers demo?")) showLogin();
});

function getCheckedVibes() {
    return [...dropdownMenu.querySelectorAll('input[type="checkbox"]:checked')]
        .map(input => input.value);
}

function updateDropdownLabel() {
    dropdownLabel.textContent = selectedVibes.length
        ? selectedVibes.map(vibe => vibeNames[vibe]).join(", ")
        : "What kind of space are you looking for?";
    dropdownButton.setAttribute("aria-expanded", String(!dropdownMenu.classList.contains("hidden")));
}

dropdownButton.addEventListener("click", () => {
    dropdownMenu.classList.toggle("hidden");
    updateDropdownLabel();
});
dropdownMenu.addEventListener("change", () => {
    selectedVibes = getCheckedVibes();
    appliedVibes = [...selectedVibes];

    updateDropdownLabel();
    renderCafes();
});


document.getElementById("apply-filters").addEventListener("click", () => {
    appliedVibes = [...selectedVibes];
    dropdownMenu.classList.add("hidden");
    updateDropdownLabel();
    renderCafes();
});

document.addEventListener("click", event => {
    if (!event.target.closest(".dropdown")) {
        dropdownMenu.classList.add("hidden");
        updateDropdownLabel();
    }
});

document.getElementById("search").addEventListener("input", renderCafes);
document.getElementById("area-filter").addEventListener("change", renderCafes);
document.getElementById("sort-filter").addEventListener("change", renderCafes);

document.getElementById("clear-filters").addEventListener("click", clearFilters);

function clearFilters() {
    selectedVibes = [];
    appliedVibes = [];
    dropdownMenu.querySelectorAll('input[type="checkbox"]').forEach(input => {
        input.checked = false;
    });
    document.getElementById("search").value = "";
    document.getElementById("area-filter").value = "All";
    document.getElementById("sort-filter").value = "curated";
    updateDropdownLabel();
    renderCafes();
}

function getFilteredCafes() {
    const query = document.getElementById("search").value.trim().toLowerCase();
    const area = document.getElementById("area-filter").value;
    const sort = document.getElementById("sort-filter").value;

    let result = cafes.filter(cafe => {
        const searchable = `${cafe.name} ${cafe.area} ${cafe.category} ${cafe.description} ${cafe.vibes.map(v => vibeNames[v]).join(" ")}`.toLowerCase();
        const matchesQuery = !query || searchable.includes(query);
        const matchesArea = area === "All" || cafe.area === area;
        const matchesVibes = appliedVibes.every(vibe => cafe.vibes.includes(vibe));
        return matchesQuery && matchesArea && matchesVibes;
    });

    if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    return result;
}

function cardHTML(cafe) {
    const isSaved = savedIds.includes(cafe.id);
    const tags = cafe.vibes.slice(0, 3).map(vibe =>
        `<span class="tag">${escapeHTML(vibeNames[vibe])}</span>`
    ).join("");

    return `
        <article class="cafe-card">
            <div class="cafe-photo">
                <img src="${escapeHTML(cafe.image)}" alt="Sample cafe atmosphere for ${escapeHTML(cafe.name)}" loading="lazy">
                <span class="photo-tag">${escapeHTML(cafe.category)}</span>
                <button class="heart-button ${isSaved ? "saved" : ""}"
                    data-save="${cafe.id}" type="button"
                    aria-label="${isSaved ? "Remove" : "Save"} ${escapeHTML(cafe.name)}"
                    aria-pressed="${isSaved}">${isSaved ? "♥" : "♡"}</button>
            </div>
            <div class="cafe-info">
                <div class="cafe-title-row">
                    <h3>${escapeHTML(cafe.name)}</h3>
                    <span class="price-label">${cafe.price < 450 ? "₹" : cafe.price < 650 ? "₹₹" : "₹₹₹"}</span>
                </div>
                <p class="cafe-location">⌖ ${escapeHTML(cafe.area)}, Mumbai · Sample</p>
                <p class="cafe-description">${escapeHTML(cafe.description)}</p>
                <div class="tag-row">${tags}</div>
                <div class="cafe-card-bottom">
                    <span>Approx. ₹${cafe.price} for two*</span>
                    <button class="details-button" data-details="${cafe.id}" type="button">Know more ↗</button>
                </div>
            </div>
        </article>`;
}

function renderCafes() {
    const result = getFilteredCafes();
    cafeList.innerHTML = result.map(cardHTML).join("");
    document.getElementById("empty-message").classList.toggle("hidden", result.length > 0);
    document.getElementById("results-count").textContent =
        `${result.length} ${result.length === 1 ? "place" : "places"} to match your mood`;

    document.getElementById("active-filters").innerHTML = [
        ...appliedVibes.map(vibe => `<span class="filter-chip">${escapeHTML(vibeNames[vibe])}</span>`),
        ...(document.getElementById("area-filter").value !== "All"
            ? [`<span class="filter-chip">${escapeHTML(document.getElementById("area-filter").value)}</span>`]
            : [])
    ].join("");
}

function renderSaved() {
    const saved = cafes.filter(cafe => savedIds.includes(cafe.id));
    document.getElementById("saved-count").textContent = saved.length;
    savedList.innerHTML = saved.map(cardHTML).join("");
    document.getElementById("saved-empty").classList.toggle("hidden", saved.length > 0);
}

function toggleSave(id) {
    if (savedIds.includes(id)) {
        savedIds = savedIds.filter(savedId => savedId !== id);
    } else {
        savedIds.push(id);
    }
    localStorage.setItem("cafehoppers-saved", JSON.stringify(savedIds));
    renderCafes();
    renderSaved();
}

document.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    if (saveButton) {
        toggleSave(Number(saveButton.dataset.save));
        return;
    }

    const detailsButton = event.target.closest("[data-details]");
    if (detailsButton) showDetails(Number(detailsButton.dataset.details));
});

function showDetails(id) {
sss
    const cafe = cafes.find(item => item.id === id);
    if (!cafe) return;

    const vibeTags = cafe.vibes.map(vibe =>
        `<span class="tag">${escapeHTML(vibeNames[vibe])}</span>`
    ).join("");

    document.getElementById("modal-details").innerHTML = `
        <img class="modal-photo"
             src="${escapeHTML(cafe.image)}"
             alt="Cafe atmosphere for ${escapeHTML(cafe.name)}">

        <div class="modal-body">
            <p class="eyebrow">THE CAFE NOTEBOOK</p>
            <h2 id="modal-title">${escapeHTML(cafe.name)}</h2>

            <p class="modal-meta">
                ⌖ ${escapeHTML(cafe.area)}, Mumbai · Sample listing
            </p>

            <p>${escapeHTML(cafe.description)}</p>

            <h3>Why it might fit your mood</h3>
            <div class="tag-row">${vibeTags}</div>

            <div class="amenities">
                <div class="amenity">
                    <span>Neighbourhood</span>
                    <strong>${escapeHTML(cafe.area)}</strong>
                </div>
                <div class="amenity">
                    <span>Estimated spend for two</span>
                    <strong>₹${cafe.price}</strong>
                </div>
            </div>

            <p class="verification-note">
                This is an illustrative sample listing, not a verified
                real venue. The price is an example. Check venue details
                and current prices before visiting.
            </p>

            <button class="button dark-button modal-save"
                    id="modal-save-button" type="button">
                ${savedIds.includes(cafe.id)
                    ? "♥ Saved to my Little Black Book"
                    : "♡ Save to my Little Black Book"}
            </button>
        </div>`;

    // Attach the save action directly to the popup button.
    const modalSaveButton = document.getElementById("modal-save-button");

    modalSaveButton.addEventListener("click", () => {
        toggleSave(cafe.id);

        modalSaveButton.textContent = savedIds.includes(cafe.id)
            ? "♥ Saved to my Little Black Book"
            : "♡ Save to my Little Black Book";
    });

    document.getElementById("cafe-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}function showDetails(id) {
    const cafe = cafes.find(item => item.id === id);
    if (!cafe) return;

    const vibeTags = cafe.vibes.map(vibe =>
        `<span class="tag">${escapeHTML(vibeNames[vibe])}</span>`
    ).join("");

    document.getElementById("modal-details").innerHTML = `
        <img class="modal-photo"
             src="${escapeHTML(cafe.image)}"
             alt="Cafe atmosphere for ${escapeHTML(cafe.name)}">

        <div class="modal-body">
            <p class="eyebrow">THE CAFE NOTEBOOK</p>
            <h2 id="modal-title">${escapeHTML(cafe.name)}</h2>

            <p class="modal-meta">
                ⌖ ${escapeHTML(cafe.area)}, Mumbai · Sample listing
            </p>

            <p>${escapeHTML(cafe.description)}</p>

            <h3>Why it might fit your mood</h3>
            <div class="tag-row">${vibeTags}</div>

            <div class="amenities">
                <div class="amenity">
                    <span>Neighbourhood</span>
                    <strong>${escapeHTML(cafe.area)}</strong>
                </div>
                <div class="amenity">
                    <span>Estimated spend for two</span>
                    <strong>₹${cafe.price}</strong>
                </div>
            </div>

            <p class="verification-note">
                This is an illustrative sample listing, not a verified
                real venue. The price is an example. Check venue details
                and current prices before visiting.
            </p>

            <button class="button dark-button modal-save"
                    id="modal-save-button" type="button">
                ${savedIds.includes(cafe.id)
                    ? "♥ Saved to my Little Black Book"
                    : "♡ Save to my Little Black Book"}
            </button>
        </div>`;

    // Attach the save action directly to the popup button.
    const modalSaveButton = document.getElementById("modal-save-button");

    modalSaveButton.addEventListener("click", () => {
        toggleSave(cafe.id);

        modalSaveButton.textContent = savedIds.includes(cafe.id)
            ? "♥ Saved to my Little Black Book"
            : "♡ Save to my Little Black Book";
    });

    document.getElementById("cafe-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}function showDetails(id) {
    const cafe = cafes.find(item => item.id === id);
    if (!cafe) return;

    const vibeTags = cafe.vibes.map(vibe =>
        `<span class="tag">${escapeHTML(vibeNames[vibe])}</span>`
    ).join("");

    document.getElementById("modal-details").innerHTML = `
        <img class="modal-photo"
             src="${escapeHTML(cafe.image)}"
             alt="Cafe atmosphere for ${escapeHTML(cafe.name)}">

        <div class="modal-body">
            <p class="eyebrow">THE CAFE NOTEBOOK</p>
            <h2 id="modal-title">${escapeHTML(cafe.name)}</h2>

            <p class="modal-meta">
                ⌖ ${escapeHTML(cafe.area)}, Mumbai · Sample listing
            </p>

            <p>${escapeHTML(cafe.description)}</p>

            <h3>Why it might fit your mood</h3>
            <div class="tag-row">${vibeTags}</div>

            <div class="amenities">
                <div class="amenity">
                    <span>Neighbourhood</span>
                    <strong>${escapeHTML(cafe.area)}</strong>
                </div>
                <div class="amenity">
                    <span>Estimated spend for two</span>
                    <strong>₹${cafe.price}</strong>
                </div>
            </div>

            <p class="verification-note">
                This is an illustrative sample listing, not a verified
                real venue. The price is an example. Check venue details
                and current prices before visiting.
            </p>

            <button class="button dark-button modal-save"
                    id="modal-save-button" type="button">
                ${savedIds.includes(cafe.id)
                    ? "♥ Saved to my Little Black Book"
                    : "♡ Save to my Little Black Book"}
            </button>
        </div>`;

    // Attach the save action directly to the popup button.
    const modalSaveButton = document.getElementById("modal-save-button");

    modalSaveButton.addEventListener("click", () => {
        toggleSave(cafe.id);

        modalSaveButton.textContent = savedIds.includes(cafe.id)
            ? "♥ Saved to my Little Black Book"
            : "♡ Save to my Little Black Book";
    });

    document.getElementById("cafe-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}function showDetails(id) {
    const cafe = cafes.find(item => item.id === id);
    if (!cafe) return;

    const vibeTags = cafe.vibes.map(vibe =>
        `<span class="tag">${escapeHTML(vibeNames[vibe])}</span>`
    ).join("");

    document.getElementById("modal-details").innerHTML = `
        <img class="modal-photo"
             src="${escapeHTML(cafe.image)}"
             alt="Cafe atmosphere for ${escapeHTML(cafe.name)}">

        <div class="modal-body">
            <p class="eyebrow">THE CAFE NOTEBOOK</p>
            <h2 id="modal-title">${escapeHTML(cafe.name)}</h2>

            <p class="modal-meta">
                ⌖ ${escapeHTML(cafe.area)}, Mumbai · Sample listing
            </p>

            <p>${escapeHTML(cafe.description)}</p>

            <h3>Why it might fit your mood</h3>
            <div class="tag-row">${vibeTags}</div>

            <div class="amenities">
                <div class="amenity">
                    <span>Neighbourhood</span>
                    <strong>${escapeHTML(cafe.area)}</strong>
                </div>
                <div class="amenity">
                    <span>Estimated spend for two</span>
                    <strong>₹${cafe.price}</strong>
                </div>
            </div>

            <p class="verification-note">
                This is an illustrative sample listing, not a verified
                real venue. The price is an example. Check venue details
                and current prices before visiting.
            </p>

            <button class="button dark-button modal-save"
                    id="modal-save-button" type="button">
                ${savedIds.includes(cafe.id)
                    ? "♥ Saved to my Little Black Book"
                    : "♡ Save to my Little Black Book"}
            </button>
        </div>`;

    // Attach the save action directly to the popup button.
    const modalSaveButton = document.getElementById("modal-save-button");

    modalSaveButton.addEventListener("click", () => {
        toggleSave(cafe.id);

        modalSaveButton.textContent = savedIds.includes(cafe.id)
            ? "♥ Saved to my Little Black Book"
            : "♡ Save to my Little Black Book";
    });

    document.getElementById("cafe-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}
function showDetails(id) {
    const cafe = cafes.find(item => item.id === id);
    if (!cafe) return;

    const vibeTags = cafe.vibes.map(vibe =>
        `<span class="tag">${escapeHTML(vibeNames[vibe])}</span>`
    ).join("");

    document.getElementById("modal-details").innerHTML = `
        <img class="modal-photo"
             src="${escapeHTML(cafe.image)}"
             alt="Cafe atmosphere for ${escapeHTML(cafe.name)}">

        <div class="modal-body">
            <p class="eyebrow">THE CAFE NOTEBOOK</p>
            <h2 id="modal-title">${escapeHTML(cafe.name)}</h2>

            <p class="modal-meta">
                ⌖ ${escapeHTML(cafe.area)}, Mumbai · Sample listing
            </p>

            <p>${escapeHTML(cafe.description)}</p>

            <h3>Why it might fit your mood</h3>
            <div class="tag-row">${vibeTags}</div>

            <div class="amenities">
                <div class="amenity">
                    <span>Neighbourhood</span>
                    <strong>${escapeHTML(cafe.area)}</strong>
                </div>
                <div class="amenity">
                    <span>Estimated spend for two</span>
                    <strong>₹${cafe.price}</strong>
                </div>
            </div>

            <p class="verification-note">
                This is an illustrative sample listing, not a verified
                real venue. The price is an example. Check venue details
                and current prices before visiting.
            </p>

            <button class="button dark-button modal-save"
                    id="modal-save-button" type="button">
                ${savedIds.includes(cafe.id)
                    ? "♥ Saved to my Little Black Book"
                    : "♡ Save to my Little Black Book"}
            </button>
        </div>`;

    // Attach the save action directly to the popup button.
    const modalSaveButton = document.getElementById("modal-save-button");

    modalSaveButton.addEventListener("click", () => {
        toggleSave(cafe.id);

        modalSaveButton.textContent = savedIds.includes(cafe.id)
            ? "♥ Saved to my Little Black Book"
            : "♡ Save to my Little Black Book";
    });

    document.getElementById("cafe-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}
function showDetails(id) {
    const cafe = cafes.find(item => item.id === id);
    if (!cafe) return;
    const vibeTags = cafe.vibes.map(vibe =>
        `<span class="tag">${escapeHTML(vibeNames[vibe])}</span>`
    ).join("");

    document.getElementById("modal-details").innerHTML = `
        <img class="modal-photo"
             src="${escapeHTML(cafe.image)}"
             alt="Cafe atmosphere for ${escapeHTML(cafe.name)}">

        <div class="modal-body">
            <p class="eyebrow">THE CAFE NOTEBOOK</p>
            <h2 id="modal-title">${escapeHTML(cafe.name)}</h2>

            <p class="modal-meta">
                ⌖ ${escapeHTML(cafe.area)}, Mumbai · Sample listing
            </p>

            <p>${escapeHTML(cafe.description)}</p>

            <h3>Why it might fit your mood</h3>
            <div class="tag-row">${vibeTags}</div>

            <div class="amenities">
                <div class="amenity">
                    <span>Neighbourhood</span>
                    <strong>${escapeHTML(cafe.area)}</strong>
                </div>
                <div class="amenity">
                    <span>Estimated spend for two</span>
                    <strong>₹${cafe.price}</strong>
                </div>
            </div>

            <p class="verification-note">
                This is an illustrative sample listing, not a verified
                real venue. The price is an example. Check venue details
                and current prices before visiting.
            </p>

            <button class="button dark-button modal-save"
                    id="modal-save-button" type="button">
                ${savedIds.includes(cafe.id)
                    ? "♥ Saved to my Little Black Book"
                    : "♡ Save to my Little Black Book"}
            </button>
        </div>`;

    // Attach the save action directly to the popup button.
    const modalSaveButton = document.getElementById("modal-save-button");

    modalSaveButton.addEventListener("click", () => {
        toggleSave(cafe.id);

        modalSaveButton.textContent = savedIds.includes(cafe.id)
            ? "♥ Saved to my Little Black Book"
            : "♡ Save to my Little Black Book";
    });

    document.getElementById("cafe-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    document.getElementById("cafe-modal").classList.add("hidden");
    document.body.style.overflow = "";
}

document.getElementById("close-modal").addEventListener("click", closeModal);
document.getElementById("cafe-modal").addEventListener("click", event => {
    if (event.target.id === "cafe-modal") closeModal();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeModal();
        dropdownMenu.classList.add("hidden");
        updateDropdownLabel();
    }
});

// Restore this browser's demo profile if one exists.
if (currentUser) enterHome(currentUser);
else setAuthMode(false);

updateDropdownLabel();
renderCafes();
renderSaved();
// Make Discover reset filters and show every cafe.
document.querySelectorAll('.navbar nav a[href="#discover"]').forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        clearFilters();

        document.querySelector(".content").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

// Replace any broken cafe image with a working fallback.
document.addEventListener("error", event => {
    const img = event.target;

    if (img instanceof HTMLImageElement && img.closest(".cafe-card")) {
        img.onerror = null;
        img.src = "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=80";
        img.alt = "Cafe interior";
    }
}, true);
