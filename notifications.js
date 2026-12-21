// ===============================
// INWARE - Notifications
// ===============================
import {
    renderAvatar,
    fetchProfileCached,
    initAvatarRemoteSync
} from "./avatar.js";
import { getIconSvg } from "./icons.js";

const SUPABASE_URL = "https://iwsaqcopxhqizduvutdh.supabase.co";
const SUPABASE_KEY = "sb_publishable_LUfYdLWIP1Gc83usTvUsFQ_VTjFmF_c";


const supabaseClient = window.supabase.createClient(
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

let notifToastTimer = null;
function showNotifToast(msg, type = "error") {
    let el = document.getElementById("iwNotifToast");
    if (!el) {
        el = document.createElement("div");
        el.id = "iwNotifToast";
        el.className = "iw-toast-banner";
        document.body.appendChild(el);
    }
    el.className = "iw-toast-banner" + (type === "error" ? " is-error" : type === "success" ? " is-success" : "");
    el.textContent = msg;
    requestAnimationFrame(() => el.classList.add("is-visible"));
    clearTimeout(notifToastTimer);
    notifToastTimer = setTimeout(() => el.classList.remove("is-visible"), 2800);
}

// ===============================
// Back Button
// ===============================

const backBtn =
    document.getElementById("backBtn");

if (backBtn) {
    backBtn.addEventListener("click", function () {
        window.location.href = "home.html";
    });
}


// ===============================
// Time Format
// ===============================

function formatTime(dateString) {

    if (!dateString) {
        return "";
    }

    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        return "";
    }

    const now = new Date();

    const difference =
        Math.floor((now.getTime() - date.getTime()) / 1000);

    if (difference < 0) {
        return "Just now";
    }

    if (difference < 60) {
        return "Just now";
    }

    if (difference < 3600) {
        return Math.floor(difference / 60) + " min ago";
    }

    if (difference < 86400) {
        return Math.floor(difference / 3600) + " hours ago";
    }

    if (difference < 604800) {
        return Math.floor(difference / 86400) + " days ago";
    }

    return date.toLocaleDateString("en-IN");
}


// ===============================
// Get Username
// ===============================

async function getActorProfile(userId) {
    if (!userId) return null;
    return await fetchProfileCached(supabaseClient, userId);
}

async function getUsername(userId) {
    const profile = await getActorProfile(userId);
    return profile?.username || "user";
}

async function markNotificationRead(notificationId) {
    if (!notificationId) return false;
    const { error } = await supabaseClient
        .from("notifications")
        .update({ is_read: true })
        .eq("id", notificationId);
    return !error;
}


// ===============================
// Load Notifications
// ===============================

