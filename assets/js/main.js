// ===== SCROLL ANIMATIONS =====
const animateSections = () => {
    const sections = document.querySelectorAll(".section-animate");
    const windowHeight = window.innerHeight * 0.85;
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < windowHeight) {
            section.classList.add("visible");
        }
    });
};
window.addEventListener("scroll", animateSections);
window.addEventListener("resize", animateSections);
animateSections();

// ===== CONTACT FORM =====
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const subject = document.getElementById("subject")?.value.trim();
        const service = document.getElementById("service")?.value;
        const message = document.getElementById("message")?.value.trim();
        if (!name || !email || !subject || !service || !message) {
            alert("Please fill in all fields.");
            return;
        }
        alert("Thank you! We will get back to you soon.");
        contactForm.reset();
    });
}

// ===== NEWSLETTER FORM =====
const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        if (emailInput && emailInput.value.trim()) {
            alert("Thanks for subscribing!");
            newsletterForm.reset();
        } else {
            alert("Please enter a valid email address.");
        }
    });
}

// ===== FAQ ACCORDION =====
document.addEventListener("DOMContentLoaded", function () {
    const faqItems = document.querySelectorAll(".faq-item");

    // Toggle logic
    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        const chevron = question?.querySelector(".fa-chevron-down");

        if (question && answer) {
            question.addEventListener("click", function (e) {
                e.preventDefault();

                // Close others
                faqItems.forEach(other => {
                    if (other !== item) {
                        const otherAnswer = other.querySelector(".faq-answer");
                        const otherChevron = other.querySelector(".fa-chevron-down");
                        if (otherAnswer) otherAnswer.classList.remove("show");
                        if (otherChevron) otherChevron.style.transform = "rotate(0deg)";
                    }
                });

                // Toggle current
                if (answer.classList.contains("show")) {
                    answer.classList.remove("show");
                    if (chevron) chevron.style.transform = "rotate(0deg)";
                } else {
                    answer.classList.add("show");
                    if (chevron) chevron.style.transform = "rotate(180deg)";
                }
            });
        }
    });

    // Search + Category filter
    const searchInput = document.getElementById("faq-search");
    const categoryButtons = document.querySelectorAll(".faq-category");

    function filterFaq() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const activeCategory = document.querySelector(".faq-category.active");
        const category = activeCategory ? activeCategory.dataset.category : "all";

        faqItems.forEach(item => {
            const questionText = item.querySelector(".faq-question span")?.textContent.toLowerCase() || "";
            const answerText = item.querySelector(".faq-answer p")?.textContent.toLowerCase() || "";
            const matchesCategory = category === "all" || item.dataset.category === category;
            const matchesSearch = searchTerm === "" || questionText.includes(searchTerm) || answerText.includes(searchTerm);
            item.style.display = (matchesCategory && matchesSearch) ? "block" : "none";
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterFaq);
    }

    categoryButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            categoryButtons.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            if (searchInput) searchInput.value = "";
            filterFaq();
        });
    });

    // Top grid quick‑jump links
    const topLinks = document.querySelectorAll(".faq-top-grid a");
    if (topLinks.length && searchInput) {
        topLinks.forEach(link => {
            link.addEventListener("click", function (e) {
                e.preventDefault();

                // Reset category to "all"
                categoryButtons.forEach(b => b.classList.remove("active"));
                const allBtn = document.querySelector('.faq-category[data-category="all"]');
                if (allBtn) allBtn.classList.add("active");

                // Set search input to link text (strip icons)
                let text = this.textContent.trim();
                text = text.replace(/[^a-zA-Z0-9\s?]/g, "").trim();
                searchInput.value = text;
                const inputEvent = new Event("input", { bubbles: true });
                searchInput.dispatchEvent(inputEvent);

                // Scroll to FAQ list
                const faqList = document.getElementById("faq-list");
                if (faqList) faqList.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        });
    }

    // Hash‑based deep linking (e.g., #faq-item-1)
    if (window.location.hash) {
        setTimeout(() => {
            const id = window.location.hash.replace("#", "");
            const targetItem = document.getElementById(id);
            if (targetItem) {
                const question = targetItem.querySelector(".faq-question");
                const answer = targetItem.querySelector(".faq-answer");
                const chevron = question?.querySelector(".fa-chevron-down");

                if (question && answer && !answer.classList.contains("show")) {
                    // Close others
                    faqItems.forEach(other => {
                        if (other !== targetItem) {
                            const otherAnswer = other.querySelector(".faq-answer");
                            const otherChevron = other.querySelector(".fa-chevron-down");
                            if (otherAnswer) otherAnswer.classList.remove("show");
                            if (otherChevron) otherChevron.style.transform = "rotate(0deg)";
                        }
                    });
                    answer.classList.add("show");
                    if (chevron) chevron.style.transform = "rotate(180deg)";
                    targetItem.scrollIntoView({ behavior: "smooth", block: "center" });
                }
            }
        }, 300);
    }
});