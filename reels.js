// =========================
// SUPABASE
// =========================
import {
    renderAvatar,
    initAvatarRemoteSync
} from "./avatar.js";
import { getIconSvg } from "./icons.js";

const SUPABASE_URL =
    "https://iwsaqcopxhqizduvutdh.supabase.co";

const SUPABASE_KEY =
     "sb_publishable_LUfYdLWIP1Gc83usTvUsFQ_VTjFmF_c";

const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

initAvatarRemoteSync(supabaseClient);

function escapeHTML(str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

let reelToastTimer = null;
function showReelToast(msg, type = "info") {
    let el = document.getElementById("iwReelToast");
    if (!el) {
        el = document.createElement("div");
        el.id = "iwReelToast";
        el.className = "iw-toast-banner";
        el.style.bottom = "28px";
        document.body.appendChild(el);
    }
    el.className = "iw-toast-banner" + (type === "error" ? " is-error" : type === "success" ? " is-success" : "");
    el.textContent = msg;
    requestAnimationFrame(() => el.classList.add("is-visible"));
    clearTimeout(reelToastTimer);
    reelToastTimer = setTimeout(() => el.classList.remove("is-visible"), 2800);
}

async function checkReelsLogin() {
    const { data: { session }, error } = await supabaseClient.auth.getSession();
    if (error || !session) {
        window.location.href = "index.html";
        return null;
    }
    return session;
}


// =========================
// ELEMENTS
// =========================

const reelsFeed =
    document.getElementById("reelsFeed");

const backBtn =
    document.getElementById("backBtn");


// =========================
// BACK BUTTON
// =========================

if (backBtn) {

    backBtn.onclick = function () {

        window.location.href =
            "home.html";

    };

}


// =========================
// LOAD REELS
// =========================

async function loadReels() {

    if (!reelsFeed) {
        return;
    }

    reelsFeed.innerHTML =
        `
        <div class="reels-loading">
            Loading Reels...
        </div>
        `;


    // =========================
    // GET VIDEO POSTS
    // =========================

    const {
        data: reels,
        error
    } = await supabaseClient
        .from("posts")
        .select(`
            id,
            user_id,
            image_url,
            caption,
            created_at,
            media_type,
            video_duration,
            profiles (
                id,
                username,
                name,
                avatar_idx
            )
        `)
        .eq("media_type", "video")
        .order(
            "created_at",
            {
                ascending: false
            }
        );


    if (error) {

        console.error(
            "Reels loading error:",
            error
        );

        reelsFeed.innerHTML =
            `
            <div class="reels-empty">
                Unable to load Reels.
            </div>
            `;

        return;
    }


    // =========================
    // NO REELS
    // =========================

    if (
        !reels ||
        reels.length === 0
    ) {

        reelsFeed.innerHTML =
            `
            <div class="reels-empty">
                <span class="iw-icon-host" style="opacity:0.4;display:inline-block;margin-bottom:12px;">${getIconSvg("reels", { size: 40 })}</span><br>
                No Reels available yet.
            </div>
            `;

        return;
    }


    // =========================
    // CREATE REELS
    // =========================

    reelsFeed.innerHTML = "";


    for (const reel of reels) {

        const username =
            reel.profiles &&
            reel.profiles.username
                ? reel.profiles.username
                : "User";


        const reelItem =
            document.createElement("article");

        reelItem.className =
            "reel-item";

        reelItem.dataset.postId =
            reel.id;


        reelItem.innerHTML =
            `
            <video
                class="reel-video"
                src="${escapeHTML(reel.image_url || "")}"
                playsinline
                loop
                preload="metadata"
            ></video>

            <div class="reel-info">

                <div class="reel-author">
                    <div class="reel-avatar" data-avatar-user-id="${escapeHTML(reel.user_id || "")}"></div>
                    <div class="reel-username">
                        @${escapeHTML(username)}
                    </div>
                </div>

                <div class="reel-caption">
                    ${escapeHTML(reel.caption || "")}
                </div>

            </div>

            <div class="reel-actions">

                <button
                    class="reel-action-btn like-btn"
                    title="Like"
                    aria-label="Like"
                >
                    ${getIconSvg("heart", { size: 24 })}
                </button>

                <div class="reel-likes-count">
                    0 likes
                </div>

                <div class="reel-views-count">
                    ${getIconSvg("eye", { size: 16 })} <span>0</span>
                </div>

                <button
                    class="reel-action-btn comment-btn"
                    title="Comment"
                    aria-label="Comment"
                >
                    ${getIconSvg("comment", { size: 24 })}
                </button>

                <button
                    class="reel-action-btn share-btn"
                    title="Share"
                    aria-label="Share"
                >
                    ${getIconSvg("share", { size: 24 })}
                </button>

            </div>
            `;

        const reelVideoEl = reelItem.querySelector(".reel-video");
        if (reelVideoEl) {
            reelVideoEl.addEventListener("click", (e) => {
                e.stopPropagation();
                if (reelVideoEl.paused) {
                    reelVideoEl.play().catch(() => {});
                } else {
                    reelVideoEl.pause();
                }
            });
            reelVideoEl.addEventListener("error", () => {
                if (!reelItem.querySelector(".reel-video-error")) {
                    const errOverlay = document.createElement("div");
                    errOverlay.className = "reel-video-error";
                    errOverlay.textContent = "Video unavailable";
                    reelItem.appendChild(errOverlay);
                }
            });
        }

        reelsFeed.appendChild(
            reelItem
        );

        const reelAvatarEl = reelItem.querySelector(".reel-avatar");
        if (reelAvatarEl) {
            renderAvatar(reelAvatarEl, reel.profiles || { id: reel.user_id, username }, { size: "sm", interactive: true, userId: reel.user_id });
        }
              
        await setupReelLikeButton(
            reelItem,
            reel.id
        );

        await setupReelCommentButton(
            reelItem,
            reel.id
        );        

        updateReelViewCount(
            reelItem,
            reel.id
        );

    }

    setupReelShare();
    setupReelSound();
    setupReelAutoplay();

    const targetPostId =
        new URLSearchParams(
            window.location.search
        ).get("post_id");

    if (targetPostId) {

        const targetReel =
            reelsFeed.querySelector(
                '[data-post-id="' +
                targetPostId.replace(
                    /"/g,
                    "&quot;"
                ) +
                '"]'
            );

        if (targetReel) {

            targetReel.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            await openReelComments(
                targetReel,
                targetPostId
            );

        }

    }
}

// =========================
// REEL SHARE
// =========================

function setupReelShare() {

    const shareButtons =
        document.querySelectorAll(".share-btn");

    shareButtons.forEach(function (button) {

        button.onclick =
            async function (event) {

                event.stopPropagation();

                const reelItem =
                    button.closest(".reel-item");

                if (!reelItem) {
                    return;
                }

                const postId =
                    reelItem.dataset.postId;

                if (!postId) {
                    return;
                }

                const shareUrl =
                    new URL(
                        "reels.html",
                        window.location.href
                    );

                shareUrl.searchParams.set(
                    "post_id",
                    postId
                );

                const shareUrlText =
                    shareUrl.href;

                try {

                    if (
                        typeof navigator.share ===
                        "function"
                    ) {

                        await navigator.share({
                            title: "inware Reel",
                            text: "Check out this Reel on inware!",
                            url: shareUrlText
                        });

                    } else {

                        await copyReelLink(
                            shareUrlText
                        );

                        showReelToast("Reel link copied!", "success");

                    }

                } catch (error) {

                    if (
                        error.name ===
                        "AbortError"
                    ) {
                        return;
                    }

                    showReelToast("Unable to share this Reel.", "error");

                }

            };

    });

}

async function copyReelLink(shareUrl) {

    if (
        navigator.clipboard &&
        typeof navigator.clipboard.writeText ===
        "function"
    ) {
        await navigator.clipboard.writeText(
            shareUrl
        );

        return;
    }

    const textArea =
        document.createElement("textarea");

    textArea.value =
        shareUrl;

    textArea.setAttribute(
        "readonly",
        ""
    );

    textArea.style.position =
        "fixed";

    textArea.style.opacity =
        "0";

    document.body.appendChild(
        textArea
    );

    textArea.select();

    const copied =
        document.execCommand("copy");

    textArea.remove();

    if (!copied) {
        throw new Error(
            "Clipboard unavailable"
        );
    }

}

// =========================
// MUTE / UNMUTE
// =========================

let isReelsMuted = true;

function setupReelSound() {
    const headerMuteBtn = document.getElementById("reelMuteBtn");
    const videos = document.querySelectorAll(".reel-video");

    videos.forEach(function (video) {
        video.muted = isReelsMuted;
    });

    if (headerMuteBtn && !headerMuteBtn.dataset.bound) {
        headerMuteBtn.dataset.bound = "true";
        headerMuteBtn.innerHTML = getIconSvg(isReelsMuted ? "volume-x" : "volume-2", { size: 20 });
        headerMuteBtn.title = isReelsMuted ? "Unmute" : "Mute";
        headerMuteBtn.setAttribute("aria-label", isReelsMuted ? "Unmute sound" : "Mute sound");

        headerMuteBtn.onclick = function (event) {
            event.stopPropagation();
            isReelsMuted = !isReelsMuted;
            headerMuteBtn.innerHTML = getIconSvg(isReelsMuted ? "volume-x" : "volume-2", { size: 20 });
            headerMuteBtn.title = isReelsMuted ? "Unmute" : "Mute";
            headerMuteBtn.setAttribute("aria-label", isReelsMuted ? "Unmute sound" : "Mute sound");

            const allVideos = document.querySelectorAll(".reel-video");
            allVideos.forEach(function (vid) {
                vid.muted = isReelsMuted;
            });
        };
    }
}

async function updateReelViewCount(reelItem, postId) {

    const viewsCount =
        reelItem.querySelector(
            ".reel-views-count"
        );

    if (!viewsCount) {
        return;
    }

    const {
        count,
        error
    } = await supabaseClient
        .from("reel_views")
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

    if (!error) {

        viewsCount.innerHTML =
            getIconSvg("eye", { size: 16 }) + " " +
            "<span>" + (count || 0) + "</span>";

    }

}

async function recordReelView(reelItem, postId) {

    if (
        !reelItem ||
        !postId ||
        reelItem.dataset.viewRecorded === "true"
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

    reelItem.dataset.viewRecorded =
        "true";

    const {
        error
    } = await supabaseClient
        .from("reel_views")
        .upsert(
            {
                post_id:
                    postId,

                user_id:
                    session.user.id
            },
            {
                onConflict:
                    "post_id,user_id",

                ignoreDuplicates:
                    true
            }
        );

    if (error) {

        console.error(
            "Reel view error:",
            error
        );

        reelItem.dataset.viewRecorded =
            "false";

        return;
    }

    await updateReelViewCount(
        reelItem,
        postId
    );

}

// =========================
// AUTOPLAY
// =========================

function setupReelAutoplay() {

    const videos =
        document.querySelectorAll(
            ".reel-video"
        );


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        const video =
                            entry.target;


                        if (
                            entry.isIntersecting &&
                            entry.intersectionRatio >= 0.7
                        ) {

                            videos.forEach(
                                function (otherVideo) {

                                    if (
                                        otherVideo !==
                                        video
                                    ) {

                                        otherVideo.pause();

                                    }

                                }
                            );


                            const reelItem =
                                video.closest(
                                    ".reel-item"
                                );

                            if (reelItem) {

                                recordReelView(
                                    reelItem,
                                    reelItem.dataset.postId
                                );

                            }

                            video.muted = isReelsMuted;
                            video.play()
                                .catch(
                                    function () {}
                                );

                        } else {

                            video.pause();

                        }

                    }
                );

            },
            {
                threshold: [0.7]
            }
        );


    videos.forEach(
        function (video) {

            observer.observe(
                video
            );

        }
    );

}


