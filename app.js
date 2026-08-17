/* =========================================================
   LM LEARN — APP.JS
   ========================================================= */

"use strict";


/* =========================================================
   TELEGRAM WEB APP
   ========================================================= */

const tg = window.Telegram?.WebApp || null;

if (tg) {
    tg.ready();
    tg.expand();

    try {
        tg.setHeaderColor("#ffffff");
        tg.setBackgroundColor("#f5f7fb");
    } catch (error) {
        console.log("Telegram theme setup skipped.");
    }
}


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const searchInput =
    document.getElementById("searchInput");

const clearSearch =
    document.getElementById("clearSearch");

const categoryList =
    document.getElementById("categoryList");

const courseGrid =
    document.getElementById("courseGrid");

const courseModal =
    document.getElementById("courseModal");

const modalClose =
    document.getElementById("modalClose");

const modalOverlay =
    courseModal?.querySelector(".modal-overlay");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalCategory =
    document.getElementById("modalCategory");

const modalCourseIcon =
    document.getElementById("modalCourseIcon");

const modalStart =
    document.getElementById("modalStart");

const loadingScreen =
    document.getElementById("loadingScreen");


/* =========================================================
   COURSE DATA
   ========================================================= */

const courses = {

    "english-zero": {
        title: "Learn English From Zero",
        category: "LANGUAGE",
        icon: "🇬🇧",
        description:
            "Start your English learning journey from the basics and gradually improve your everyday communication skills."
    },

    "english-speaking": {
        title: "English Speaking From Beginner",
        category: "LANGUAGE",
        icon: "🗣️",
        description:
            "Practice useful everyday English phrases and improve your confidence in speaking."
    },

    "web-development": {
        title: "Web Development Basics",
        category: "TECHNOLOGY",
        icon: "💻",
        description:
            "Learn HTML, CSS and JavaScript step by step and build your first websites."
    },

    "digital-business": {
        title: "Digital Business Fundamentals",
        category: "BUSINESS",
        icon: "📈",
        description:
            "Learn the fundamentals of building and growing an online business."
    },

    "study-skills": {
        title: "Smart Study Skills",
        category: "EDUCATION",
        icon: "🧠",
        description:
            "Discover practical techniques for learning, remembering and studying more effectively."
    }

};


/* =========================================================
   OPEN COURSE MODAL
   ========================================================= */

function openCourse(courseId) {

    const course = courses[courseId];

    if (!course) {
        console.warn(
            "Course not found:",
            courseId
        );

        return;
    }


    modalTitle.textContent =
        course.title;

    modalCategory.textContent =
        course.category;

    modalDescription.textContent =
        course.description;

    modalCourseIcon.textContent =
        course.icon;


    modalStart.dataset.course =
        courseId;


    courseModal.classList.add("show");

    courseModal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.style.overflow =
        "hidden";


    haptic("light");
}


/* =========================================================
   CLOSE COURSE MODAL
   ========================================================= */

function closeCourseModal() {

    courseModal.classList.remove("show");

    courseModal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.style.overflow =
        "";


    haptic("light");
}


/* =========================================================
   COURSE BUTTONS
   ========================================================= */

document.querySelectorAll(
    "[data-course]"
).forEach(button => {

    button.addEventListener(
        "click",
        event => {

            const courseId =
                event.currentTarget.dataset.course;

            openCourse(courseId);
        }
    );

});


/* =========================================================
   MODAL EVENTS
   ========================================================= */

modalClose?.addEventListener(
    "click",
    closeCourseModal
);

modalOverlay?.addEventListener(
    "click",
    closeCourseModal
);


/* =========================================================
   MODAL START COURSE
   ========================================================= */

modalStart?.addEventListener(
    "click",
    () => {

        const courseId =
            modalStart.dataset.course;

        if (!courseId) {
            return;
        }

        haptic("medium");

        /*
         * Later this button will open the
         * real course/video page.
         */

        console.log(
            "Starting course:",
            courseId
        );

        closeCourseModal();

        showToast(
            "Course is ready — video system will be connected next."
        );

    }
);


