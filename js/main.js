// Create each product card using information from data.js.
// Adapted from Lab 7 & 8 Part C.

function cardHTML(item) {
    return `
        <div class="col-12 md:col-6 lg:col-3">
            <article class="card h-100">

                <img src="${item.image}" 
                     class="card-img-top" 
                     alt="${item.title}">

                <div class="card-body">

                    <p>${item.category}</p>

                    <h3 class="card-title">${item.title}</h3>

                    <p class="card-text">${item.description}</p>

                    <div class="card-buttons mt-auto">

                        <a href="detail.html"
                           class="btn-solid theme-primary">
                            Details
                        </a>

                        <button type="button"
                                class="btn-outline theme-primary save-btn"
                                data-id="${item.id}"
                                aria-pressed="false">
                            Save
                        </button>

                    </div>
                </div>
            </article>
        </div>`;
}

// Generate product cards on index.html
const tourList = document.querySelector("#tourList");

if (tourList) {
    tourList.innerHTML = doors.map(cardHTML).join("");
}

// Dark mode toggle 
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";

    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});


// Save button feature in main page/index.html
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

if (tourList) {

    tourList.addEventListener("click", event => {
        const btn = event.target.closest(".save-btn");
        if (!btn) return;

        const id = Number(btn.dataset.id);
        const isSaved = btn.classList.toggle("is-saved");
        btn.textContent = isSaved ? "Saved" : "Save";
        btn.setAttribute("aria-pressed", isSaved);

        if (isSaved) {
            savedIds.push(id);
        } else {
            savedIds.splice(savedIds.indexOf(id), 1);
        }

        savedCount.textContent = savedIds.length;
    });

}
// Read more / Show less feature for detail page
// Adapted from Lab 7 & 8 Part B.

const moreInfo = document.querySelector("#moreInfo");
const readMoreBtn = document.querySelector("#readMoreBtn");

if (readMoreBtn) {

    readMoreBtn.addEventListener("click", () => {
        const hideStatus = moreInfo.classList.toggle("d-none");

        if (hideStatus == true) {
            readMoreBtn.textContent = "Read more";
            readMoreBtn.setAttribute("aria-expanded", "false");
        } else {
            readMoreBtn.textContent = "Show less";
            readMoreBtn.setAttribute("aria-expanded", "true");
        }
    });
}

// Character count in contact page
// Adapted from Lab 7 DOM manipulation and event listeners.

const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

if (message) {

    message.addEventListener("input", () => {
        charCount.textContent = `${message.value.length} / 500 characters`;
    });

}