// =========================
// START
// =========================

checkReelsLogin().then((session) => {
    if (session) {
        loadReels();
    }
});

// =========================
// REEL LIKE SYSTEM
// =========================

async function setupReelLikeButton(
    reelItem,
    postId
) {

    const likeButton =
        reelItem.querySelector(
            ".like-btn"
        );

    const likesCount =
        reelItem.querySelector(
            ".reel-likes-count"
        );

    if (
        !likeButton ||
        !likesCount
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
        data: myLike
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


    if (myLike) {

        likeButton.innerHTML =
            getIconSvg("heart", { size: 24, filled: true });

        likeButton.classList.add(
            "liked"
        );

    } else {

        likeButton.innerHTML =
            getIconSvg("heart", { size: 24, filled: false });

        likeButton.classList.remove(
            "liked"
        );
    }


    // LIKE / UNLIKE
    likeButton.onclick =
        async function (event) {

            event.stopPropagation();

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
                    showReelToast("Unable to update like right now.", "error");
                } else {

                    likeButton.innerHTML =
                        getIconSvg("heart", { size: 24, filled: false });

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
                    showReelToast("Unable to update like right now.", "error");
                } else {

                    likeButton.innerHTML =
                        getIconSvg("heart", { size: 24, filled: true });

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

async function setupReelCommentButton(reelItem, postId) {

    const commentButton =
        reelItem.querySelector(".comment-btn");

    if (!commentButton) return;

    commentButton.onclick = function (event) {

        event.stopPropagation();

        openReelComments(
            reelItem,
            postId
        );
    };
}

async function loadReelComments(
    postId,
    commentsList,
    reelCommentInput,
    setReplyToCommentId
) {

    const {
        data: comments,
        error
    } = await supabaseClient
        .from("comments")
        .select(`
            id,
            user_id,
            comment,
            created_at,
            parent_id
        `)
        .eq("post_id", postId)
        .order("created_at", {
            ascending: true
        });


    if (error) {

        console.error(
            "Comments load error:",
            error
        );

        commentsList.innerHTML =
            "Unable to load comments.";

        return;
    }


    // =========================
    // PROFILE USERNAMES
    // =========================

    const userIds = [
        ...new Set(
            (comments || [])
                .map(
                    item => item.user_id
                )
                .filter(Boolean)
        )
    ];


    let profileMap = {};


    if (userIds.length > 0) {

        const {
            data: profiles,
            error: profileError
        } = await supabaseClient
            .from("profiles")
            .select(
                "id, username, name, avatar_idx"
            )
            .in(
                "id",
                userIds
            );


        if (
            !profileError &&
            profiles
        ) {

            profiles.forEach(
                function (profile) {

                    profileMap[
                        profile.id
                    ] =
                        profile;

                }
            );

        }

    }


    // =========================
    // NO COMMENTS
    // =========================

    if (
        !comments ||
        comments.length === 0
    ) {

        commentsList.innerHTML = `
            <div style="
                text-align:center;
                color:#888;
                padding:30px;
            ">
                No comments yet.
            </div>
        `;

        return;
    }


    // =========================
    // SEPARATE COMMENTS
    // =========================

    const mainComments =
        comments.filter(
            function (item) {

                return !item.parent_id;

            }
        );


    const replies =
        comments.filter(
            function (item) {

                return !!item.parent_id;

            }
        );


    commentsList.innerHTML =
        "";


    // =========================
    // CREATE MAIN COMMENTS
    // =========================

    mainComments.forEach(
        function (item) {

            const profileObj =
                profileMap[item.user_id];
            const username =
                (typeof profileObj === "object" ? profileObj?.username : profileObj) ||
                "User";


            const commentDiv =
                document.createElement(
                    "div"
                );


            commentDiv.className =
                "comment-item";


            commentDiv.innerHTML = `
                <div class="comment-avatar" data-avatar-user-id="${escapeHTML(item.user_id || "")}"></div>
                <div class="comment-body">
                    <div class="comment-username">
                        @${escapeHTML(username)}
                    </div>

                    <div class="comment-text">
                        ${escapeHTML(item.comment || "")}
                    </div>

                    <button
                        class="reply-comment-btn"
                        data-comment-id="${escapeHTML(item.id)}"
                        data-username="${escapeHTML(username)}"
                    >
                        Reply
                    </button>
                </div>
            `;

            const cAvatar = commentDiv.querySelector(".comment-avatar");
            if (cAvatar) {
                renderAvatar(cAvatar, typeof profileObj === "object" ? profileObj : { id: item.user_id, username }, { size: "xs", interactive: true, userId: item.user_id });
            }


            commentsList.appendChild(
                commentDiv
            );


            // =========================
            // REPLIES
            // =========================

            const commentReplies =
                replies.filter(
                    function (reply) {

                        return (
                            reply.parent_id ===
                            item.id
                        );

                    }
                );


            commentReplies.forEach(
                function (reply) {

                    const replyProfile =
                        profileMap[reply.user_id];
                    const replyUsername =
                        (typeof replyProfile === "object" ? replyProfile?.username : replyProfile) ||
                        "User";


                    const replyDiv =
                        document.createElement(
                            "div"
                        );


                    replyDiv.className =
                        "comment-item reply-item";

                    replyDiv.style.marginLeft =
                        "28px";


                    replyDiv.innerHTML = `
                        <div class="comment-avatar" data-avatar-user-id="${escapeHTML(reply.user_id || "")}"></div>
                        <div class="comment-body">
                            <div class="comment-username">
                                @${escapeHTML(replyUsername)}
                            </div>

                            <div class="comment-text">
                                ${escapeHTML(reply.comment || "")}
                            </div>

                            <button
                                class="reply-comment-btn"
                                data-comment-id="${escapeHTML(reply.id)}"
                                data-username="${escapeHTML(replyUsername)}"
                            >
                                Reply
                            </button>
                        </div>
                    `;

                    const rAvatar = replyDiv.querySelector(".comment-avatar");
                    if (rAvatar) {
                        renderAvatar(rAvatar, typeof replyProfile === "object" ? replyProfile : { id: reply.user_id, username: replyUsername }, { size: "xs", interactive: true, userId: reply.user_id });
                    }


                    commentsList.appendChild(
                        replyDiv
                    );

                }
            );

        }
    );


    // =========================
    // REPLY BUTTONS
    // =========================

    const replyButtons =
        commentsList.querySelectorAll(
            ".reply-comment-btn"
        );


    replyButtons.forEach(
        function (button) {

            button.onclick =
                function (event) {

                    event.stopPropagation();


                    const username =
                        button.dataset
                            .username;


                    setReplyToCommentId(
                        button.dataset
                            .commentId
                    );


                    if (
                        !reelCommentInput
                    ) {

                        return;

                    }


                    reelCommentInput.value =
                        "@" +
                        username +
                        " ";


                    reelCommentInput.focus();

                };

        }
    );


    // =========================
    // SCROLL
    // =========================

    commentsList.scrollTop =
        commentsList.scrollHeight;

}


async function openReelComments(reelItem, postId) {

    const commentModal =
        document.getElementById("commentModal");

    const commentsList =
        document.getElementById("commentsList");

    const closeComments =
        document.getElementById("closeComments");

    const reelCommentInput =
        document.getElementById("reelCommentInput");

    const sendReelComment =
        document.getElementById("sendReelComment");

    if (
        !commentModal ||
        !commentsList ||
        !reelCommentInput
    ) {
        return;
    }

    let replyToCommentId = null;

    commentModal.style.display =
        "flex";


    // =========================
    // INITIAL LOAD
    // =========================

    await loadReelComments(
        postId,
        commentsList,
        reelCommentInput,
        function (commentId) {

            replyToCommentId =
                commentId;

        }
    );


    // =========================
    // CLOSE BUTTON
    // =========================

    if (closeComments) {

        closeComments.onclick =
            function () {

                commentModal.style.display =
                    "none";

                replyToCommentId =
                    null;

            };

    }


    // =========================
    // CLICK OUTSIDE MODAL
    // =========================

    commentModal.onclick =
        function (event) {

            if (
                event.target ===
                commentModal
            ) {

                commentModal.style.display =
                    "none";

                replyToCommentId =
                    null;

            }

        };


    // =========================
    // SEND COMMENT / REPLY
    // =========================

    if (sendReelComment) {

        sendReelComment.onclick =
            async function () {


                const text =
                    reelCommentInput.value.trim();


                if (!text) {

                    return;
                }


                const {
                    data: {
                        session
                    }
                } =
                    await supabaseClient
                        .auth
                        .getSession();


                if (!session) {

                    showReelToast("Please login first.", "error");

                    return;
                }


                sendReelComment.disabled =
                    true;


                const {
                    error
                } =
                    await supabaseClient
                        .from("comments")
                        .insert({

                            post_id:
                                postId,

                            user_id:
                                session.user.id,

                            comment:
                                text,

                            parent_id:
                                replyToCommentId

                        });


                if (error) {

                    console.error(
                        "Comment insert error:",
                        error
                    );


                    showReelToast("Comment failed: " + error.message, "error");


                    sendReelComment.disabled =
                        false;

                    return;
                }


                // =========================
                // RESET
                // =========================

                reelCommentInput.value =
                    "";

                replyToCommentId =
                    null;


                // =========================
                // RELOAD
                // =========================

                await loadReelComments(
                    postId,
                    commentsList,
                    reelCommentInput,
                    function (commentId) {

                        replyToCommentId =
                            commentId;

                    }
                );


                sendReelComment.disabled =
                    false;

            };
    }
}
