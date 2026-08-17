"use strict";

/* =========================================================
   LM LEARN — ADMIN.JS
   ========================================================= */


/* =========================================================
   STORAGE
   ========================================================= */

const STORAGE_KEY = "lm_learn_videos";


function getVideos() {

    try {

        const saved =
            localStorage.getItem(STORAGE_KEY);

        return saved
            ? JSON.parse(saved)
            : [];

    } catch (error) {

        console.error(
            "Could not load videos:",
            error
        );

        return [];

    }

}


function saveVideos(videos) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(videos)
    );

}


/* =========================================================
   ELEMENTS
   ========================================================= */

const addVideoModal =
    document.getElementById(
        "addVideoModal"
    );

const openAddVideo =
    document.getElementById(
        "openAddVideo"
    );

const quickAddVideo =
    document.getElementById(
        "quickAddVideo"
    );

const emptyAddVideo =
    document.getElementById(
        "emptyAddVideo"
    );

const closeAddVideo =
    document.getElementById(
        "closeAddVideo"
    );

const cancelVideo =
    document.getElementById(
        "cancelVideo"
    );

const modalOverlay =
    document.getElementById(
        "modalOverlay"
    );

const videoForm =
    document.getElementById(
        "videoForm"
    );

const videoList =
    document.getElementById(
        "videoList"
    );

const emptyVideos =
    document.getElementById(
        "emptyVideos"
    );

const thumbnailInput =
    document.getElementById(
        "videoThumbnail"
    );

const thumbnailPreview =
    document.getElementById(
        "thumbnailPreview"
    );

const adminToast =
    document.getElementById(
        "adminToast"
    );


/* =========================================================
   STATE
   ========================================================= */

let editingVideoId = null;


/* =========================================================
   OPEN MODAL
   ========================================================= */

function openModal() {

    addVideoModal.classList.add(
        "show"
    );

    addVideoModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE MODAL
   ========================================================= */

function closeModal() {

    addVideoModal.classList.remove(
        "show"
    );

    addVideoModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow =
        "";

    editingVideoId = null;

    resetForm();

}


/* =========================================================
   BUTTON EVENTS
   ========================================================= */

openAddVideo?.addEventListener(
    "click",
    () => {

        editingVideoId = null;

        resetForm();

        openModal();

    }
);


quickAddVideo?.addEventListener(
    "click",
    () => {

        editingVideoId = null;

        resetForm();

        openModal();

    }
);


emptyAddVideo?.addEventListener(
    "click",
    () => {

        editingVideoId = null;

        resetForm();

        openModal();

    }
);


closeAddVideo?.addEventListener(
    "click",
    closeModal
);


cancelVideo?.addEventListener(
    "click",
    closeModal
);


modalOverlay?.addEventListener(
    "click",
    closeModal
);


/* =========================================================
   ESCAPE KEY
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            if (
                addVideoModal.classList
                    .contains("show")
            ) {

                closeModal();

            }

        }

    }
);


/* =========================================================
   THUMBNAIL PREVIEW
   ========================================================= */

thumbnailInput?.addEventListener(
    "input",
    () => {

        const url =
            thumbnailInput.value.trim();


        if (!url) {

            thumbnailPreview.innerHTML =
                "🖼️";

            return;

        }


        const image =
            new Image();


        image.onload = () => {

            thumbnailPreview.innerHTML =
                "";

            image.alt =
                "Thumbnail Preview";

            thumbnailPreview.appendChild(
                image
            );

        };


        image.onerror = () => {

            thumbnailPreview.innerHTML =
                "⚠️";

        };


        image.src = url;

    }
);


/* =========================================================
   FORM SUBMIT
   ========================================================= */

videoForm?.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const formData =
            new FormData(
                videoForm
            );


        const title =
            String(
                formData.get("title") || ""
            ).trim();


        const description =
            String(
                formData.get("description") || ""
            ).trim();


        const category =
            String(
                formData.get("category") || ""
            ).trim();


        const course =
            String(
                formData.get("course") || ""
            ).trim();


        const videoUrl =
            String(
                formData.get("videoUrl") || ""
            ).trim();


        const thumbnail =
            String(
                formData.get("thumbnail") || ""
            ).trim();


        const lessonNumber =
            String(
                formData.get(
                    "lessonNumber"
                ) || ""
            ).trim();


        const duration =
            String(
                formData.get(
                    "duration"
                ) || ""
            ).trim();


        /* ===============================
           VALIDATION
        =============================== */

        if (!title) {

            showToast(
                "Please enter a video title.",
                "error"
            );

            return;

        }


        if (!category) {

            showToast(
                "Please select a category.",
                "error"
            );

            return;

        }


        if (!videoUrl) {

            showToast(
                "Please enter the video URL.",
                "error"
            );

            return;

        }


        if (
            !isValidUrl(videoUrl)
        ) {

            showToast(
                "Please enter a valid video URL.",
                "error"
            );

            return;

        }


        if (
            thumbnail &&
            !isValidUrl(thumbnail)
        ) {

            showToast(
                "Thumbnail URL is not valid.",
                "error"
            );

            return;

        }


        /* ===============================
           VIDEO OBJECT
        =============================== */

        const videos =
            getVideos();


        if (editingVideoId) {

            const index =
                videos.findIndex(
                    video =>
                        video.id ===
                        editingVideoId
                );


            if (index !== -1) {

                videos[index] = {

                    ...videos[index],

                    title,

                    description,

                    category,

                    course,

                    videoUrl,

                    thumbnail,

                    lessonNumber,

                    duration,

                    updatedAt:
                        Date.now()

                };

            }

        } else {

            const newVideo = {

                id:
                    generateId(),

                title,

                description,

                category,

                course,

                videoUrl,

                thumbnail,

                lessonNumber,

                duration,

                views: 0,

                createdAt:
                    Date.now(),

                updatedAt:
                    Date.now()

            };


            videos.unshift(
                newVideo
            );

        }


        saveVideos(videos);


        renderVideos();

        updateDashboard();


        closeModal();


        showToast(
            editingVideoId
                ? "Video updated successfully."
                : "Video published successfully.",
            "success"
        );

    }
);


