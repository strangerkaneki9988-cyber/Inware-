// =========================
// SUPABASE CONFIG
// =========================
import {
    renderAvatar,
    getAvatarUrl,
    getPresetAvatarUrl,
    getDefaultAvatar,
    fetchProfileCached,
    updateAvatarDisplay,
    initAvatarRemoteSync,
    syncCurrentUserAvatar,
    resolveAvatarsForUsers
} from "./avatar.js";
import { getIconSvg } from "./icons.js";

const SUPABASE_URL = "https://iwsaqcopxhqizduvutdh.supabase.co";
const SUPABASE_KEY = "sb_publishable_LUfYdLWIP1Gc83usTvUsFQ_VTjFmF_c";


const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

initAvatarRemoteSync(supabaseClient);

const homeCommentsModal =
    document.getElementById(
        "homeCommentsModal"
    );

const homeCommentsList =
    document.getElementById(
        "homeCommentsList"
    );

const closeHomeComments =
    document.getElementById(
        "closeHomeComments"
    );

let activeHomeCommentsArticle =
    null;

const yourStory =
    document.getElementById(
        "yourStory"
    );

const storyRow =
    document.getElementById(
        "storyRow"
    );

const storyUploadModal =
    document.getElementById(
        "storyUploadModal"
    );

const storyPictureBtn =
    document.getElementById(
        "storyPictureBtn"
    );

const storyVideoBtn =
    document.getElementById(
        "storyVideoBtn"
    );

const cancelStoryUpload =
    document.getElementById(
        "cancelStoryUpload"
    );

const storyFileInput =
    document.getElementById(
        "storyFileInput"
    );

const storyUploadStatus =
    document.getElementById(
        "storyUploadStatus"
    );

const storyMentionInput =
    document.getElementById(
        "storyMentionInput"
    );

const storyMentionSuggestions =
    document.getElementById(
        "storyMentionSuggestions"
    );

const yourStoryAvatar =
    yourStory
        ? yourStory.querySelector(
            ".your-story-avatar"
        )
        : null;

const storyViewerModal =
    document.getElementById(
        "storyViewerModal"
    );

const closeStoryViewerButton =
    document.getElementById(
        "closeStoryViewer"
    );

const previousStoryButton =
    document.getElementById(
        "previousStory"
    );

const nextStoryButton =
    document.getElementById(
        "nextStory"
    );

const storyViewerMedia =
    document.getElementById(
        "storyViewerMedia"
    );

const storyViewerProgress =
    document.getElementById(
        "storyViewerProgress"
    );

const addStoryFromViewer =
    document.getElementById(
        "addStoryFromViewer"
    );

const storyViewsButton =
    document.getElementById(
        "storyViewsButton"
    );

const storyLikeButton =
    document.getElementById(
        "storyLikeButton"
    );

const storyViewersModal =
    document.getElementById(
        "storyViewersModal"
    );

const closeStoryViewersButton =
    document.getElementById(
        "closeStoryViewers"
    );

const storyViewersList =
    document.getElementById(
        "storyViewersList"
    );

let activeStories = [];
let activeStoryIndex = 0;
let canAddCurrentStory = false;

function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = value == null ? "" : String(value);
    return div.innerHTML;
}

let homeToastTimer = null;
function showHomeToast(message, type = "info") {
    let toast = document.getElementById("iwHomeToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "iwHomeToast";
        toast.className = "iw-toast-banner";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
    }

    toast.textContent = String(message || "");
    toast.classList.remove("is-error", "is-success", "is-visible");
    if (type === "error") {
        toast.classList.add("is-error");
    } else if (type === "success") {
        toast.classList.add("is-success");
    }

    requestAnimationFrame(() => {
        toast.classList.add("is-visible");
    });

    if (homeToastTimer) {
        clearTimeout(homeToastTimer);
    }

    homeToastTimer = setTimeout(() => {
        toast.classList.remove("is-visible");
    }, 3200);
}

function getSavedPostsStorageKey(userId) {
    return "inware_saved_posts_" + String(userId || "guest");
}