async function loadNotifications() {

    const notificationsList =
        document.getElementById(
            "notificationsList"
        );

    notificationsList.innerHTML = `
        <div class="loading-message">
            Loading notifications...
        </div>
    `;

    // Current session check
    const {
        data: { session },
        error: sessionError
    } = await supabaseClient.auth.getSession();

    if (sessionError || !session) {

        notificationsList.innerHTML = `
            <div class="empty-message">
                Please login first.
            </div>
        `;

        setTimeout(function () {
            window.location.href = "index.html";
        }, 1200);

        return;
    }

    const {
        data: notifications,
        error
    } = await supabaseClient
        .from("notifications")
        .select(`
            id,
            actor_id,
            type,
            post_id,
            story_id,
            message,
            group_id,
            is_read,
            created_at
        `)
        .eq("user_id", session.user.id)
        .order("created_at", {
            ascending: false
        });

    if (error) {

        console.error(
            "Notifications load error:",
            error
        );

        notificationsList.innerHTML = `
            <div class="empty-message">
                Unable to load notifications right now.
            </div>
        `;

        return;
    }

    notificationsList.innerHTML = "";

    if (
        !notifications ||
        notifications.length === 0
    ) {

        notificationsList.innerHTML = `
            <div class="empty-message" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:36px 16px;">
                <span class="iw-icon-host" style="opacity:0.35;">${getIconSvg("bell", { size: 40 })}</span>
                <span>No notifications yet</span>
            </div>
        `;

        return;
    }

    for (const item of notifications) {

        const actor =
            await getActorProfile(item.actor_id);
        const username =
            actor?.username || "user";

        const notificationItem =
            document.createElement("div");

        notificationItem.className =
            "notification-item";

        const isNavigable =
            item.type === "message" ||
            item.type === "group_message" ||
            item.type === "comment" ||
            item.type === "reply" ||
            item.type === "story_mention" ||
            item.type === "story_like" ||
            item.type === "follow" ||
            item.type === "like";

        if (isNavigable) {

            notificationItem.style.cursor = "pointer";

            notificationItem.addEventListener("click", async function (event) {

                if (
                    event.target.classList.contains("read-button")
                ) {
                    return;
                }

                if (!item.is_read) {
                    item.is_read = true;
                    notificationItem.classList.remove("unread");
                    const readBtn = notificationItem.querySelector(".read-button");
                    if (readBtn) {
                        readBtn.textContent = "Read";
                        readBtn.disabled = true;
                    }
                    await markNotificationRead(item.id);
                }

                if (
                    item.type === "group_message" &&
                    item.group_id
                ) {
                    window.location.href =
                        "chat.html?group=" + encodeURIComponent(item.group_id);

                    return;
                }

                if (item.type === "message" && item.actor_id) {
                    window.location.href =
                        "chat.html?user=" + encodeURIComponent(item.actor_id);

                    return;
                }

                if (item.type === "follow" && item.actor_id) {
                    window.location.href =
                        "profile.html?id=" + encodeURIComponent(item.actor_id);

                    return;
                }

                if (item.type === "like") {
                    if (item.post_id) {
                        window.location.href = "home.html";
                    } else if (item.actor_id) {
                        window.location.href = "profile.html?id=" + encodeURIComponent(item.actor_id);
                    }
                    return;
                }

                if (
                    (
                        item.type === "comment" ||
                        item.type === "reply"
                    ) &&
                    item.post_id
                ) {
                    const { data: targetPost } = await supabaseClient
                        .from("posts")
                        .select("media_type")
                        .eq("id", item.post_id)
                        .maybeSingle();

                    if (targetPost?.media_type === "video") {
                        window.location.href =
                            "reels.html?post_id=" +
                            encodeURIComponent(item.post_id);
                    } else {
                        window.location.href = "home.html";
                    }

                    return;
                }

                if (
                    item.type === "story_mention" &&
                    item.story_id
                ) {
                    window.location.href =
                        "home.html?story_id=" +
                        encodeURIComponent(item.story_id) +
                        "&mention=1";

                    return;
                }

                if (
                    item.type === "story_like" &&
                    item.story_id
                ) {
                    window.location.href =
                        "home.html?story_id=" +
                        encodeURIComponent(item.story_id) +
                        "&like=1";

                    return;
                }

            });

        }

        if (!item.is_read) {
            notificationItem.classList.add("unread");
        }

        notificationItem.innerHTML = `
            <div class="notification-avatar" data-avatar-user-id="${escapeHTML(item.actor_id || "")}"></div>

            <div class="notification-content">
                <p>
                    <strong>${escapeHTML(username)}</strong>
                    ${escapeHTML(item.message || "")}
                </p>

                <span class="notification-time">
                    ${escapeHTML(formatTime(item.created_at))}
                </span>
            </div>

            <button
                class="read-button"
                data-id="${escapeHTML(item.id)}"
                ${item.is_read ? "disabled" : ""}
            >
                ${item.is_read ? "Read" : "Mark read"}
            </button>
        `;

        const notifAvatar = notificationItem.querySelector(".notification-avatar");
        if (notifAvatar) {
            renderAvatar(notifAvatar, actor, { size: "md", interactive: true, userId: item.actor_id });
        }

        notificationsList.appendChild(
            notificationItem
        );
    }
}


// ===============================
// Mark Notification As Read
// ===============================

document.addEventListener(
    "click",
    async function (event) {

        if (
            !event.target.classList.contains(
                "read-button"
            )
        ) {
            return;
        }

        const button =
            event.target;

        const notificationId =
            button.getAttribute("data-id");

        const {
            error
        } = await supabaseClient
            .from("notifications")
            .update({
                is_read: true
            })
            .eq("id", notificationId);

        if (error) {

            console.error(
                "Mark read error:",
                error
            );

            showNotifToast("Could not mark notification as read.");

            return;
        }

        button.textContent = "Read";
        button.disabled = true;

        const item =
            button.closest(".notification-item");

        if (item) {
            item.classList.remove("unread");
        }
    }
);

// ===============================
// Realtime Notifications
// ===============================

async function subscribeToNotifications() {

    const {
        data: { session }
    } = await supabaseClient.auth.getSession();

    if (!session) {
        return;
    }

    supabaseClient
        .channel("notifications-" + session.user.id)

        .on(
            "postgres_changes",
            {
                event: "INSERT",
                schema: "public",
                table: "notifications",
                filter: "user_id=eq." + session.user.id
            },
            async function (payload) {

                console.log(
                    "New notification:",
                    payload.new
                );

                await loadNotifications();
            }
        )

        .subscribe(function (status) {

            console.log(
                "Notification Realtime:",
                status
            );

        });
}

// ===============================
// Start
// ===============================

loadNotifications();
subscribeToNotifications();