/* =========================================================
   RESET FORM
   ========================================================= */

function resetForm() {

    videoForm?.reset();


    thumbnailPreview.innerHTML =
        "🖼️";


    editingVideoId = null;


    const publishButton =
        videoForm?.querySelector(
            ".publish-button"
        );


    if (publishButton) {

        publishButton.innerHTML =
            "<span>🚀</span> Publish Video";

    }


    const modalTitle =
        addVideoModal?.querySelector(
            ".modal-header h2"
        );


    if (modalTitle) {

        modalTitle.textContent =
            "Add New Video";

    }

}


/* =========================================================
   RENDER VIDEOS
   ========================================================= */

function renderVideos() {

    const videos =
        getVideos();


    if (
        videos.length === 0
    ) {

        videoList.innerHTML =
            `
            <div
                class="empty-state"
                id="emptyVideos"
            >

                <div class="empty-icon">
                    🎬
                </div>

                <h4>
                    No videos yet
                </h4>

                <p>
                    Add your first video to
                    start building your library.
                </p>

                <button
                    id="emptyAddVideo"
                    class="empty-button"
                >
                    + Add First Video
                </button>

            </div>
            `;


        document
            .getElementById(
                "emptyAddVideo"
            )
            ?.addEventListener(
                "click",
                () => {

                    resetForm();

                    openModal();

                }
            );


        return;

    }


    videoList.innerHTML =
        "";


    videos.forEach(
        video => {

            const item =
                createVideoElement(
                    video
                );


            videoList.appendChild(
                item
            );

        }
    );

}


/* =========================================================
   CREATE VIDEO ELEMENT
   ========================================================= */