function getSavedPosts(userId) {
    if (!userId) return [];
    try {
        const raw = localStorage.getItem(getSavedPostsStorageKey(userId));
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function isPostSaved(userId, postId) {
    if (!userId || !postId) return false;
    return getSavedPosts(userId).some(
        (item) => String(item.id) === String(postId)
    );
}

function toggleSavedPost(userId, postSnapshot) {
    if (!userId || !postSnapshot?.id) {
        return false;
    }
    const existing = getSavedPosts(userId);
    const alreadySaved = existing.some(
        (item) => String(item.id) === String(postSnapshot.id)
    );
    const nextList = alreadySaved
        ? existing.filter((item) => String(item.id) !== String(postSnapshot.id))
        : [
            {
                id: postSnapshot.id,
                user_id: postSnapshot.user_id || "",
                username: postSnapshot.username || "inware_user",
                image_url: postSnapshot.image_url || "",
                media_type: postSnapshot.media_type || "image",
                caption: postSnapshot.caption || "",
                saved_at: new Date().toISOString()
            },
            ...existing
        ];
    try {
        localStorage.setItem(
            getSavedPostsStorageKey(userId),
            JSON.stringify(nextList)
        );
    } catch {
        // Ignore storage quota issues gracefully
    }
    return !alreadySaved;
}

document.addEventListener("click", function (event) {
    if (event.target.closest(".more-btn") || event.target.closest(".post-more-menu")) {
        return;
    }
    document.querySelectorAll(".post-more-menu:not([hidden])").forEach((menu) => {
        menu.hidden = true;
    });
});


// =========================
// CHECK LOGIN
// =========================

async function checkLogin() {

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    if (!session) {

        window.location.href =
            "index.html";

        return null;
    }

    getAuthorProfile(session.user.id).then(userProfile => {
        if (userProfile) {
            const profileNav = document.getElementById("profileNav");
            if (profileNav) {
                const span = profileNav.querySelector("span");
                if (span) {
                    renderAvatar(span, userProfile, { size: "xs", bordered: true, userId: session.user.id });
                }
            }
        }
    });

    return session;
}


// =========================
// NAVIGATION
// =========================

// SEARCH TOP
const searchBtn =
    document.getElementById(
        "searchBtn"
    );

if (searchBtn) {

    searchBtn.onclick =
        function () {

            window.location.href =
                "search.html";
        };
}


// SEARCH BOTTOM
const searchNav =
    document.getElementById(
        "searchNav"
    );

if (searchNav) {

    searchNav.onclick =
        function () {

            window.location.href =
                "search.html";
        };
}


// PROFILE
const profileNav =
    document.getElementById(
        "profileNav"
    );

if (profileNav) {

    profileNav.onclick =
        async function () {

            const session =
                await checkLogin();

            if (session) {

                window.location.href =
                    "profile.html?id=" +
                    session.user.id;
            }
        };
}


// CHAT / MESSAGES
const chatHeaderBtn = document.getElementById("chatHeaderBtn");
if (chatHeaderBtn) {
    chatHeaderBtn.onclick = function () {
        window.location.href = "chat.html";
    };
}

// ACTIVITY / NOTIFICATIONS
const activityNav = document.getElementById("activityNav");
if (activityNav) {
    activityNav.onclick = function () {
        window.location.href = "notifications.html";
    };
}

// Backward compatibility if any code references chatNav
const chatNav = document.getElementById("chatNav");
if (chatNav) {
    chatNav.onclick = function () {
        window.location.href = "notifications.html";
    };
}


// NOTIFICATION TOP BUTTON
const notificationBtn =
    document.getElementById(
        "notificationBtn"
    );

if (notificationBtn) {

    notificationBtn.onclick =
        function () {

            window.location.href =
                "notifications.html";
        };
}


// =========================
// CREATE POST
// =========================

const createPost =
    document.getElementById(
        "createPost"
    );

const postImageInput =
    document.getElementById(
        "postImageInput"
    );

const postOptions =
    document.getElementById(
        "postOptions"
    );

const uploadPictureBtn =
    document.getElementById(
        "uploadPictureBtn"
    );

const uploadVideoBtn =
    document.getElementById(
        "uploadVideoBtn"
    );

if (
    createPost &&
    postImageInput
) {

    createPost.onclick =
    function () {

        if (!postOptions) {
            return;
        }

        postOptions.style.display =
            postOptions.style.display ===
            "flex"
                ? "none"
                : "flex";
    };

if (uploadPictureBtn) {

    uploadPictureBtn.onclick =
        function () {

            postImageInput.accept =
                "image/jpeg,image/png,image/webp,image/gif";

            postImageInput.click();

            if (postOptions) {
                postOptions.style.display =
                    "none";
            }
        };
}

if (uploadVideoBtn) {

    uploadVideoBtn.onclick =
        function () {

            postImageInput.accept =
                "video/mp4,video/webm,video/quicktime";

            postImageInput.click();

            if (postOptions) {
                postOptions.style.display =
                    "none";
            }
        };
}

    postImageInput.onchange =
        async function () {

            const file =
                postImageInput.files[0];

            if (!file) {
                return;
            }


            // =========================
            // CHECK FILE TYPE
            // =========================

            const isImage =
                file.type.startsWith(
                    "image/"
                );

            const isVideo =
                file.type.startsWith(
                    "video/"
                );


            if (
                !isImage &&
                !isVideo
            ) {

                showHomeToast(
                    "Please select an image or video.",
                    "error"
                );

                postImageInput.value =
                    "";

                return;
            }


            // =========================
            // FILE SIZE
            // =========================

            const maxFileSize =
                50 * 1024 * 1024;


            if (
                file.size >
                maxFileSize
            ) {

                showHomeToast(
                    "File size must be 50 MB or less.",
                    "error"
                );

                postImageInput.value =
                    "";

                return;
            }


            // =========================
            // VIDEO DURATION
            // MAX 3 MINUTES
            // =========================

            if (isVideo) {

                const video =
                    document.createElement(
                        "video"
                    );

                const videoUrl =
                    URL.createObjectURL(
                        file
                    );


                video.preload =
                    "metadata";


                video.onloadedmetadata =
                    function () {

                        URL.revokeObjectURL(
                            videoUrl
                        );


                        if (
                            video.duration >
                            180
                        ) {

                            showHomeToast(
                                "Video must be 3 minutes or less.",
                                "error"
                            );

                            postImageInput.value =
                                "";

                            return;
                        }


                        uploadPostFile(
                            file,
                            "video"
                        );
                    };


                video.onerror =
                    function () {

                        URL.revokeObjectURL(
                            videoUrl
                        );

                        showHomeToast(
                            "Unable to read this video.",
                            "error"
                        );

                        postImageInput.value =
                            "";
                    };


                video.src =
                    videoUrl;


                return;
            }


            // =========================
            // IMAGE UPLOAD
            // =========================

            uploadPostFile(
                file,
                "image"
            );
        };
}


// =========================
// UPLOAD POST FILE
// =========================

async function uploadPostFile(
    file,
    mediaType
) {

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();


    if (!session) {

        showHomeToast(
            "Please login first.",
            "error"
        );

        return;
    }


    // =========================
    // FILE EXTENSION
    // =========================

    const fileExtension =
        file.name
            .split(".")
            .pop()
            .toLowerCase();


    // =========================
    // UNIQUE FILE NAME
    // =========================

    const fileName =
        Date.now() +
        "-" +
        Math.random()
            .toString(36)
            .substring(2) +
        "." +
        fileExtension;


    // =========================
    // USER FOLDER
    // =========================

    const filePath =
        session.user.id +
        "/" +
        fileName;


    // =========================
    // UPLOAD FILE
    // =========================

    const {
        error: uploadError
    } = await supabaseClient
        .storage
        .from("post")
        .upload(
            filePath,
            file
        );


    if (uploadError) {

        console.error(
            "Upload error:",
            uploadError
        );


        showHomeToast(
            "Upload failed: " +
            uploadError.message,
            "error"
        );


        return;
    }


    // =========================
    // PUBLIC URL
    // =========================

    const {
        data: publicUrlData
    } = supabaseClient
        .storage
        .from("post")
        .getPublicUrl(
            filePath
        );


    const mediaUrl =
        publicUrlData.publicUrl;


    // =========================
    // VIDEO DURATION
    // =========================

    let videoDuration =
        null;


    if (
        mediaType ===
        "video"
    ) {

        const video =
            document.createElement(
                "video"
            );

        video.preload =
            "metadata";

        const videoUrl =
            URL.createObjectURL(
                file
            );


        await new Promise(
            function (resolve) {

                video.onloadedmetadata =
                    function () {

                        videoDuration =
                            Math.round(
                                video.duration
                            );

                        URL.revokeObjectURL(
                            videoUrl
                        );

                        resolve();
                    };


                video.onerror =
                    function () {

                        URL.revokeObjectURL(
                            videoUrl
                        );

                        resolve();
                    };


                video.src =
                    videoUrl;
            }
        );
    }


    // =========================
    // SAVE POST
    // =========================

    const {
        error: postError
    } = await supabaseClient
        .from("posts")
        .insert({

            user_id:
                session.user.id,

            caption:
                "Welcome to inware 🚀",

            image_url:
                mediaUrl,

            media_type:
                mediaType,

            video_duration:
                videoDuration
        });


    if (postError) {

        console.error(
            "Post error:",
            postError
        );


        showHomeToast(
            "Post failed: " +
            postError.message,
            "error"
        );


        return;
    }


    // =========================
    // SUCCESS
    // =========================

    if (
        mediaType ===
        "video"
    ) {

        showHomeToast(
            "Video uploaded successfully!",
            "success"
        );

    } else {

        showHomeToast(
            "Post uploaded successfully!",
            "success"
        );
    }


    postImageInput.value =
        "";


    loadPosts();
}

function setStoryUploadStatus(message) {

    if (storyUploadStatus) {
        storyUploadStatus.textContent =
            message;
    }
}

function closeStoryUpload() {

    if (storyUploadModal) {
        storyUploadModal.style.display =
            "none";
    }

    if (storyFileInput) {
        storyFileInput.value =
            "";
    }

    if (storyMentionInput) {
        storyMentionInput.value =
            "";
    }

    if (storyMentionSuggestions) {
        storyMentionSuggestions.innerHTML =
            "";

        storyMentionSuggestions.hidden =
            true;
    }

    setStoryUploadStatus("");
}

function openStoryUploadChooser() {

    if (storyUploadModal) {
        storyUploadModal.style.display =
            "flex";
    }
}

function hideStoryMentionSuggestions() {

    if (storyMentionSuggestions) {
        storyMentionSuggestions.innerHTML =
            "";

        storyMentionSuggestions.hidden =
            true;
    }
}

async function loadStoryMentionSuggestions(query) {

    if (
        !storyMentionSuggestions ||
        !storyMentionInput
    ) {
        return;
    }

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    const profileQuery =
        supabaseClient
            .from("profiles")
            .select(
                "id, username, name"
            )
            .limit(8);

    const safeQuery = String(query || "")
        .replace(/[\\%(),.*"']/g, "")
        .trim();

    const {
        data: profiles,
        error
    } = safeQuery
        ? await profileQuery.or(
            "username.ilike.%" +
            safeQuery +
            "%,name.ilike.%" +
            safeQuery +
            "%"
        )
        : await profileQuery;

    if (error) {
        hideStoryMentionSuggestions();
        return;
    }

    const filteredProfiles =
        (profiles || []).filter(
            function (profile) {
                return !session ||
                    profile.id !== session.user.id;
            }
        );

    if (filteredProfiles.length === 0) {
        hideStoryMentionSuggestions();
        return;
    }

    storyMentionSuggestions.innerHTML =
        "";

    filteredProfiles.forEach(
        function (profile) {

            const suggestion =
                document.createElement("button");

            suggestion.type =
                "button";

            suggestion.className =
                "story-mention-suggestion";

            const username =
                document.createElement("strong");

            username.textContent =
                "@" + profile.username;

            const name =
                document.createElement("small");

            name.textContent =
                profile.name || "";

            suggestion.appendChild(
                username
            );

            suggestion.appendChild(
                name
            );

            let suggestionSelected =
                false;

            const selectSuggestion =
                function (event) {

                    if (suggestionSelected) {
                        return;
                    }

                    suggestionSelected =
                        true;

                    if (event) {
                        event.preventDefault();
                    }

                    const value =
                        storyMentionInput.value;

                    const cursorPosition =
                        storyMentionInput.selectionStart ||
                        value.length;

                    const beforeCursor =
                        value.slice(
                            0,
                            cursorPosition
                        );

                    const mentionStart =
                        beforeCursor.lastIndexOf("@");

                    const afterCursor =
                        value.slice(
                            cursorPosition
                        );

                    storyMentionInput.value =
                        value.slice(
                            0,
                            mentionStart
                        ) +
                        "@" +
                        profile.username +
                        " " +
                        afterCursor;

                    const nextCursor =
                        mentionStart +
                        profile.username.length +
                        2;

                    storyMentionInput.focus();
                    storyMentionInput.setSelectionRange(
                        nextCursor,
                        nextCursor
                    );

                    hideStoryMentionSuggestions();
                };

            suggestion.addEventListener(
                "pointerdown",
                selectSuggestion
            );

            suggestion.addEventListener(
                "click",
                selectSuggestion
            );

            storyMentionSuggestions.appendChild(
                suggestion
            );
        }
    );

    storyMentionSuggestions.hidden =
        false;
}

function closeStoryViewer() {

    const storyViewDebug =
        document.getElementById(
            "storyViewDebug"
        );

    if (storyViewDebug) {
        storyViewDebug.remove();
    }

    if (storyViewerMedia) {
        const video =
            storyViewerMedia.querySelector(
                "video"
            );

        if (video) {
            video.pause();
            video.removeAttribute("src");
            video.load();
        }

        storyViewerMedia.innerHTML =
            "";
    }

    if (storyViewerModal) {
        storyViewerModal.style.display =
            "none";
    }

    closeStoryViewers();

    if (storyViewsButton) {
        storyViewsButton.hidden =
            true;
    }

    if (addStoryFromViewer) {
        addStoryFromViewer.hidden =
            true;
    }

    canAddCurrentStory =
        false;

    activeStories = [];
    activeStoryIndex = 0;
}

async function recordStoryView(story) {

    console.log("STORY VIEW ID:", story?.id);
    console.log("STORY OWNER:", story?.user_id);
    console.log("STORY MEDIA TYPE:", story?.media_type);

    if (!story || !story.id) {
        return;
    }

    try {

        const isUuid =
            function (value) {
                return typeof value ===
                    "string" &&
                    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
                        .test(value);
            };

        const {
            data: { session }
        } = await supabaseClient
            .auth
            .getSession();

        console.log(
            "VIEWER ID:",
            session?.user?.id
        );

        if (
            !session ||
            !session.user ||
            !session.user.id
        ) {
            return;
        }

        if (
            isUuid(story.user_id) &&
            isUuid(session.user.id) &&
            story.user_id === session.user.id
        ) {
            return;
        }

        const {
            data,
            error
        } = await supabaseClient
            .from("story_views")
            .upsert(
                {
                    story_id:
                        story.id,

                    viewer_id:
                        session.user.id,

                    viewed_at:
                        new Date().toISOString()
                },
                {
                    onConflict:
                        "story_id,viewer_id",

                    ignoreDuplicates:
                        true
                }
            );

        if (error) {
            console.error(
                "STORY VIEW INSERT ERROR:",
                error
            );
        }

    } catch (error) {
        console.error(
            "STORY VIEW CATCH ERROR:",
            error
        );
    }
}

async function updateStoryViewsButton(story) {

    if (!storyViewsButton) {
        return;
    }

    storyViewsButton.hidden =
        true;

    storyViewsButton.removeAttribute(
        "data-story-id"
    );

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    if (
        !session ||
        !session.user ||
        session.user.id !== story.user_id
    ) {
        return;
    }

    if (
        activeStories[activeStoryIndex]?.id !==
        story.id
    ) {
        return;
    }

    storyViewsButton.hidden =
        false;

    storyViewsButton.innerHTML =
        getIconSvg("eye", { size: 18 });

    storyViewsButton.setAttribute(
        "data-story-id",
        story.id
    );
}

async function updateStoryLikeButton(story) {

    if (!storyLikeButton) {
        return;
    }

    storyLikeButton.hidden = true;
    storyLikeButton.removeAttribute("data-story-id");

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    if (!session || !session.user) {
        return;
    }

    if (session.user.id === story.user_id) {
        return;
    }

    if (
        activeStories[activeStoryIndex]?.id !==
        story.id
    ) {
        return;
    }

    const {
        data: myLike,
        error
    } = await supabaseClient
        .from("story_likes")
        .select("id")
        .eq("story_id", story.id)
        .eq("user_id", session.user.id)
        .maybeSingle();

    if (error) {
        console.error(
            "Story like load error:",
            error
        );
        return;
    }

    if (myLike) {
        storyLikeButton.innerHTML = getIconSvg("heart", { size: 20, filled: true });
        storyLikeButton.classList.add("liked");
    } else {
        storyLikeButton.innerHTML = getIconSvg("heart", { size: 20, filled: false });
        storyLikeButton.classList.remove("liked");
    }

    storyLikeButton.hidden = false;

    storyLikeButton.setAttribute(
        "data-story-id",
        story.id
    );
}

async function loadStoryViewers(storyId) {

    if (!storyViewersList) {
        return;
    }

    storyViewersList.textContent =
        "Loading viewers...";

    const {
        data: views,
        error: viewsError
    } = await supabaseClient
        .from("story_views")
        .select(
            "viewer_id, viewed_at"
        )
        .eq(
            "story_id",
            storyId
        )
        .order(
            "viewed_at",
            {
                ascending: false
            }
        );

    if (viewsError) {
        console.error(
            "Story viewers load error:",
            viewsError
        );

        storyViewersList.textContent =
            "Unable to load views.";

        return;
    }

    const viewerIds = [
        ...new Set(
            (views || [])
                .map(
                    function (view) {
                        return view.viewer_id;
                    }
                )
                .filter(Boolean)
        )
    ];

    if (viewerIds.length === 0) {
        storyViewersList.textContent =
            "No views yet";

        return;
    }

    const {
        data: profiles,
        error: profilesError
    } = await supabaseClient
        .from("profiles")
        .select(
            "id, username, name, avatar_idx"
        )
        .in(
            "id",
            viewerIds
        );

    if (profilesError) {
        console.error(
            "Story viewer profiles error:",
            profilesError
        );

        storyViewersList.textContent =
            "Unable to load viewers.";

        return;
    }

    const profileMap = {};

    (profiles || []).forEach(
        function (profile) {
            profileMap[profile.id] =
                profile;
        }
    );

    resolveAvatarsForUsers(supabaseClient, viewerIds).catch(() => {});

    storyViewersList.innerHTML =
        "";

    viewerIds.forEach(
        function (viewerId) {

            const profile =
                profileMap[viewerId] || {};

            const viewerItem =
                document.createElement("div");

            viewerItem.className =
                "story-viewer-item";

            const avatar =
                document.createElement("div");

            avatar.className =
                "story-viewer-avatar";

            renderAvatar(avatar, profile, { size: "sm", userId: viewerId });

            const details =
                document.createElement("div");

            details.className =
                "story-viewer-details";

            const username =
                document.createElement("strong");

            username.textContent =
                "@" +
                (profile.username || "user");

            const name =
                document.createElement("span");

            name.textContent =
                profile.name || "";

            details.appendChild(
                username
            );

            details.appendChild(
                name
            );

            viewerItem.appendChild(
                avatar
            );

            viewerItem.appendChild(
                details
            );

            storyViewersList.appendChild(
                viewerItem
            );
        }
    );
}

async function openStoryViewers(storyId) {

    if (
        !storyViewersModal ||
        !storyId
    ) {
        return;
    }

    storyViewersModal.style.display =
        "flex";

    await loadStoryViewers(
        storyId
    );
}

function closeStoryViewers() {

    if (storyViewersModal) {
        storyViewersModal.style.display =
            "none";
    }

    if (storyViewersList) {
        storyViewersList.innerHTML =
            "";
    }
}

async function saveStoryMentions(
    storyId,
    mentionedByUserId,
    mentionText
) {

    const mentionedUsernames = [
        ...new Set(
            (mentionText.match(
                /@([a-zA-Z0-9_.]+)/g
            ) || [])
                .map(
                    function (mention) {
                        return mention
                            .slice(1)
                            .toLowerCase();
                    }
                )
        )
    ];

    if (mentionedUsernames.length === 0) {
        return;
    }

    const mentionedUsers = [];

    for (const username of mentionedUsernames) {

        const {
            data: profile,
            error
        } = await supabaseClient
            .from("profiles")
            .select("id, username")
            .ilike(
                "username",
                username
            )
            .maybeSingle();

        if (
            !error &&
            profile &&
            profile.id !== mentionedByUserId &&
            String(profile.username).toLowerCase() ===
                username
        ) {
            mentionedUsers.push(
                profile
            );
        }
    }

    if (mentionedUsers.length === 0) {
        return;
    }

    const mentionRows =
        mentionedUsers.map(
            function (profile) {
                return {
                    story_id:
                        storyId,

                    mentioned_user_id:
                        profile.id,

                    mentioned_by_user_id:
                        mentionedByUserId
                };
            }
        );

    const {
        error: mentionError
    } = await supabaseClient
        .from("story_mentions")
        .upsert(
            mentionRows,
            {
                onConflict:
                    "story_id,mentioned_user_id",

                ignoreDuplicates:
                    true
            }
        );

    if (mentionError) {
        console.error(
            "Story mentions save error:",
            mentionError
        );

        return;
    }

    const actorUsername =
        await getUsername(
            mentionedByUserId
        );

    const notificationRows =
        mentionedUsers.map(
            function (profile) {
                return {
                    user_id:
                        profile.id,

                    actor_id:
                        mentionedByUserId,

                    type:
                        "story_mention",

                    story_id:
                        storyId,

                    is_read:
                        false,

                    message:
                        "@" +
                        actorUsername +
                        " mentioned you in their story"
                };
            }
        );

    // ==========================================
    // BUG FIX (ISSUE 3): Deduplicate correctly using story_id
    // ==========================================
    const {
        data: existingNotifications,
        error: existingNotificationsError
    } = await supabaseClient
        .from("notifications")
        .select("user_id")
        .eq(
            "type",
            "story_mention"
        )
        .eq(
            "story_id",
            storyId
        )
        .in(
            "user_id",
            mentionedUsers.map(
                function (profile) {
                    return profile.id;
                }
            )
        );

    const existingNotificationUsers =
        existingNotificationsError
            ? new Set()
            : new Set(
                (existingNotifications || [])
                    .map(
                        function (item) {
                            return item.user_id;
                        }
                    )
            );

    const notificationRowsToInsert =
        notificationRows.filter(
            function (row) {
                return !existingNotificationUsers.has(
                    row.user_id
                );
            }
        );

    if (notificationRowsToInsert.length > 0) {
        const {
            data: notificationData,
            error: notificationError
        } = await supabaseClient
            .from("notifications")
            .insert(
                notificationRowsToInsert
            );

        if (notificationError) {
            console.error(
                "Story mention notification error:",
                notificationError
            );
        }
    }
}

function renderStory() {

    const story =
        activeStories[activeStoryIndex];

    if (
        !story ||
        !storyViewerMedia ||
        !storyViewerProgress
    ) {
        return;
    }

    recordStoryView(story);
    updateStoryViewsButton(story);
    updateStoryLikeButton(story);

    const currentVideo =
        storyViewerMedia.querySelector(
            "video"
        );

    if (currentVideo) {
        currentVideo.pause();
    }

    storyViewerMedia.innerHTML =
        "";

    if (story.media_type === "video") {
        const video =
            document.createElement("video");

        video.src =
            story.media_url;

        video.controls =
            true;

        video.playsInline =
            true;

        video.preload =
            "metadata";

        storyViewerMedia.appendChild(
            video
        );

    } else {

        const image =
            document.createElement("img");

        image.src =
            story.media_url;

        image.alt =
            "Your story";

        storyViewerMedia.appendChild(
            image
        );
    }

    storyViewerProgress.textContent =
        (activeStoryIndex + 1) +
        " / " +
        activeStories.length;

    if (addStoryFromViewer) {
        addStoryFromViewer.hidden =
            !canAddCurrentStory;
    }

    if (previousStoryButton) {
        previousStoryButton.disabled =
            activeStoryIndex === 0;
    }
}

function openStoryViewer(
    stories,
    options = {}
) {

    activeStories =
        stories;

    canAddCurrentStory =
        options.allowStoryAdd === true;

    activeStoryIndex =
        0;

    if (storyViewerModal) {
        storyViewerModal.style.display =
            "flex";
    }

    renderStory();
}

async function loadYourStoriesForViewer() {

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    if (!session) {
        return [];
    }

    const {
        data: stories,
        error
    } = await supabaseClient
        .from("stories")
        .select(
            "id, user_id, media_url, media_type, created_at, expires_at"
        )
        .eq(
            "user_id",
            session.user.id
        )
        .gt(
            "expires_at",
            new Date().toISOString()
        )
        .order(
            "created_at",
            {
                ascending: true
            }
        );

    if (error) {
        console.error(
            "Story loading error:",
            error
        );

        return [];
    }

    return stories || [];
}

async function loadMentionedStoryFromLink() {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const storyId =
        params.get("story_id");

    const isMention =
        params.get("mention") === "1";

    const isLike =
        params.get("like") === "1";

    if (
        !storyId ||
        (!isMention && !isLike)
    ) {
        return;
    }

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    if (!session) {
        return;
    }

    if (isMention) {
        const {
            data: mention,
            error: mentionError
        } = await supabaseClient
            .from("story_mentions")
            .select("id")
            .eq(
                "story_id",
                storyId
            )
            .eq(
                "mentioned_user_id",
                session.user.id
            )
            .maybeSingle();

        if (
            mentionError ||
            !mention
        ) {
            return;
        }
    }

    const {
        data: story,
        error: storyError
    } = await supabaseClient
        .from("stories")
        .select(
            "id, user_id, media_url, media_type, created_at, expires_at"
        )
        .eq(
            "id",
            storyId
        )
        .gt(
            "expires_at",
            new Date().toISOString()
        )
        .maybeSingle();

    if (
        storyError ||
        !story
    ) {
        return;
    }

    openStoryViewer(
        [story],
        {
            allowStoryAdd:
                isMention
        }
    );
}

async function addMentionedStoryToMine(story) {

    if (
        !story ||
        !story.id
    ) {
        return;
    }

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    if (!session) {
        return;
    }

    const {
        error: storyError
    } = await supabaseClient
        .from("stories")
        .insert({
            user_id:
                session.user.id,

            media_url:
                story.media_url,

            media_type:
                story.media_type,

            expires_at:
                new Date(
                    Date.now() +
                    24 * 60 * 60 * 1000
                ).toISOString()
        });

    if (storyError) {
        showHomeToast(
            "Unable to add this Story.",
            "error"
        );

        console.error(
            "Add mentioned Story error:",
            storyError
        );

        return;
    }

    await loadYourStoryState();
    await loadFollowedStories();
    closeStoryViewer();
}

let homeActiveThoughtAudio = null;
function createHomeStoryThoughtBubble(note, username) {
    const bubble = document.createElement("div");
    bubble.className = "story-thought-bubble";
    const isSong = Boolean(note.music);

    if (isSong) {
        bubble.classList.add("is-song");
        const icon = document.createElement("span");
        icon.className = "story-thought-music-icon";
        icon.textContent = "♪";
        bubble.appendChild(icon);

        const miniEq = document.createElement("div");
        miniEq.className = "mini-eq";
        miniEq.innerHTML = '<span class="eq-bar"></span><span class="eq-bar"></span><span class="eq-bar"></span>';
        bubble.appendChild(miniEq);

        const textSpan = document.createElement("span");
        textSpan.className = "story-thought-text";
        let title = "";
        let previewUrl = null;
        if (typeof note.music === "string") {
            try {
                const parsed = JSON.parse(note.music);
                title = parsed.title || parsed.trackName || "";
                previewUrl = parsed.previewUrl || parsed.preview_url || null;
            } catch {
                title = note.music;
            }
        } else if (typeof note.music === "object" && note.music) {
            title = note.music.title || note.music.trackName || "";
            previewUrl = note.music.previewUrl || note.music.preview_url || null;
        }
        textSpan.textContent = note.text || title || "Music";
        bubble.appendChild(textSpan);

        if (previewUrl) {
            bubble.setAttribute("role", "button");
            bubble.title = "Tap to listen to preview";
            bubble.addEventListener("click", e => {
                e.stopPropagation();
                if (homeActiveThoughtAudio && homeActiveThoughtAudio.src === previewUrl) {
                    homeActiveThoughtAudio.pause();
                    homeActiveThoughtAudio = null;
                    document.querySelectorAll(".story-thought-bubble.is-playing").forEach(b => b.classList.remove("is-playing"));
                    return;
                }
                if (homeActiveThoughtAudio) {
                    homeActiveThoughtAudio.pause();
                    document.querySelectorAll(".story-thought-bubble.is-playing").forEach(b => b.classList.remove("is-playing"));
                }
                homeActiveThoughtAudio = new Audio(previewUrl);
                bubble.classList.add("is-playing");
                homeActiveThoughtAudio.play().catch(err => console.warn("Audio blocked", err));
                homeActiveThoughtAudio.onended = () => {
                    bubble.classList.remove("is-playing");
                    homeActiveThoughtAudio = null;
                };
            });
        }
    } else {
        const textSpan = document.createElement("span");
        textSpan.className = "story-thought-text";
        textSpan.textContent = note.text || "";
        bubble.appendChild(textSpan);
    }

    if (note.mood) {
        const mood = document.createElement("span");
        mood.className = "story-thought-mood";
        mood.textContent = note.mood;
        bubble.appendChild(mood);
    }

    return bubble;
}

async function loadFollowedStories() {

    if (!storyRow) {
        return;
    }

    storyRow
        .querySelectorAll(
            ".story:not(#yourStory)"
        )
        .forEach(
            function (item) {
                item.remove();
            }
        );

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    if (!session) {
        return;
    }

    const {
        data: follows,
        error: followsError
    } = await supabaseClient
        .from("follows")
        .select("following_id")
        .eq(
            "follower_id",
            session.user.id
        );

    if (followsError) {
        console.error(
            "Followed stories error:",
            followsError
        );

        return;
    }

    const userIds = [
        session.user.id,
        ...(follows || []).map(
            function (follow) {
                return follow.following_id;
            }
        )
    ];

    const uniqueUserIds = [
        ...new Set(
            userIds.filter(Boolean)
        )
    ];

    const {
        data: stories,
        error: storiesError
    } = await supabaseClient
        .from("stories")
        .select(
            "id, user_id, media_url, media_type, created_at, expires_at"
        )
        .in(
            "user_id",
            uniqueUserIds
        )
        .gt(
            "expires_at",
            new Date().toISOString()
        )
        .order(
            "created_at",
            {
                ascending: true
            }
        );

    if (storiesError) {
        console.error(
            "Followed stories load error:",
            storiesError
        );

        return;
    }

    const followedStories =
        (stories || []).filter(
            function (story) {
                return story.user_id !==
                    session.user.id;
            }
        );

    // Fetch active notes
    let notes = [];
    try {
        const { data: notesData } = await supabaseClient
            .from("notes")
            .select("id, user_id, text, mood, music, created_at, expires_at")
            .in("user_id", uniqueUserIds)
            .gt("expires_at", new Date().toISOString())
            .order("created_at", { ascending: false });
        notes = notesData || [];
    } catch (e) {
        console.warn("Home notes load error:", e);
    }

    const latestNotesByOwner = new Map();
    (notes || []).forEach(note => {
        if (note?.user_id && !latestNotesByOwner.has(note.user_id)) {
            latestNotesByOwner.set(note.user_id, note);
        }
    });

    // Update yourStory note if present
    if (yourStory) {
        const oldBubble = yourStory.querySelector(".story-thought-bubble");
        if (oldBubble) oldBubble.remove();
        const myNote = latestNotesByOwner.get(session.user.id);
        if (myNote) {
            const myBubble = createHomeStoryThoughtBubble(myNote, "You");
            yourStory.insertBefore(myBubble, yourStory.firstChild);
        }
    }

    const ownerIds = [
        ...new Set([
            ...followedStories.map(story => story.user_id),
            ...Array.from(latestNotesByOwner.keys()).filter(id => id !== session.user.id)
        ])
    ];

    if (ownerIds.length === 0) {
        return;
    }

    const {
        data: profiles,
        error: profilesError
    } = await supabaseClient
        .from("profiles")
        .select(
            "id, username, name, avatar_idx"
        )
        .in(
            "id",
            ownerIds
        );

    if (profilesError) {
        console.error(
            "Story profiles error:",
            profilesError
        );

        return;
    }

    const profileMap = {};

    (profiles || []).forEach(
        function (profile) {
            profileMap[profile.id] =
                profile;
        }
    );

    resolveAvatarsForUsers(supabaseClient, ownerIds).catch(() => {});

    ownerIds.forEach(
        function (ownerId) {

            const profile =
                profileMap[ownerId];

            const ownerStories =
                followedStories.filter(
                    function (story) {
                        return story.user_id ===
                            ownerId;
                    }
                );

            const userNote = latestNotesByOwner.get(ownerId);
            const hasStory = ownerStories.length > 0;

            if (!profile || (!hasStory && !userNote)) {
                return;
            }

            const storyItem =
                document.createElement("div");

            storyItem.className = hasStory
                ? "story friend-story has-active-story"
                : "story friend-story";

            if (userNote) {
                const bubble = createHomeStoryThoughtBubble(userNote, profile.username || "User");
                storyItem.appendChild(bubble);
            }

            const avatar =
                document.createElement("div");

            avatar.className =
                "story-avatar";

            renderAvatar(avatar, profile, { size: "lg", userId: ownerId });

            const label =
                document.createElement("span");

            label.textContent =
                profile.username ||
                profile.name ||
                "User";

            storyItem.appendChild(
                avatar
            );

            storyItem.appendChild(
                label
            );

            storyItem.onclick =
                function (e) {
                    if (e.target.closest(".story-thought-bubble")) return;
                    if (hasStory) {
                        openStoryViewer(
                            ownerStories
                        );
                    } else {
                        window.location.href = "chat.html";
                    }
                };

            storyRow.appendChild(
                storyItem
            );
        }
    );
}

function applyYourStoryAvatarElement(userId, profile = {}) {
    if (!yourStoryAvatar || !userId) return;

    const avatarText =
        (
            profile?.name ||
            profile?.username ||
            yourStoryAvatar.dataset.yourStoryAvatarText ||
            "U"
        )
            .charAt(0)
            .toUpperCase();

    const rawAvatarIdx =
        profile?.avatar_idx !== undefined && profile?.avatar_idx !== null
            ? profile.avatar_idx
            : (yourStoryAvatar.dataset.yourStoryAvatarIdx || undefined);

    yourStoryAvatar.dataset.yourStoryAvatarUserId = userId;
    yourStoryAvatar.dataset.yourStoryAvatarText = avatarText;
    yourStoryAvatar.dataset.yourStoryAvatarIdx =
        rawAvatarIdx !== undefined && rawAvatarIdx !== null ? String(rawAvatarIdx) : "";

    const addButton = yourStoryAvatar.querySelector(".add-story");

    const avatarUrl = getAvatarUrl({
        id: userId,
        avatar_idx: rawAvatarIdx
    });

    yourStoryAvatar.classList.toggle("has-profile-picture", Boolean(avatarUrl));
    yourStoryAvatar.textContent = avatarUrl ? "" : avatarText;

    if (avatarUrl) {
        const avatarImage = document.createElement("img");
        avatarImage.className = "story-avatar-image";
        avatarImage.src = avatarUrl;
        avatarImage.alt = "Your profile picture";
        avatarImage.addEventListener("error", () => {
            const presetUrl = getPresetAvatarUrl(rawAvatarIdx);
            if (!avatarImage.dataset.presetFallbackTried && presetUrl && avatarImage.src !== presetUrl) {
                avatarImage.dataset.presetFallbackTried = "1";
                avatarImage.src = presetUrl;
                return;
            }
            const defaultUrl = getDefaultAvatar(avatarText);
            if (!avatarImage.dataset.defaultFallbackTried && defaultUrl && avatarImage.src !== defaultUrl) {
                avatarImage.dataset.defaultFallbackTried = "1";
                avatarImage.src = defaultUrl;
                return;
            }
            avatarImage.remove();
            yourStoryAvatar.classList.remove("has-profile-picture");
            if (!yourStoryAvatar.textContent) {
                yourStoryAvatar.textContent = avatarText;
            }
            if (addButton) {
                yourStoryAvatar.appendChild(addButton);
            }
        });
        yourStoryAvatar.appendChild(avatarImage);
        yourStoryAvatar.classList.add("has-profile-picture");
    }

    if (addButton) {
        yourStoryAvatar.appendChild(addButton);
    }
}

window.addEventListener("inware:avatar:changed", event => {
    const changedUserId = event?.detail?.userId;
    if (!changedUserId || !yourStoryAvatar) return;
    if (yourStoryAvatar.dataset.yourStoryAvatarUserId !== changedUserId) return;
    const savedIdx = yourStoryAvatar.dataset.yourStoryAvatarIdx;
    applyYourStoryAvatarElement(changedUserId, {
        avatar_idx: savedIdx !== "" ? savedIdx : undefined,
        name: yourStoryAvatar.dataset.yourStoryAvatarText || "U"
    });
});

async function loadYourStoryState() {

    if (!yourStory) {
        return;
    }

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    if (!session) {
        return;
    }

    const {
        data: profile,
        error: profileError
    } = await supabaseClient
        .from("profiles")
        .select(
            "name, username, avatar_idx"
        )
        .eq(
            "id",
            session.user.id
        )
        .maybeSingle();

    if (
        !profileError &&
        yourStoryAvatar
    ) {
        await syncCurrentUserAvatar(supabaseClient).catch(() => {});
        applyYourStoryAvatarElement(session.user.id, profile);
    }

    const {
        data: activeStories,
        error
    } = await supabaseClient
        .from("stories")
        .select("id")
        .eq(
            "user_id",
            session.user.id
        )
        .gt(
            "expires_at",
            new Date().toISOString()
        )
        .limit(1);

    if (error) {
        console.error(
            "Story state error:",
            error
        );

        return;
    }

    yourStory.classList.toggle(
        "has-active-story",
        Boolean(
            activeStories &&
            activeStories.length > 0
        )
    );
}

async function uploadStoryFile(file, mediaType) {

    const allowedTypes =
        mediaType === "image"
            ? [
                "image/jpeg",
                "image/png",
                "image/webp",
                "image/gif"
            ]
            : [
                "video/mp4",
                "video/webm",
                "video/quicktime"
            ];

    if (!file || !allowedTypes.includes(file.type)) {
        setStoryUploadStatus(
            "Please choose a supported file."
        );

        return;
    }

    const maxFileSize =
        50 * 1024 * 1024;

    if (file.size > maxFileSize) {
        setStoryUploadStatus(
            "File must be 50 MB or smaller."
        );

        return;
    }

    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();

    if (!session) {
        setStoryUploadStatus(
            "Please login first."
        );

        return;
    }

    storyPictureBtn.disabled =
        true;

    storyVideoBtn.disabled =
        true;

    cancelStoryUpload.disabled =
        true;

    setStoryUploadStatus(
        "Uploading story..."
    );

    const fileExtension =
        file.name
            .split(".")
            .pop()
            .toLowerCase();

    const fileName =
        Date.now() +
        "-" +
        Math.random()
            .toString(36)
            .substring(2) +
        "." +
        fileExtension;

    const filePath =
        session.user.id +
        "/" +
        fileName;

    const {
        error: uploadError
    } = await supabaseClient
        .storage
        .from("stories")
        .upload(
            filePath,
            file
        );

    if (uploadError) {
        console.error(
            "Story upload error:",
            uploadError
        );

        setStoryUploadStatus(
            "Story upload failed."
        );

        storyPictureBtn.disabled =
            false;

        storyVideoBtn.disabled =
            false;

        cancelStoryUpload.disabled =
            false;

        return;
    }

    const {
        data: publicUrlData
    } = supabaseClient
        .storage
        .from("stories")
        .getPublicUrl(
            filePath
        );

    const expiresAt =
        new Date(
            Date.now() +
            24 * 60 * 60 * 1000
        ).toISOString();

    const {
        data: insertedStory,
        error: storyError
    } = await supabaseClient
        .from("stories")
        .insert({
            user_id:
                session.user.id,

            media_url:
                publicUrlData.publicUrl,

            media_type:
                mediaType,

            expires_at:
                expiresAt
        })
        .select("id")
        .single();

    if (storyError) {
        console.error(
            "Story save error:",
            storyError
        );

        setStoryUploadStatus(
            "Story could not be saved."
        );

        storyPictureBtn.disabled =
            false;

        storyVideoBtn.disabled =
            false;

        cancelStoryUpload.disabled =
            false;

        return;
    }

    if (
        storyMentionInput &&
        storyMentionInput.value.trim()
    ) {
        await saveStoryMentions(
            insertedStory.id,
            session.user.id,
            storyMentionInput.value
        );
    }

    await loadYourStoryState();
    await loadFollowedStories();
    closeStoryUpload();
}

if (yourStory) {

    yourStory.onclick =
        async function () {

            const stories =
                await loadYourStoriesForViewer();

            if (stories.length > 0) {
                openStoryViewer(
                    stories,
                    {
                        allowStoryAdd:
                            true
                    }
                );
            } else {
                openStoryUploadChooser();
            }
        };
}

if (closeStoryViewerButton) {
    closeStoryViewerButton.onclick =
        closeStoryViewer;
}

if (previousStoryButton) {
    previousStoryButton.onclick =
        function () {

            if (activeStoryIndex > 0) {
                activeStoryIndex -= 1;
                renderStory();
            }
        };
}

if (nextStoryButton) {
    nextStoryButton.onclick =
        function () {

            if (
                activeStoryIndex <
                activeStories.length - 1
            ) {
                activeStoryIndex += 1;
                renderStory();
            } else {
                closeStoryViewer();
            }
        };
}

if (addStoryFromViewer) {
    addStoryFromViewer.onclick =
        async function () {

            if (!canAddCurrentStory) {
                return;
            }

            const {
                data: { session }
            } = await supabaseClient
                .auth
                .getSession();

            const currentStory =
                activeStories[activeStoryIndex];

            if (
                session &&
                currentStory &&
                currentStory.user_id ===
                    session.user.id
            ) {
                closeStoryViewer();
                openStoryUploadChooser();
                return;
            }

            await addMentionedStoryToMine(
                currentStory
            );
        };
}

if (storyViewsButton) {

    storyViewsButton.onclick =
        async function () {

            await openStoryViewers(
                storyViewsButton.getAttribute(
                    "data-story-id"
                )
            );
        };
}

if (storyLikeButton) {

    storyLikeButton.onclick =
        async function () {

            storyLikeButton.disabled = true;

            const {
                data: { session }
            } = await supabaseClient
                .auth
                .getSession();

            if (!session) {
                storyLikeButton.disabled = false;
                return;
            }

            const storyId =
                storyLikeButton.getAttribute(
                    "data-story-id"
                );

            if (!storyId) {
                storyLikeButton.disabled = false;
                return;
            }

            const isLiked =
                storyLikeButton.classList.contains("liked") ||
                storyLikeButton.textContent.trim() === "♥";

            if (isLiked) {

                // UNLIKE
                const { error } =
                    await supabaseClient
                        .from("story_likes")
                        .delete()
                        .eq(
                            "story_id",
                            storyId
                        )
                        .eq(
                            "user_id",
                            session.user.id
                        );

                if (error) {
                    console.error(
                        "Story unlike error:",
                        error
                    );
                    showHomeToast(
                        "Unlike failed: " +
                        error.message,
                        "error"
                    );
                } else {
                    storyLikeButton.innerHTML = getIconSvg("heart", { size: 20, filled: false });
                    storyLikeButton.classList.remove("liked");
                }

            } else {

                // LIKE
                const { error } =
                    await supabaseClient
                        .from("story_likes")
                        .insert({
                            story_id:
                                storyId,
                            user_id:
                                session.user.id
                        });

                if (error) {
                    console.error(
                        "Story like error:",
                        error
                    );
                    showHomeToast(
                        "Like failed: " +
                        error.message,
                        "error"
                    );
                } else {
                    storyLikeButton.innerHTML = getIconSvg("heart", { size: 20, filled: true });
                    storyLikeButton.classList.add("liked");
                }
            }

            storyLikeButton.disabled = false;
        };
}

if (closeStoryViewersButton) {
    closeStoryViewersButton.onclick =
        closeStoryViewers;
}

if (storyViewersModal) {
    storyViewersModal.onclick =
        function (event) {

            if (
                event.target ===
                storyViewersModal
            ) {
                closeStoryViewers();
            }
        };
}

if (storyPictureBtn && storyFileInput) {

    storyPictureBtn.onclick =
        function () {

            storyFileInput.accept =
                "image/jpeg,image/png,image/webp,image/gif";

            storyFileInput.dataset.mediaType =
                "image";

            storyFileInput.click();
        };
}

if (storyVideoBtn && storyFileInput) {

    storyVideoBtn.onclick =
        function () {

            storyFileInput.accept =
                "video/mp4,video/webm,video/quicktime";

            storyFileInput.dataset.mediaType =
                "video";

            storyFileInput.click();
        };
}

if (storyFileInput) {

    storyFileInput.onchange =
        async function () {

            await uploadStoryFile(
                storyFileInput.files[0],
                storyFileInput.dataset.mediaType
            );
        };
}

if (storyMentionInput) {

    storyMentionInput.addEventListener(
        "input",
        async function () {

            const value =
                storyMentionInput.value;

            const cursorPosition =
                storyMentionInput.selectionStart ||
                value.length;

            const beforeCursor =
                value.slice(
                    0,
                    cursorPosition
                );

            const match =
                beforeCursor.match(
                    /(?:^|\s)@([a-zA-Z0-9_.]*)$/
                );

            if (!match) {
                hideStoryMentionSuggestions();
                return;
            }

            await loadStoryMentionSuggestions(
                match[1]
            );
        }
    );

    storyMentionInput.addEventListener(
        "blur",
        function () {
            setTimeout(
                hideStoryMentionSuggestions,
                150
            );
        }
    );
}

if (cancelStoryUpload) {
    cancelStoryUpload.onclick =
        closeStoryUpload;
}

if (storyUploadModal) {
    storyUploadModal.onclick =
        function (event) {

            if (
                event.target ===
                storyUploadModal
            ) {
                closeStoryUpload();
            }
        };
}

loadYourStoryState();
loadFollowedStories();
loadMentionedStoryFromLink();


// =========================
// GET USER PROFILE & USERNAME
// =========================

async function getAuthorProfile(userId) {
    if (!userId) return null;
    return await fetchProfileCached(supabaseClient, userId);
}

async function getUsername(
    userId
) {
    const profile = await getAuthorProfile(userId);
    return profile?.username || "inware_user";
}


// =========================
// LOAD POSTS
// =========================

async function loadPosts() {

    const feed =
        document.getElementById(
            "feed"
        );

    if (!feed) {
        return;
    }


    const {
        data: posts,
        error
    } = await supabaseClient
        .from("posts")
        .select("*")
        .order(
            "created_at",
            {
                ascending: false
            }
        );


    if (error) {

        console.error(
            "Posts load error:",
            error
        );

        return;
    }


    feed.innerHTML =
        "";


    if (
        !posts ||
        posts.length === 0
    ) {

        feed.innerHTML = `
            <div class="empty-message">
                No posts yet 📸
            </div>
        `;

        return;
    }


    const {
        data: { session: currentSession }
    } = await supabaseClient
        .auth
        .getSession();

    const currentUserId = currentSession?.user?.id || null;

    // =========================
    // EACH POST
    // =========================

    for (const post of posts) {

        const author =
            await getAuthorProfile(
                post.user_id
            );
        const username =
            author?.username ||
            "inware_user";
        const safeUserId = escapeHTML(post.user_id);
        const safeUsername = escapeHTML(username);
        const safeMediaUrl = escapeHTML(post.image_url || "");
        const safeCaption = escapeHTML(post.caption || "");
        const safePostId = escapeHTML(post.id);


        const article =
            document.createElement(
                "article"
            );


        article.className =
            "post";


        article.innerHTML = `

            <div class="post-header">

                <div class="user-info" data-user-id="${safeUserId}">

                    <div class="post-avatar" data-avatar-user-id="${safeUserId}"></div>

                    <div>

                        <strong>
                            ${safeUsername}
                        </strong>

                        <small>
                            India
                        </small>

                    </div>

                </div>

                <button class="more-btn" aria-label="More options" type="button">
                    ${getIconSvg("more-horizontal", { size: 20 })}
                </button>

            </div>


            ${
    post.media_type === "video"
    ?
    `
    <div class="post-image post-video">

        <video
            src="${safeMediaUrl}"
            controls
            playsinline
            preload="metadata"
            style="width:100%; max-height:600px; display:block;"
        ></video>

    </div>
    `
    :
    post.image_url
    ?
    `
    <div class="post-image">

        <img
            src="${safeMediaUrl}"
            alt="Post"
        >

    </div>
    `
    :
    `
    <div class="post-image">

        <div class="demo-image">
            inware
        </div>

    </div>
    `
}


            <div class="post-actions">

                <div class="left-actions">

                    <button
                        class="action-btn like-btn"
                        aria-label="Like post"
                        type="button"
                    >
                        ${getIconSvg("heart", { size: 22 })}
                    </button>


                    <button
                        class="action-btn comment-btn"
                        aria-label="Comment"
                        type="button"
                    >
                        ${getIconSvg("comment", { size: 22 })}
                    </button>


                    <button
                        class="action-btn share-btn"
                        aria-label="Share"
                        type="button"
                    >
                        ${getIconSvg("share", { size: 22 })}
                    </button>

                </div>


                <button
                    class="action-btn save-btn"
                    aria-label="Save post"
                    type="button"
                >
                    ${getIconSvg("bookmark", { size: 22 })}
                </button>

            </div>


            <div class="post-content">

                <strong class="likes-count">
                    0 likes
                </strong>


                <p class="caption">

                    <b>
                        ${safeUsername}
                    </b>

                    ${safeCaption}

                </p>


                <button
                    class="comments-link"
                    type="button"
                    data-post-id="${safePostId}"
                >
                    View all comments
                </button>


                <div class="comments-list"></div>


                <div class="comment-box comment-input-box">

                    <input
                        type="text"
                        class="comment-input"
                        placeholder="Write a comment..."
                    >

                    <button
                        class="comment-submit"
                        type="button"
                        data-post-id="${safePostId}"
                    >
                        Post
                    </button>

                </div>

            </div>

        `;


        feed.appendChild(
            article
        );

        const userInfoEl = article.querySelector(".user-info");
        if (userInfoEl && post.user_id) {
            userInfoEl.addEventListener("click", function () {
                window.location.href =
                    "profile.html?id=" + encodeURIComponent(post.user_id);
            });
        }

        const postAvatarEl = article.querySelector(".post-avatar");
        if (postAvatarEl) {
            renderAvatar(postAvatarEl, author, { size: "md", interactive: true, userId: post.user_id });
        }


       // LIKE 
        await setupLikeButton(
            article,
            post.id
        );


        // COMMENTS
        await loadComments(
            article,
            post.id
        );


        // COMMENT BUTTON
        setupCommentButton(
            article
        );


        // SHARE BUTTON
        setupShareButton(
            article,
            post
        );


        // SAVE BUTTON
        setupSaveButton(
            article,
            post,
            username,
            currentUserId
        );


        // MORE MENU BUTTON
        setupMoreButton(
            article,
            post,
            username,
            currentUserId
        );


        // VIEW COMMENTS
        setupCommentsLink(
            article
        );
    }
}


// =========================
// LIKE SYSTEM
// =========================

async function setupLikeButton(
    article,
    postId
) {

    const likeButton =
        article.querySelector(
            ".like-btn"
        );


    const likesCount =
        article.querySelector(
            ".likes-count"
        );


    const {
        data: { session }
    } = await supabaseClient
        .auth
        .getSession();


    if (!session) {
        return;
    }


    const userId =
        session.user.id;


    // TOTAL LIKES
    const {
        count,
        error: countError
    } = await supabaseClient
        .from("likes")
        .select(
            "*",
            {
                count: "exact",
                head: true
            }
        )
        .eq(
            "post_id",
            postId
        );


    if (!countError) {

        likesCount.textContent =
            (count || 0) +
            " likes";
    }


    // CURRENT USER LIKE
    const {
        data: myLike,
        error: myLikeError
    } = await supabaseClient
        .from("likes")
        .select(
            "user_id, post_id"
        )
        .eq(
            "user_id",
            userId
        )
        .eq(
            "post_id",
            postId
        )
        .maybeSingle();


    if (
        !myLikeError &&
        myLike
    ) {

        likeButton.innerHTML =
            getIconSvg("heart", { size: 22, filled: true });

        likeButton.classList.add(
            "liked"
        );

    } else {

        likeButton.innerHTML =
            getIconSvg("heart", { size: 22, filled: false });

        likeButton.classList.remove(
            "liked"
        );
    }


    // LIKE / UNLIKE
    likeButton.onclick =
        async function () {

            likeButton.disabled =
                true;


            // UNLIKE
            if (
                likeButton.classList.contains("liked") ||
                likeButton.textContent.trim()
                === "♥"
            ) {

                const {
                    error
                } = await supabaseClient
                    .from("likes")
                    .delete()
                    .eq(
                        "user_id",
                        userId
                    )
                    .eq(
                        "post_id",
                        postId
                    );


                if (error) {

                    console.error(
                        "Unlike error:",
                        error
                    );

                    showHomeToast(
                        "Unlike failed: " +
                        error.message,
                        "error"
                    );

                } else {

                    likeButton.innerHTML =
                        getIconSvg("heart", { size: 22, filled: false });

                    likeButton.classList.remove(
                        "liked"
                    );


                    const currentCount =
                        Number(
                            likesCount
                                .textContent
                                .replace(
                                    " likes",
                                    ""
                                )
                        ) || 0;


                    likesCount.textContent =
                        Math.max(
                            0,
                            currentCount - 1
                        ) +
                        " likes";
                }


            }

            // LIKE
            else {

                const {
                    error
                } = await supabaseClient
                    .from("likes")
                    .insert({

                        user_id:
                            userId,

                        post_id:
                            postId
                    });


                if (error) {

                    console.error(
                        "Like error:",
                        error
                    );

                    showHomeToast(
                        "Like failed: " +
                        error.message,
                        "error"
                    );

                } else {

                    likeButton.innerHTML =
                        getIconSvg("heart", { size: 22, filled: true });

                    likeButton.classList.add(
                        "liked"
                    );


                    const currentCount =
                        Number(
                            likesCount
                                .textContent
                                .replace(
                                    " likes",
                                    ""
                                )
                        ) || 0;


                    likesCount.textContent =
                        (
                            currentCount + 1
                        ) +
                        " likes";
                }
            }


            likeButton.disabled =
                false;
        };
}


// =========================
// COMMENT BUTTON
// =========================

function setupCommentButton(
    article
) {

    const commentButton =
        article.querySelector(
            ".comment-btn"
        );


    const commentBox =
        article.querySelector(
            ".comment-box"
        );


    if (
        !commentButton ||
        !commentBox
    ) {
        return;
    }


    commentButton.onclick =
        function () {

            commentBox.style.display =
                commentBox.style.display ===
                "flex"
                    ? "none"
                    : "flex";


            const input =
                commentBox.querySelector(
                    ".comment-input"
                );


            if (input) {
                input.focus();
            }
        };
}


// =========================
// SAVE COMMENT
// =========================

document.addEventListener(
    "click",
    async function (event) {

        if (
            !event.target.classList.contains(
                "comment-submit"
            )
        ) {
            return;
        }


        const button =
            event.target;


        const postId =
            button.getAttribute(
                "data-post-id"
            );


        const commentBox =
            button.closest(
                ".comment-box"
            );


        const input =
            commentBox.querySelector(
                ".comment-input"
            );


        const comment =
            input.value.trim();


        if (!comment) {

            showHomeToast(
                "Please write a comment.",
                "error"
            );

            return;
        }


        const {
            data: { session }
        } = await supabaseClient
            .auth
            .getSession();


        if (!session) {

            showHomeToast(
                "Please login first.",
                "error"
            );

            return;
        }


        button.disabled =
            true;


        const {
            error
        } = await supabaseClient
            .from("comments")
            .insert({

                user_id:
                    session.user.id,

                post_id:
                    postId,

                comment:
                    comment
            });


        if (error) {

            console.error(
                "Comment error:",
                error
            );

            showHomeToast(
                "Comment failed: " +
                error.message,
                "error"
            );

            button.disabled =
                false;

            return;
        }


        input.value =
            "";


        button.disabled =
            false;


        const postArticle =
            button.closest(".post") ||
            activeHomeCommentsArticle;

        if (postArticle) {

            await loadComments(
                postArticle,
                postId
            );

            if (
                homeCommentsModal &&
                homeCommentsModal.style.display !==
                    "none" &&
                homeCommentsList
            ) {
                await loadComments(
                    postArticle,
                    postId,
                    true,
                    homeCommentsList
                );
            }
        }
    }
);


// =========================
// LOAD COMMENTS
// =========================

async function loadComments(
    article,
    postId,
    showAll = false,
    targetCommentsList = null
) {

    const commentsList =
        targetCommentsList ||
        article.querySelector(
            ".comments-list"
        );

    const commentsLink =
        article.querySelector(
            ".comments-link"
        );


    if (!commentsList) {
        return;
    }


    const {
        data: comments,
        error
    } = await supabaseClient
        .from("comments")
        .select(`
            comment,
            created_at,
            user_id
        `)
        .eq(
            "post_id",
            postId
        )
        .order(
            "created_at",
            {
                ascending: true
            }
        );


    if (error) {

        console.error(
            "Load comments error:",
            error
        );

        return;
    }


    commentsList.innerHTML =
        "";


    if (
        !comments ||
        comments.length === 0
    ) {

        if (
            commentsLink &&
            !targetCommentsList
        ) {
            commentsLink.style.display =
                "none";
        }

        return;
    }

    if (
        commentsLink &&
        !targetCommentsList
    ) {

        commentsLink.style.display =
            comments.length > 2 && !showAll
                ? "inline-block"
                : "none";
    }

    const commentsToShow =
        showAll
            ? comments
            : comments.slice(0, 2);

    for (
        const item of commentsToShow
    ) {
        const commenter =
            await getAuthorProfile(
                item.user_id
            );
        const username =
            commenter?.username ||
            "user";


        const commentDiv =
            document.createElement(
                "div"
            );


        commentDiv.className =
            "single-comment";


        const safeCommenterId = escapeHTML(item.user_id);
        const safeCommentUsername = escapeHTML(username);
        const safeCommentText = escapeHTML(item.comment || "");

        commentDiv.innerHTML = `
            <div class="comment-avatar" data-avatar-user-id="${safeCommenterId}"></div>
            <div class="comment-body">
                <strong>
                    ${safeCommentUsername}
                </strong>

                <span>
                    ${safeCommentText}
                </span>
            </div>
        `;

        const cAvatar = commentDiv.querySelector(".comment-avatar");
        if (cAvatar) {
            renderAvatar(cAvatar, commenter, { size: "xs", interactive: true, userId: item.user_id });
        }


        commentsList.appendChild(
            commentDiv
        );
    }
}


// =========================
// VIEW ALL COMMENTS
// =========================

function setupCommentsLink(
    article
) {

    const button =
        article.querySelector(
            ".comments-link"
        );


    const commentsList =
        article.querySelector(
            ".comments-list"
        );


    if (
        !button ||
        !commentsList
    ) {
        return;
    }


    button.onclick =
        async function () {

            if (
                !homeCommentsModal ||
                !homeCommentsList
            ) {
                return;
            }

            activeHomeCommentsArticle =
                article;

            const modalSubmit =
                homeCommentsModal.querySelector(
                    ".comment-submit"
                );

            if (modalSubmit) {
                modalSubmit.setAttribute(
                    "data-post-id",
                    button.dataset.postId
                );
            }

            await loadComments(
                article,
                button.dataset.postId,
                true,
                homeCommentsList
            );

            homeCommentsModal.style.display =
                "flex";
        };
}

if (closeHomeComments) {

    closeHomeComments.onclick =
        function () {

            homeCommentsModal.style.display =
                "none";

            activeHomeCommentsArticle =
                null;
        };
}

if (homeCommentsModal) {

    homeCommentsModal.onclick =
        function (event) {

            if (
                event.target ===
                homeCommentsModal
            ) {
                homeCommentsModal.style.display =
                    "none";

                activeHomeCommentsArticle =
                    null;
            }
        };
}


// =========================
// SHARE BUTTON
// =========================

async function copyTextWithFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return;
    }
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand("copy");
    temp.remove();
    if (!ok) {
        throw new Error("Copy failed");
    }
}

function setupShareButton(
    article,
    post
) {

    const shareButton =
        article.querySelector(
            ".share-btn"
        );


    if (!shareButton) {
        return;
    }


    shareButton.onclick =
        async function () {

            const shareUrl =
                window.location.origin +
                "/home.html?post=" +
                encodeURIComponent(post.id || "");

            const shareData = {

                title:
                    "inware",

                text:
                    post.caption ||
                    "Check this post on inware",

                url:
                    shareUrl
            };


            try {

                if (
                    navigator.share
                ) {

                    await navigator.share(
                        shareData
                    );

                } else {

                    await copyTextWithFallback(
                        shareUrl
                    );


                    showHomeToast(
                        "Post link copied!",
                        "success"
                    );
                }

            } catch (error) {

                if (error && error.name === "AbortError") {
                    return;
                }

                try {
                    await copyTextWithFallback(shareUrl);
                    showHomeToast("Post link copied!", "success");
                } catch {
                    showHomeToast("Unable to share post link.", "error");
                }
            }
        };
}

function setupSaveButton(article, post, username, currentUserId) {
    const saveButton = article.querySelector(".save-btn");
    if (!saveButton) return;

    const updateSaveVisual = (saved) => {
        saveButton.classList.toggle("saved", saved);
        saveButton.setAttribute("aria-pressed", saved ? "true" : "false");
        saveButton.innerHTML = getIconSvg("bookmark", {
            size: 22,
            filled: saved
        });
    };

    if (currentUserId && post?.id) {
        updateSaveVisual(isPostSaved(currentUserId, post.id));
    }

    saveButton.onclick = async function () {
        let userId = currentUserId;
        if (!userId) {
            const { data: { session } } = await supabaseClient.auth.getSession();
            userId = session?.user?.id || null;
        }
        if (!userId) {
            showHomeToast("Please login first.", "error");
            return;
        }
        const nowSaved = toggleSavedPost(userId, {
            ...post,
            username
        });
        updateSaveVisual(nowSaved);
        showHomeToast(
            nowSaved ? "Post saved to your collection." : "Removed from saved posts.",
            "success"
        );
    };
}

function setupMoreButton(article, post, username, currentUserId) {
    const moreBtn = article.querySelector(".more-btn");
    const postHeader = article.querySelector(".post-header");
    if (!moreBtn || !postHeader) return;

    const menu = document.createElement("div");
    menu.className = "post-more-menu";
    menu.hidden = true;

    const viewProfileBtn = document.createElement("button");
    viewProfileBtn.type = "button";
    viewProfileBtn.textContent = "View @" + (username || "user") + " profile";
    viewProfileBtn.addEventListener("click", function () {
        menu.hidden = true;
        if (post.user_id) {
            window.location.href =
                "profile.html?id=" + encodeURIComponent(post.user_id);
        }
    });
    menu.appendChild(viewProfileBtn);

    const copyLinkBtn = document.createElement("button");
    copyLinkBtn.type = "button";
    copyLinkBtn.textContent = "Copy post link";
    copyLinkBtn.addEventListener("click", async function () {
        menu.hidden = true;
        const shareUrl =
            window.location.origin +
            "/home.html?post=" +
            encodeURIComponent(post.id || "");
        try {
            await copyTextWithFallback(shareUrl);
            showHomeToast("Post link copied!", "success");
        } catch {
            showHomeToast("Unable to copy post link.", "error");
        }
    });
    menu.appendChild(copyLinkBtn);

    if (currentUserId && post.user_id === currentUserId) {
        let armed = false;
        let resetTimer = null;
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "is-danger";
        deleteBtn.textContent = "Delete post";

        deleteBtn.addEventListener("click", async function (event) {
            event.stopPropagation();
            if (!armed) {
                armed = true;
                deleteBtn.textContent = "Confirm delete";
                if (resetTimer) clearTimeout(resetTimer);
                resetTimer = setTimeout(() => {
                    armed = false;
                    deleteBtn.textContent = "Delete post";
                }, 4000);
                return;
            }

            if (resetTimer) clearTimeout(resetTimer);
            deleteBtn.disabled = true;
            const { error } = await supabaseClient
                .from("posts")
                .delete()
                .eq("id", post.id)
                .eq("user_id", currentUserId);

            if (error) {
                armed = false;
                deleteBtn.disabled = false;
                deleteBtn.textContent = "Delete post";
                showHomeToast("Delete failed: " + error.message, "error");
                return;
            }

            menu.hidden = true;
            article.remove();
            showHomeToast("Post deleted.", "success");

            const feed = document.getElementById("feed");
            if (feed && !feed.querySelector(".post")) {
                feed.innerHTML = '<div class="empty-message">No posts yet</div>';
            }
        });

        menu.appendChild(deleteBtn);
    }

    postHeader.appendChild(menu);

    moreBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        const shouldOpen = menu.hidden;
        document.querySelectorAll(".post-more-menu:not([hidden])").forEach((other) => {
            if (other !== menu) other.hidden = true;
        });
        menu.hidden = !shouldOpen;
    });
}


// =========================
// REELS NAVIGATION
// =========================

const reelsNav =
    document.getElementById("reelsNav");

if (reelsNav) {

    reelsNav.onclick = function () {

        window.location.href =
            "reels.html";

    };

}


// =========================
// START APP
// =========================

checkLogin();

loadPosts();