/* =========================================================
   SEARCH
   ========================================================= */

function searchCourses() {

    const query =
        searchInput.value
            .trim()
            .toLowerCase();


    clearSearch.style.display =
        query.length > 0
            ? "block"
            : "none";


    const cards =
        courseGrid.querySelectorAll(
            ".course-card"
        );


    let visibleCount = 0;


    cards.forEach(card => {

        const title =
            (
                card.dataset.title || ""
            ).toLowerCase();


        const category =
            (
                card.dataset.category || ""
            ).toLowerCase();


        const matches =
            title.includes(query) ||
            category.includes(query);


        if (matches) {

            card.classList.remove(
                "hidden"
            );

            visibleCount++;

        } else {

            card.classList.add(
                "hidden"
            );

        }

    });


    removeNoResults();


    if (
        query.length > 0 &&
        visibleCount === 0
    ) {

        showNoResults(
            "No courses found",
            "Try searching for another course."
        );

    }

}


/* Search listener */

searchInput?.addEventListener(
    "input",
    searchCourses
);


/* =========================================================
   CLEAR SEARCH
   ========================================================= */

clearSearch?.addEventListener(
    "click",
    () => {

        searchInput.value = "";

        clearSearch.style.display =
            "none";

        resetCourseVisibility();

        searchInput.focus();

        haptic("light");

    }
);


/* =========================================================
   RESET COURSE VISIBILITY
   ========================================================= */

function resetCourseVisibility() {

    const cards =
        courseGrid.querySelectorAll(
            ".course-card"
        );


    cards.forEach(card => {

        card.classList.remove(
            "hidden"
        );

    });


    removeNoResults();
}


/* =========================================================
   CATEGORY FILTER
   ========================================================= */

categoryList?.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                ".category-item"
            );


        if (!button) {
            return;
        }


        const category =
            button.dataset.category;


        document.querySelectorAll(
            ".category-item"
        ).forEach(item => {

            item.classList.remove(
                "active"
            );

        });


        button.classList.add(
            "active"
        );


        filterCategory(category);

        haptic("light");

    }
);


/* =========================================================
   FILTER CATEGORY
   ========================================================= */

function filterCategory(category) {

    const cards =
        courseGrid.querySelectorAll(
            ".course-card"
        );


    let visibleCount = 0;


    cards.forEach(card => {

        const cardCategory =
            card.dataset.category;


        if (
            category === "all" ||
            cardCategory === category
        ) {

            card.classList.remove(
                "hidden"
            );

            visibleCount++;

        } else {

            card.classList.add(
                "hidden"
            );

        }

    });


    removeNoResults();


    if (visibleCount === 0) {

        showNoResults(
            "No courses available",
            "More courses will be added soon."
        );

    }

}


/* =========================================================
   NO RESULTS
   ========================================================= */

function showNoResults(
    title,
    message
) {

    removeNoResults();


    const element =
        document.createElement(
            "div"
        );


    element.className =
        "no-results";


    element.innerHTML = `
        <strong>${escapeHTML(title)}</strong>
        <span>${escapeHTML(message)}</span>
    `;


    courseGrid.appendChild(
        element
    );

}


/* =========================================================
   REMOVE NO RESULTS
   ========================================================= */

function removeNoResults() {

    const element =
        courseGrid.querySelector(
            ".no-results"
        );


    if (element) {
        element.remove();
    }

}


/* =========================================================
   BOTTOM NAVIGATION
   ========================================================= */

document.querySelectorAll(
    ".nav-item"
).forEach(item => {

    item.addEventListener(
        "click",
        () => {

            const page =
                item.dataset.page;


            document.querySelectorAll(
                ".nav-item"
            ).forEach(nav => {

                nav.classList.remove(
                    "active"
                );

            });


            item.classList.add(
                "active"
            );


            haptic("light");


            handleNavigation(
                page
            );

        }
    );

});


/* =========================================================
   NAVIGATION HANDLER
   ========================================================= */