function createVideoElement(
    video
) {

    const element =
        document.createElement(
            "div"
        );


    element.className =
        "video-item";


    const thumbnail =
        video.thumbnail
            ? `
                <img
                    src="${escapeHTML(
                        video.thumbnail
                    )}"
                    alt="${escapeHTML(
                        video.title
                    )}"
                    onerror="
                        this.style.display='none';
                        this.parentElement.innerHTML='🎬';
                    "
                >
              `
            : "🎬";


    element.innerHTML =
        `
        <div class="video-thumbnail">
            ${thumbnail}
        </div>


        <div class="video-info">

            <h4>
                ${escapeHTML(
                    video.title
                )}
            </h4>

            <p>
                ${escapeHTML(
                    formatCategory(
                        video.category
                    )
                )}
            </p>

            <div class="video-meta">

                <span>
                    ${escapeHTML(
                        video.duration ||
                        "--:--"
                    )}
                </span>

                <span>
                    •
                </span>

                <span>
                    ${formatDate(
                        video.createdAt
                    )}
                </span>

            </div>

        </div>


        <div class="video-actions">

            <button
                class="video-action edit"
                data-edit="${escapeHTML(
                    video.id
                )}"
                aria-label="Edit video"
            >
                ✏️
            </button>


            <button
                class="video-action delete"
                data-delete="${escapeHTML(
                    video.id
                )}"
                aria-label="Delete video"
            >
                🗑️
            </button>

        </div>
        `;


    element
        .querySelector(
            "[data-edit]"
        )
        ?.addEventListener(
            "click",
            () => {

                editVideo(
                    video.id
                );

            }
        );


    element
        .querySelector(
            "[data-delete]"
        )
        ?.addEventListener(
            "click",
            () => {

                deleteVideo(
                    video.id
                );

            }
        );


    return element;

}


/* =========================================================
   EDIT VIDEO
   ========================================================= */

function editVideo(
    videoId
) {

    const videos =
        getVideos();


    const video =
        videos.find(
            item =>
                item.id ===
                videoId
        );


    if (!video) {

        showToast(
            "Video not found.",
            "error"
        );

        return;

    }


    editingVideoId =
        videoId;


    document.getElementById(
        "videoThumbnail"
    ).value =
        video.thumbnail || "";


    document.getElementById(
        "videoTitle"
    ).value =
        video.title || "";


    document.getElementById(
        "videoDescription"
    ).value =
        video.description || "";


    document.getElementById(
        "videoCategory"
    ).value =
        video.category || "";


    document.getElementById(
        "videoCourse"
    ).value =
        video.course || "";


    document.getElementById(
        "videoUrl"
    ).value =
        video.videoUrl || "";


    document.getElementById(
        "videoNumber"
    ).value =
        video.lessonNumber || "";


    document.getElementById(
        "videoDuration"
    ).value =
        video.duration || "";


    updateThumbnailPreview(
        video.thumbnail
    );


    const modalTitle =
        addVideoModal.querySelector(
            ".modal-header h2"
        );


    if (modalTitle) {

        modalTitle.textContent =
            "Edit Video";

    }


    const publishButton =
        videoForm.querySelector(
            ".publish-button"
        );


    if (publishButton) {

        publishButton.innerHTML =
            "<span>💾</span> Save Changes";

    }


    openModal();

}


/* =========================================================
   DELETE VIDEO
   ========================================================= */

function deleteVideo(
    videoId
) {

    const videos =
        getVideos();


    const video =
        videos.find(
            item =>
                item.id ===
                videoId
        );


    if (!video) {
        return;
    }


    const confirmed =
        window.confirm(
            `Delete "${video.title}"?`
        );


    if (!confirmed) {
        return;
    }


    const updated =
        videos.filter(
            item =>
                item.id !==
                videoId
        );


    saveVideos(
        updated
    );


    renderVideos();

    updateDashboard();


    showToast(
        "Video deleted.",
        "success"
    );

}


/* =========================================================
   UPDATE DASHBOARD
   ========================================================= */

function updateDashboard() {

    const videos =
        getVideos();


    const totalVideos =
        document.getElementById(
            "totalVideos"
        );


    const totalCourses =
        document.getElementById(
            "totalCourses"
        );


    const totalViews =
        document.getElementById(
            "totalViews"
        );


    if (totalVideos) {

        totalVideos.textContent =
            videos.length;

    }


    if (totalCourses) {

        const courses =
            new Set(
                videos
                    .map(
                        video =>
                            video.course
                    )
                    .filter(Boolean)
            );


        totalCourses.textContent =
            courses.size;

    }


    if (totalViews) {

        const views =
            videos.reduce(
                (
                    total,
                    video
                ) =>
                    total +
                    Number(
                        video.views || 0
                    ),
                0
            );


        totalViews.textContent =
            formatNumber(
                views
            );

    }

}


/* =========================================================
   URL VALIDATION
   ========================================================= */

function isValidUrl(
    value
) {

    try {

        const url =
            new URL(value);


        return (
            url.protocol ===
                "https:" ||
            url.protocol ===
                "http:"
        );

    } catch {

        return false;

    }

}


/* =========================================================
   THUMBNAIL PREVIEW
   ========================================================= */

function updateThumbnailPreview(
    url
) {

    if (!url) {

        thumbnailPreview.innerHTML =
            "🖼️";

        return;

    }


    const image =
        new Image();


    image.onload = () => {

        thumbnailPreview.innerHTML =
            "";

        image.alt =
            "Thumbnail";

        thumbnailPreview.appendChild(
            image
        );

    };


    image.onerror = () => {

        thumbnailPreview.innerHTML =
            "⚠️";

    };


    image.src = url;

}


/* =========================================================
   TOAST
   ========================================================= */

let toastTimer = null;


function showToast(
    message,
    type = ""
) {

    if (!adminToast) {
        return;
    }


    clearTimeout(
        toastTimer
    );


    adminToast.textContent =
        message;


    adminToast.className =
        "admin-toast";


    if (type) {

        adminToast.classList.add(
            type
        );

    }


    requestAnimationFrame(
        () => {

            adminToast.classList.add(
                "show"
            );

        }
    );


    toastTimer =
        setTimeout(
            () => {

                adminToast.classList.remove(
                    "show"
                );

            },
            2500
        );

}


/* =========================================================
   HELPERS
   ========================================================= */

function generateId() {

    return (
        "video_" +
        Date.now() +
        "_" +
        Math.random()
            .toString(36)
            .substring(2, 9)
    );

}


function formatNumber(
    number
) {

    return Number(
        number || 0
    ).toLocaleString();

}


function formatDate(
    timestamp
) {

    if (!timestamp) {
        return "Just now";
    }


    return new Date(
        timestamp
    ).toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric"
        }
    );

}


function formatCategory(
    category
) {

    const categories = {

        language:
            "Languages",

        technology:
            "Technology",

        business:
            "Business",

        education:
            "Education",

        other:
            "Other"

    };


    return (
        categories[category] ||
        "Other"
    );

}


function escapeHTML(
    value
) {

    return String(
        value ?? ""
    )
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
   VIEW ALL VIDEOS
   ========================================================= */

document.getElementById(
    "viewAllVideos"
)?.addEventListener(
    "click",
    () => {

        document
            .querySelector(
                ".videos-section"
            )
            ?.scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* =========================================================
   QUICK COURSE
   ========================================================= */

document.getElementById(
    "quickAddCourse"
)?.addEventListener(
    "click",
    () => {

        showToast(
            "Course management will be connected next."
        );

    }
);


/* =========================================================
   QUICK ADS
   ========================================================= */

document.getElementById(
    "quickAds"
)?.addEventListener(
    "click",
    () => {

        showToast(
            "Advertisement management will be connected next."
        );

    }
);


/* =========================================================
   QUICK MANAGE
   ========================================================= */

document.getElementById(
    "quickManageVideos"
)?.addEventListener(
    "click",
    () => {

        document
            .querySelector(
                ".videos-section"
            )
            ?.scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* =========================================================
   ADMIN PROFILE
   ========================================================= */

document.getElementById(
    "adminProfile"
)?.addEventListener(
    "click",
    () => {

        showToast(
            "Admin profile settings will be added later."
        );

    }
);


/* =========================================================
   INITIAL LOAD
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderVideos();

        updateDashboard();

    }
);