function handleNavigation(page) {

    switch (page) {

        case "home":

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            break;


        case "courses":

            document
                .querySelector(
                    ".courses-section"
                )
                ?.scrollIntoView({
                    behavior: "smooth"
                });

            break;


        case "search":

            document
                .querySelector(
                    ".search-section"
                )
                ?.scrollIntoView({
                    behavior: "smooth"
                });

            setTimeout(
                () => searchInput?.focus(),
                350
            );

            break;


        case "profile":

            showToast(
                "Profile system will be connected soon."
            );

            break;

    }

}


/* =========================================================
   SEE ALL BUTTONS
   ========================================================= */

document.getElementById(
    "viewAllCourses"
)?.addEventListener(
    "click",
    () => {

        document
            .querySelector(
                ".courses-section"
            )
            ?.scrollIntoView({
                behavior: "smooth"
            });

    }
);


document.getElementById(
    "viewAllContinue"
)?.addEventListener(
    "click",
    () => {

        document
            .querySelector(
                ".continue-section"
            )
            ?.scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* =========================================================
   PROFILE BUTTON
   ========================================================= */

document.getElementById(
    "profileButton"
)?.addEventListener(
    "click",
    () => {

        haptic("light");

        showToast(
            "Profile system will be connected soon."
        );

    }
);


/* =========================================================
   ALL CATEGORIES
   ========================================================= */

document.getElementById(
    "allCategories"
)?.addEventListener(
    "click",
    () => {

        document
            .querySelector(
                ".categories-section"
            )
            ?.scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* =========================================================
   TOAST
   ========================================================= */

function showToast(message) {

    const oldToast =
        document.querySelector(
            ".lm-toast"
        );


    if (oldToast) {
        oldToast.remove();
    }


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        "lm-toast";


    toast.textContent =
        message;


    Object.assign(
        toast.style,
        {
            position: "fixed",
            left: "50%",
            bottom: "88px",
            transform: "translateX(-50%)",
            zIndex: "9999",
            maxWidth: "calc(100% - 40px)",
            padding: "11px 15px",
            borderRadius: "13px",
            background: "#111827",
            color: "#ffffff",
            fontSize: "11px",
            fontWeight: "600",
            textAlign: "center",
            boxShadow:
                "0 12px 30px rgba(0,0,0,0.2)",
            opacity: "0",
            transition:
                "opacity .2s ease"
        }
    );


    document.body.appendChild(
        toast
    );


    requestAnimationFrame(
        () => {

            toast.style.opacity =
                "1";

        }
    );


    setTimeout(
        () => {

            toast.style.opacity =
                "0";

            setTimeout(
                () => toast.remove(),
                250
            );

        },
        2500
    );

}


/* =========================================================
   TELEGRAM HAPTIC FEEDBACK
   ========================================================= */

function haptic(type = "light") {

    try {

        if (
            tg &&
            tg.HapticFeedback
        ) {

            tg.HapticFeedback
                .impactOccurred(
                    type
                );

        }

    } catch (error) {

        // Ignore haptic errors

    }

}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHTML(value) {

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================================
   LOADING SCREEN
   ========================================================= */

window.addEventListener(
    "load",
    () => {

        setTimeout(
            () => {

                loadingScreen
                    ?.classList
                    .add("hidden");

            },
            500
        );

    }
);


/* =========================================================
   KEYBOARD / ESC
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            if (
                courseModal
                    ?.classList
                    .contains("show")
            ) {

                closeCourseModal();

            }

        }

    }
);


/* =========================================================
   TELEGRAM USER INFO
   ========================================================= */

function getTelegramUser() {

    if (
        !tg ||
        !tg.initDataUnsafe
    ) {

        return null;

    }


    return (
        tg.initDataUnsafe.user ||
        null
    );

}


/* =========================================================
   INITIALIZATION
   ========================================================= */

function initializeApp() {

    const user =
        getTelegramUser();


    if (user) {

        console.log(
            "Telegram user:",
            user
        );

    }


    console.log(
        "LM Learn initialized successfully."
    );

}


initializeApp();
