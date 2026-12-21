// ==========================================================================
// INWARE - USER PROFILE & SETTINGS CONTROLLER
// Liquid Glass Spatial Navigation, Dynamic Profile Completion & Settings Hub
// ==========================================================================

import {
    renderAvatar as centralRenderAvatar,
    getAvatarUrl as centralGetAvatarUrl,
    getCustomAvatar,
    openAvatarPicker,
    updateAvatarDisplay,
    initAvatarRemoteSync,
    syncCurrentUserAvatar,
    resolveUserAvatar,
    resolveAvatarsForUsers,
    uploadCustomAvatarFile
} from "./avatar.js";
import { getIconSvg } from "./icons.js";

const SUPABASE_URL = "https://iwsaqcopxhqizduvutdh.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_LUfYdLWIP1Gc83usTvUsFQ_VTjFmF_c";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

initAvatarRemoteSync(supabaseClient);

let isOwnProfileView = false;
let viewedProfile = null;
let loggedInUserId = null;
let viewedProfileId = null;
let activeSubview = "profile";
let connectionProfiles = [];
let isFollowingViewedProfile = false;
let activeConnectionsType = "followers";
let activeTab = "grid";

// DOM Elements
const profileAvatar = document.getElementById("profileAvatar");
const profileUsername = document.getElementById("profileUsername");
const profileName = document.getElementById("profileName");
const profileBio = document.getElementById("profileBio");

const postsCount = document.getElementById("postsCount");
const followersCount = document.getElementById("followersCount");
const followingCount = document.getElementById("followingCount");

const backBtn = document.getElementById("backBtn");
const profileCreateBtn = document.getElementById("profileCreateBtn");
const profileHeaderLock = document.getElementById("profileHeaderLock");
const profileHeaderChevron = document.getElementById("profileHeaderChevron");
const profileNotificationBtn = document.getElementById("profileNotificationBtn");
const profileUnreadBadge = document.getElementById("profileUnreadBadge");
const profileHamburgerBtn = document.getElementById("profileHamburgerBtn");
const adminPanelBtn = document.getElementById("adminPanelBtn");
const logoutBtn = document.getElementById("logoutBtn");
const profileOptionsBtn = document.getElementById("profileOptionsBtn");
const profileOptionsMenu = document.getElementById("profileOptionsMenu");

const profileView = document.getElementById("profileView");
const editProfileView = document.getElementById("editProfileView");
const connectionsView = document.getElementById("connectionsView");
const profileAction = document.getElementById("profileAction");
const avatarUploadBtn = document.getElementById("avatarUploadBtn");
const avatarFileInput = document.getElementById("avatarFileInput");
const profileToast = document.getElementById("profileToast");
const editProfileForm = document.getElementById("editProfileForm");
const connectionsSearchInput = document.getElementById("connectionsSearchInput");
const connectionsList = document.getElementById("connectionsList");

// Tabs & Empty States
const tabBtnGrid = document.getElementById("tabBtnGrid");
const tabBtnReposts = document.getElementById("tabBtnReposts");
const tabBtnTagged = document.getElementById("tabBtnTagged");
const tabsActiveIndicator = document.getElementById("tabsActiveIndicator");
const tabContentGrid = document.getElementById("tabContentGrid");
const tabContentReposts = document.getElementById("tabContentReposts");
const tabContentTagged = document.getElementById("tabContentTagged");
const emptyPostsPrompt = document.getElementById("emptyPostsPrompt");
const createFirstPostBtn = document.getElementById("createFirstPostBtn");

// Settings Elements
const settingsView = document.getElementById("settingsView");
const settingsBackBtn = document.getElementById("settingsBackBtn");
const settingsSearchInput = document.getElementById("settingsSearchInput");
const settingsDetailView = document.getElementById("settingsDetailView");
const settingsDetailBackBtn = document.getElementById("settingsDetailBackBtn");
const settingsDetailTitle = document.getElementById("settingsDetailTitle");
const settingsDetailContent = document.getElementById("settingsDetailContent");
const settingsLogoutRow = document.getElementById("settingsLogoutRow");

// Profile completion section
const profileCompletionSection = document.getElementById("profileCompletionSection");
const completionProgressText = document.getElementById("completionProgressText");
const completionCards = document.getElementById("completionCards");

function getAvatarUrl(value) {
    return centralGetAvatarUrl(value);
}

function renderAvatar(element, profile, options = {}) {
    return centralRenderAvatar(element, profile, options);
}

function showProfileToast(message) {
    if (!profileToast) return;
    profileToast.textContent = message;
    profileToast.classList.add("is-visible");
    clearTimeout(showProfileToast.timer);
    showProfileToast.timer = setTimeout(() => {
        profileToast.classList.remove("is-visible");
    }, 2400);
}

function showProfileConfirm({ title = "Confirm", message = "", confirmText = "Confirm", cancelText = "Cancel", danger = false } = {}) {
    return new Promise((resolve) => {
        const backdrop = document.createElement("div");
        backdrop.className = "iw-confirm-backdrop";
        backdrop.setAttribute("role", "dialog");
        backdrop.setAttribute("aria-modal", "true");

        const modal = document.createElement("div");
        modal.className = "iw-confirm-modal";

        const heading = document.createElement("h3");
        heading.textContent = title;

        const body = document.createElement("p");
        body.textContent = message;

        const actions = document.createElement("div");
        actions.className = "iw-confirm-actions";

        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "iw-confirm-cancel";
        cancelBtn.textContent = cancelText;

        const okBtn = document.createElement("button");
        okBtn.type = "button";
        okBtn.className = danger ? "iw-confirm-ok is-danger" : "iw-confirm-ok";
        okBtn.textContent = confirmText;

        let settled = false;
        const finish = (result) => {
            if (settled) return;
            settled = true;
            document.removeEventListener("keydown", onKeyDown);
            backdrop.remove();
            resolve(result);
        };

        const onKeyDown = (e) => {
            if (e.key === "Escape") finish(false);
        };

        cancelBtn.addEventListener("click", () => finish(false));
        okBtn.addEventListener("click", () => finish(true));
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) finish(false);
        });
        document.addEventListener("keydown", onKeyDown);

        actions.append(cancelBtn, okBtn);
        modal.append(heading, body, actions);
        backdrop.appendChild(modal);
        document.body.appendChild(backdrop);
        cancelBtn.focus();
    });
}

function setSubview(view) {
    activeSubview = view;
    profileView.hidden = view !== "profile";
    editProfileView.hidden = view !== "edit";
    connectionsView.hidden = view !== "connections";

    const title = document.getElementById("profileHeaderTitle");

    if (view === "profile") {
        if (title) {
            title.textContent = viewedProfile?.username ? `@${viewedProfile.username}` : "Profile";
        }
        if (isOwnProfileView) {
            if (backBtn) backBtn.style.display = "none";
            if (profileCreateBtn) profileCreateBtn.style.display = "flex";
            if (profileHeaderLock) profileHeaderLock.style.display = "inline-flex";
            if (profileHeaderChevron) profileHeaderChevron.style.display = "inline-flex";
            if (profileNotificationBtn) profileNotificationBtn.style.display = "flex";
            if (profileHamburgerBtn) profileHamburgerBtn.style.display = "flex";
            if (profileOptionsBtn) profileOptionsBtn.style.display = "none";
        } else {
            if (backBtn) backBtn.style.display = "flex";
            if (profileCreateBtn) profileCreateBtn.style.display = "none";
            if (profileHeaderLock) profileHeaderLock.style.display = "none";
            if (profileHeaderChevron) profileHeaderChevron.style.display = "none";
            if (profileNotificationBtn) profileNotificationBtn.style.display = "none";
            if (profileHamburgerBtn) profileHamburgerBtn.style.display = "none";
            if (profileOptionsBtn) profileOptionsBtn.style.display = "flex";
        }
    } else {
        // Subviews (edit, connections)
        if (backBtn) backBtn.style.display = "flex";
        if (profileCreateBtn) profileCreateBtn.style.display = "none";
        if (profileHeaderLock) profileHeaderLock.style.display = "none";
        if (profileHeaderChevron) profileHeaderChevron.style.display = "none";
        if (profileNotificationBtn) profileNotificationBtn.style.display = "none";
        if (profileHamburgerBtn) profileHamburgerBtn.style.display = "none";
        if (profileOptionsBtn) profileOptionsBtn.style.display = "none";

        if (title) {
            title.textContent = view === "edit"
                ? "Edit Profile"
                : (activeConnectionsType === "following" ? "Following" : "Followers");
        }
    }
}

function renderProfileActions() {
    if (!profileAction || !viewedProfile) return;
    profileAction.replaceChildren();

    if (isOwnProfileView) {
        // Edit Profile Button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "secondary-action";
        editButton.textContent = "Edit Profile";
        editButton.addEventListener("click", openEditProfile);

        // Share Profile Button
        const shareButton = document.createElement("button");
        shareButton.type = "button";
        shareButton.className = "secondary-action";
        shareButton.textContent = "Share Profile";
        shareButton.addEventListener("click", shareProfile);

        // Add Friends Button (with user-plus icon, linking to search.html)
        const addFriendsButton = document.createElement("button");
        addFriendsButton.type = "button";
        addFriendsButton.className = "secondary-action action-add-friends";
        addFriendsButton.title = "Discover people";
        addFriendsButton.setAttribute("aria-label", "Discover people");
        addFriendsButton.innerHTML = getIconSvg("user-plus", { size: 19 });
        addFriendsButton.addEventListener("click", () => {
            window.location.href = "search.html";
        });

        profileAction.append(editButton, shareButton, addFriendsButton);
        return;
    }

    // Other profile actions: Follow & Message
    const followAction = document.createElement("button");
    followAction.id = "followBtn";
    followAction.className = isFollowingViewedProfile ? "secondary-action" : "primary-action";
    followAction.textContent = isFollowingViewedProfile ? "Following" : "Follow";
    followAction.addEventListener("click", toggleFollow);

    const messageButton = document.createElement("button");
    messageButton.type = "button";
    messageButton.className = "secondary-action";
    messageButton.textContent = "Message";
    messageButton.addEventListener("click", openDirectChat);

    profileAction.append(followAction, messageButton);
}

// ==========================================================================
// PROFILE COMPLETION CAROUSEL
// ==========================================================================
function renderProfileCompletion() {
    if (!profileCompletionSection || !completionCards) return;

    if (!isOwnProfileView || !viewedProfile) {
        profileCompletionSection.style.display = "none";
        return;
    }

    const hasName = Boolean(viewedProfile.name && viewedProfile.name.trim().length > 0);
    const hasPhoto = Boolean(
        (viewedProfile.id && getCustomAvatar(viewedProfile.id)) ||
        (viewedProfile.avatar_idx !== null &&
        viewedProfile.avatar_idx !== undefined &&
        String(viewedProfile.avatar_idx).trim().length > 0)
    );
    const hasBio = Boolean(viewedProfile.bio && viewedProfile.bio.trim().length > 0);

    const tasks = [
        {
            id: "name",
            title: "Add your name",
            desc: "Help friends identify you with your real name.",
            isComplete: hasName,
            btnText: "Add name",
            icon: "user",
            action: openEditProfile
        },
        {
            id: "photo",
            title: "Add profile picture",
            desc: "Personalize your account with a photo or avatar.",
            isComplete: hasPhoto,
            btnText: "Add photo",
            icon: "camera",
            action: triggerAvatarSelection
        },
        {
            id: "bio",
            title: "Add bio",
            desc: "Tell the community about yourself and your passions.",
            isComplete: hasBio,
            btnText: "Add bio",
            icon: "edit",
            action: openEditProfile
        }
    ];

    const completedCount = tasks.filter(t => t.isComplete).length;
    if (completionProgressText) {
        completionProgressText.textContent = `${completedCount} of 3 complete`;
    }

    completionCards.replaceChildren();

    tasks.forEach(task => {
        const card = document.createElement("div");
        card.className = `completion-card${task.isComplete ? " is-complete" : ""}`;

        const iconWrap = document.createElement("div");
        iconWrap.className = "completion-card-icon-wrap";
        iconWrap.innerHTML = task.isComplete
            ? getIconSvg("check", { size: 22 })
            : getIconSvg(task.icon, { size: 20 });

        const heading = document.createElement("h5");
        heading.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.desc;

        const actionBtn = document.createElement("button");
        actionBtn.type = "button";
        actionBtn.className = "completion-card-btn";
        if (task.isComplete) {
            actionBtn.textContent = "Completed";
            actionBtn.disabled = true;
        } else {
            actionBtn.textContent = task.btnText;
            actionBtn.addEventListener("click", task.action);
        }

        card.append(iconWrap, heading, description, actionBtn);
        completionCards.appendChild(card);
    });

    profileCompletionSection.style.display = "block";
}

// ==========================================================================
// PROFILE TABS
// ==========================================================================
function setupProfileTabs() {
    function switchTab(tab) {
        activeTab = tab;
        tabBtnGrid?.classList.toggle("is-active", tab === "grid");
        tabBtnReposts?.classList.toggle("is-active", tab === "reposts");
        tabBtnTagged?.classList.toggle("is-active", tab === "tagged");

        if (tabsActiveIndicator) {
            const offsets = { grid: "0%", reposts: "100%", tagged: "200%" };
            tabsActiveIndicator.style.transform = `translateX(${offsets[tab] || "0%"})`;
        }

        if (tabContentGrid) tabContentGrid.style.display = tab === "grid" ? "block" : "none";
        if (tabContentReposts) tabContentReposts.style.display = tab === "reposts" ? "block" : "none";
        if (tabContentTagged) tabContentTagged.style.display = tab === "tagged" ? "block" : "none";
    }

    tabBtnGrid?.addEventListener("click", () => switchTab("grid"));
    tabBtnReposts?.addEventListener("click", () => switchTab("reposts"));
    tabBtnTagged?.addEventListener("click", () => switchTab("tagged"));

    createFirstPostBtn?.addEventListener("click", () => {
        window.location.href = "home.html";
    });
}

// ==========================================================================
// LOAD PROFILE & NOTIFICATION BADGE
// ==========================================================================
async function loadProfile() {
    const {
        data: { session },
        error: sessionError
    } = await supabaseClient.auth.getSession();

    if (sessionError || !session) {
        window.location.href = "index.html";
        return;
    }

    loggedInUserId = session.user.id;
    const urlParams = new URLSearchParams(window.location.search);
    const requestedUserId = urlParams.get("id");
    viewedProfileId = requestedUserId || loggedInUserId;
    isOwnProfileView = viewedProfileId === loggedInUserId;

    const { data: profile, error: profileError } = await supabaseClient
        .from("profiles")
        .select("id, username, name, bio, avatar_idx, is_admin")
        .eq("id", viewedProfileId)
        .maybeSingle();

    if (profileError || !profile) {
        console.error("Profile error:", profileError);
        profileName.textContent = "Profile could not be loaded";
        return;
    }

    viewedProfile = profile;
    profileUsername.textContent = profile.username ? `@${profile.username}` : "@user";
    profileName.textContent = profile.name || profile.username || "Inware user";
    profileBio.textContent = profile.bio || "";
    profileBio.hidden = !profile.bio;

    // Fetch authoritative cross-device custom DP before final paint
    if (isOwnProfileView) {
        await syncCurrentUserAvatar(supabaseClient, { force: true });
    } else {
        await resolveUserAvatar(supabaseClient, viewedProfileId, { force: true });
    }
    renderAvatar(profileAvatar, profile, { skipRemoteResolve: true });

    if (avatarUploadBtn) {
        avatarUploadBtn.hidden = !isOwnProfileView;
    }

    if (isOwnProfileView) {
        profileAvatar.style.cursor = "pointer";
        profileAvatar.title = "Click to change avatar";

        // Query real unread notifications count
        try {
            const { count, error: notifErr } = await supabaseClient
                .from("notifications")
                .select("id", { count: "exact", head: true })
                .eq("user_id", loggedInUserId)
                .eq("is_read", false);

            if (!notifErr && profileUnreadBadge) {
                if (count && count > 0) {
                    profileUnreadBadge.textContent = count > 99 ? "99+" : String(count);
                    profileUnreadBadge.style.display = "flex";
                } else {
                    profileUnreadBadge.style.display = "none";
                }
            }
        } catch (err) {
            console.warn("Unable to fetch notification unread badge:", err);
        }
    } else {
        profileAvatar.style.cursor = "default";
        profileAvatar.removeAttribute("title");
    }

    if (adminPanelBtn) {
        adminPanelBtn.style.display =
            isOwnProfileView && profile.is_admin === true ? "flex" : "none";
    }

    // Followers, Following, Posts Count & Content
    const [followersResult, followingResult, postsResult] = await Promise.all([
        supabaseClient.from("follows").select("follower_id", { count: "exact", head: true }).eq("following_id", viewedProfileId),
        supabaseClient.from("follows").select("following_id", { count: "exact", head: true }).eq("follower_id", viewedProfileId),
        supabaseClient.from("posts").select("id, user_id, image_url, media_type, caption, created_at").eq("user_id", viewedProfileId).order("created_at", { ascending: false })
    ]);

    if (followersResult.error) console.error("Followers count error:", followersResult.error);
    if (followingResult.error) console.error("Following count error:", followingResult.error);
    followersCount.textContent = followersResult.count || 0;
    followingCount.textContent = followingResult.count || 0;

    if (postsResult.error) {
        console.error("Profile posts error:", postsResult.error);
        postsCount.textContent = "0";
        document.getElementById("userPosts").innerHTML = `<div class="empty-posts">Unable to load posts.</div>`;
    } else {
        const posts = postsResult.data || [];
        postsCount.textContent = posts.length;
        renderProfilePosts(posts);
    }

    if (!isOwnProfileView) {
        const { data: existingFollow, error: followCheckError } = await supabaseClient
            .from("follows")
            .select("follower_id")
            .eq("follower_id", loggedInUserId)
            .eq("following_id", viewedProfileId)
            .maybeSingle();
        if (followCheckError) console.error("Follow check error:", followCheckError);
        isFollowingViewedProfile = Boolean(existingFollow);
    }

    renderProfileActions();
    renderProfileCompletion();

    const requestedView = urlParams.get("view");
    if (requestedView === "followers" || requestedView === "following") {
        activeConnectionsType = requestedView;
        setSubview("connections");
        await loadConnections(requestedView);
    } else {
        setSubview("profile");
    }
}

function renderProfilePosts(posts) {
    const grid = document.getElementById("userPosts");
    if (!grid) return;
    grid.replaceChildren();

    if (posts.length === 0) {
        if (emptyPostsPrompt) {
            emptyPostsPrompt.style.display = "flex";
        }
        return;
    }

    if (emptyPostsPrompt) {
        emptyPostsPrompt.style.display = "none";
    }

    posts.forEach(post => {
        const isMediaPost = Boolean(post.image_url);
        const tile = document.createElement(isMediaPost ? "a" : "button");
        tile.className = isMediaPost ? "post-item" : "post-item post-item-text";
        if (isMediaPost) {
            tile.href = post.image_url;
            tile.target = "_blank";
            tile.rel = "noopener noreferrer";
            tile.setAttribute("aria-label", post.media_type === "video" ? "Open video post" : "Open image post");
        } else {
            tile.type = "button";
            tile.setAttribute("aria-label", "View post in feed");
            tile.addEventListener("click", () => {
                window.location.href = "home.html";
            });
        }

        if (post.image_url && post.media_type === "video") {
            const video = document.createElement("video");
            video.src = post.image_url;
            video.muted = true;
            video.playsInline = true;
            video.preload = "metadata";
            tile.appendChild(video);
            const indicator = document.createElement("span");
            indicator.className = "post-video-indicator";
            indicator.textContent = "▶";
            tile.appendChild(indicator);
        } else if (post.image_url) {
            const image = document.createElement("img");
            image.src = post.image_url;
            image.alt = post.caption || "Post";
            image.loading = "lazy";
            tile.appendChild(image);
        } else {
            tile.textContent = post.caption || "Post";
        }
        grid.appendChild(tile);
    });
}

async function toggleFollow() {
    const button = document.getElementById("followBtn");
    if (!button || isOwnProfileView || !viewedProfileId) return;
    button.disabled = true;
    const isFollowing = isFollowingViewedProfile;
    const result = isFollowing
        ? await supabaseClient.from("follows").delete().eq("follower_id", loggedInUserId).eq("following_id", viewedProfileId)
        : await supabaseClient.from("follows").insert({ follower_id: loggedInUserId, following_id: viewedProfileId });

    if (result.error) {
        console.error("Follow update error:", result.error);
        showProfileToast("Unable to update follow status.");
        button.disabled = false;
        return;
    }

    isFollowingViewedProfile = !isFollowing;
    button.textContent = isFollowingViewedProfile ? "Following" : "Follow";
    button.className = isFollowingViewedProfile ? "secondary-action" : "primary-action";
    followersCount.textContent = Math.max(0, Number(followersCount.textContent) + (isFollowing ? -1 : 1));
    button.disabled = false;
}

async function canMessageProfile() {
    const [outgoing, incoming, targetProfile] = await Promise.all([
        supabaseClient.from("follows").select("follower_id").eq("follower_id", loggedInUserId).eq("following_id", viewedProfileId).maybeSingle(),
        supabaseClient.from("follows").select("follower_id").eq("follower_id", viewedProfileId).eq("following_id", loggedInUserId).maybeSingle(),
        supabaseClient.from("profiles").select("id, is_blocked").eq("id", viewedProfileId).maybeSingle()
    ]);
    if (outgoing.error || incoming.error || targetProfile.error || !targetProfile.data || targetProfile.data.is_blocked === true) return false;
    return Boolean(outgoing.data || incoming.data);
}

async function openDirectChat() {
    if (!await canMessageProfile()) {
        showProfileToast("You can only message people you are connected with.");
        return;
    }
    window.location.href = `chat.html?user=${encodeURIComponent(viewedProfileId)}`;
}

function openEditProfile() {
    if (!isOwnProfileView || !viewedProfile) return;
    document.getElementById("editNameInput").value = viewedProfile.name || "";
    document.getElementById("editUsernameInput").value = viewedProfile.username || "";
    document.getElementById("editBioInput").value = viewedProfile.bio || "";
    renderAvatar(document.getElementById("editProfileAvatar"), viewedProfile);
    document.getElementById("editProfileMessage").textContent = "";
    setSubview("edit");
}

async function saveProfile(event) {
    event.preventDefault();
    if (!isOwnProfileView || !viewedProfile || viewedProfile.id !== loggedInUserId) return;

    const name = document.getElementById("editNameInput").value.trim();
    const username = document.getElementById("editUsernameInput").value.trim();
    const bio = document.getElementById("editBioInput").value.trim();
    const message = document.getElementById("editProfileMessage");
    const saveButton = document.getElementById("saveProfileBtn");

    if (!/^[a-zA-Z0-9._]{3,30}$/.test(username)) {
        message.textContent = "Username must be 3-30 characters using letters, numbers, dots, or underscores.";
        message.classList.remove("success");
        return;
    }

    if (username.toLowerCase() !== (viewedProfile.username || "").toLowerCase()) {
        const { data: duplicate, error: usernameError } = await supabaseClient
            .from("profiles")
            .select("id")
            .eq("username", username)
            .neq("id", loggedInUserId)
            .limit(1);
        if (usernameError) {
            message.textContent = "Unable to validate username. Please try again.";
            message.classList.remove("success");
            return;
        }
        if (duplicate?.length) {
            message.textContent = "That username is already in use.";
            message.classList.remove("success");
            return;
        }
    }

    saveButton.disabled = true;
    message.textContent = "Saving...";
    message.classList.remove("success");
    const { data, error } = await supabaseClient
        .from("profiles")
        .update({ name, username, bio })
        .eq("id", loggedInUserId)
        .select("id, username, name, bio, avatar_idx, is_admin")
        .single();
    saveButton.disabled = false;

    if (error || !data) {
        console.error("Save profile error:", error);
        message.textContent = error?.message || "Unable to save profile.";
        return;
    }

    viewedProfile = data;
    profileUsername.textContent = data.username ? `@${data.username}` : "@user";
    profileName.textContent = data.name || data.username || "Inware user";
    profileBio.textContent = data.bio || "";
    profileBio.hidden = !data.bio;
    renderAvatar(profileAvatar, data);
    renderAvatar(document.getElementById("editProfileAvatar"), data);
    document.getElementById("profileHeaderTitle").textContent = data.username ? `@${data.username}` : "Profile";
    message.textContent = "Profile saved.";
    message.classList.add("success");
    renderProfileActions();
    renderProfileCompletion();
    showProfileToast("Profile updated");
    setTimeout(() => setSubview("profile"), 450);
}

async function uploadProfileAvatar(file) {
    if (!isOwnProfileView || !viewedProfile || viewedProfile.id !== loggedInUserId || !file) return;
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
        showProfileToast("Choose a JPG, PNG, WEBP, or GIF image.");
        return;
    }
    if (file.size > 8 * 1024 * 1024) {
        showProfileToast("Profile pictures must be 8 MB or smaller.");
        return;
    }

    avatarUploadBtn.disabled = true;
    let uploadResult;
    try {
        uploadResult = await uploadCustomAvatarFile(supabaseClient, loggedInUserId, file);
    } catch (uploadError) {
        console.error("Avatar upload error:", uploadError);
        avatarUploadBtn.disabled = false;
        showProfileToast(uploadError?.message || "Unable to upload profile picture.");
        return;
    }

    const safeNumericIdx = typeof viewedProfile?.avatar_idx === "number" ? viewedProfile.avatar_idx : 0;
    const { data, error } = await supabaseClient
        .from("profiles")
        .update({ avatar_idx: safeNumericIdx })
        .eq("id", loggedInUserId)
        .select("id, username, name, bio, avatar_idx, is_admin")
        .single();
    avatarUploadBtn.disabled = false;

    if (error || !data) {
        console.error("Avatar profile update error:", error);
        showProfileToast("Upload finished, but the profile picture could not be saved.");
        return;
    }

    // Preserve numeric avatar_idx on viewedProfile; custom DP URL lives in avatar sync store
    viewedProfile = data;
    updateAvatarDisplay(loggedInUserId, {
        avatar_idx: data.avatar_idx,
        custom_avatar_url: uploadResult.publicUrl
    });
    renderAvatar(profileAvatar, viewedProfile, { skipRemoteResolve: true });
    renderAvatar(document.getElementById("editProfileAvatar"), viewedProfile, { skipRemoteResolve: true });
    renderProfileCompletion();
    showProfileToast("Profile picture updated");
}

async function shareProfile() {
    if (!viewedProfile) return;
    const url = `${window.location.origin}${window.location.pathname}?id=${encodeURIComponent(viewedProfile.id)}`;
    try {
        if (navigator.share) {
            await navigator.share({ title: `@${viewedProfile.username}`, url });
            return;
        }
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(url);
        } else {
            const copyField = document.createElement("textarea");
            copyField.value = url;
            copyField.style.position = "fixed";
            copyField.style.opacity = "0";
            document.body.appendChild(copyField);
            copyField.select();
            const copied = document.execCommand("copy");
            copyField.remove();
            if (!copied) throw new Error("Clipboard copy unavailable");
        }
        showProfileToast("Profile link copied");
    } catch (error) {
        if (error.name !== "AbortError") showProfileToast("Unable to share profile link.");
    }
}

async function loadConnections(type) {
    if (!viewedProfileId || !connectionsList) return;
    connectionsList.innerHTML = `<div class="empty-posts">Loading...</div>`;
    const isFollowingList = type === "following";
    const profileField = isFollowingList ? "following_id" : "follower_id";
    const { data: relations, error } = await supabaseClient
        .from("follows")
        .select(profileField)
        .eq(isFollowingList ? "follower_id" : "following_id", viewedProfileId);

    if (error) {
        console.error("Connections load error:", error);
        connectionsList.innerHTML = `<div class="empty-posts">Unable to load ${type}.</div>`;
        return;
    }

    const ids = [...new Set((relations || []).map(row => row[profileField]).filter(Boolean))];
    if (!ids.length) {
        connectionsList.innerHTML = `<div class="empty-posts">No ${type} yet.</div>`;
        connectionProfiles = [];
        return;
    }

    const { data: profiles, error: profilesError } = await supabaseClient
        .from("profiles")
        .select("id, username, name, avatar_idx")
        .in("id", ids)
        .order("username", { ascending: true });
    if (profilesError) {
        console.error("Connection profiles error:", profilesError);
        connectionsList.innerHTML = `<div class="empty-posts">Unable to load ${type}.</div>`;
        return;
    }
    connectionProfiles = profiles || [];
    resolveAvatarsForUsers(supabaseClient, ids).catch(() => {});
    renderConnections();
}

function renderConnections() {
    if (!connectionsList) return;
    const query = (connectionsSearchInput?.value || "").trim().toLowerCase();
    const matches = connectionProfiles.filter(profile =>
        (profile.name || "").toLowerCase().includes(query) ||
        (profile.username || "").toLowerCase().includes(query)
    );
    connectionsList.replaceChildren();
    if (!matches.length) {
        const empty = document.createElement("div");
        empty.className = "empty-posts";
        empty.textContent = query ? "No people match your search." : "No connections found.";
        connectionsList.appendChild(empty);
        return;
    }

    matches.forEach(profile => {
        const row = document.createElement("div");
        row.className = "connection-row";
        const openButton = document.createElement("button");
        openButton.type = "button";
        openButton.className = "connection-open";
        const avatar = document.createElement("span");
        avatar.className = "connection-avatar";
        renderAvatar(avatar, profile);
        const identity = document.createElement("span");
        identity.className = "connection-identity";
        const name = document.createElement("strong");
        name.textContent = profile.name || profile.username || "Inware user";
        const username = document.createElement("small");
        username.textContent = profile.username ? `@${profile.username}` : "@user";
        identity.append(name, username);
        openButton.append(avatar, identity);
        openButton.addEventListener("click", () => {
            const returnTo = `${window.location.pathname}${window.location.search}`;
            window.location.href = `profile.html?id=${encodeURIComponent(profile.id)}&returnTo=${encodeURIComponent(returnTo)}`;
        });
        row.appendChild(openButton);

        if (profile.id !== loggedInUserId) {
            const stateButton = document.createElement("button");
            stateButton.type = "button";
            stateButton.className = "connection-follow-btn";
            stateButton.textContent = "Follow";
            stateButton.addEventListener("click", async () => {
                stateButton.disabled = true;
                const { data: relation } = await supabaseClient.from("follows")
                    .select("follower_id").eq("follower_id", loggedInUserId).eq("following_id", profile.id).maybeSingle();
                if (relation) {
                    const { error: deleteError } = await supabaseClient.from("follows")
                        .delete().eq("follower_id", loggedInUserId).eq("following_id", profile.id);
                    if (!deleteError) stateButton.textContent = "Follow";
                } else {
                    const { error: insertError } = await supabaseClient.from("follows")
                        .insert({ follower_id: loggedInUserId, following_id: profile.id });
                    if (!insertError) stateButton.textContent = "Following";
                }
                stateButton.disabled = false;
            });
            row.appendChild(stateButton);
            supabaseClient.from("follows").select("follower_id")
                .eq("follower_id", loggedInUserId).eq("following_id", profile.id).maybeSingle()
                .then(({ data }) => { stateButton.textContent = data ? "Following" : "Follow"; });
        }
        connectionsList.appendChild(row);
    });
}

function openConnections(type) {
    if (!viewedProfileId) return;
    activeConnectionsType = type;
    const params = new URLSearchParams(window.location.search);
    params.set("id", viewedProfileId);
    params.set("view", type);
    history.pushState({ profileSubview: "connections", type }, "", `${window.location.pathname}?${params}`);
    setSubview("connections");
    loadConnections(type);
}

function profileBack() {
    if (activeSubview !== "profile") {
        if (history.state?.profileSubview) {
            history.back();
        } else {
            setSubview("profile");
        }
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const returnTo = params.get("returnTo");
    if (
        returnTo &&
        !returnTo.startsWith("//") &&
        /(?:^|\/)(?:profile|home)\.html(?:\?|$)/.test(returnTo)
    ) {
        window.location.href = returnTo;
    } else {
        window.location.href = "home.html";
    }
}

function triggerAvatarSelection() {
    if (!isOwnProfileView || !viewedProfile) return;
    openAvatarPicker({
        profile: viewedProfile,
        supabaseClient,
        onUpdated: (updated) => {
            viewedProfile = updated;
            renderAvatar(profileAvatar, updated);
            renderAvatar(document.getElementById("editProfileAvatar"), updated);
            renderProfileCompletion();
            showProfileToast("Profile picture updated");
        }
    });
}

// ==========================================================================
// SETTINGS & ACTIVITY CONTROLLER
// ==========================================================================
function setupSettingsDrawer() {
    function openSettings() {
        if (!settingsView) return;
        settingsView.hidden = false;
        settingsView.setAttribute("aria-hidden", "false");
        requestAnimationFrame(() => {
            settingsView.classList.add("is-open");
        });
        history.pushState({ subview: "settings" }, "", "#settings");
    }

    function closeSettings() {
        if (!settingsView) return;
        settingsView.classList.remove("is-open");
        setTimeout(() => {
            settingsView.hidden = true;
            settingsView.setAttribute("aria-hidden", "true");
        }, 260);
    }

    function openSettingsDetail(action, title) {
        if (!settingsDetailView || !settingsDetailTitle || !settingsDetailContent) return;
        settingsDetailTitle.textContent = title;
        settingsDetailContent.replaceChildren();

        const content = generateDetailContent(action, title);
        settingsDetailContent.appendChild(content);

        settingsDetailView.hidden = false;
        settingsDetailView.setAttribute("aria-hidden", "false");
        requestAnimationFrame(() => {
            settingsDetailView.classList.add("is-open");
        });
        history.pushState({ subview: "settings-detail", action }, "", `#settings-${action}`);
    }

    function closeSettingsDetail() {
        if (!settingsDetailView) return;
        settingsDetailView.classList.remove("is-open");
        setTimeout(() => {
            settingsDetailView.hidden = true;
            settingsDetailView.setAttribute("aria-hidden", "true");
        }, 260);
    }

    function generateDetailContent(action, title) {
        const wrap = document.createElement("div");
        wrap.className = "detail-card";

        const heading = document.createElement("h3");
        heading.textContent = title;
        wrap.appendChild(heading);

        switch (action) {
            case "account-center": {
                const desc = document.createElement("p");
                desc.textContent = "Manage your connected experiences, security credentials and account settings across Inware.";
                const info = document.createElement("div");
                info.className = "profile-field";
                const infoLabel = document.createElement("strong");
                infoLabel.textContent = "Username:";
                const infoVal = document.createElement("span");
                infoVal.textContent = `@${viewedProfile?.username || "user"}`;
                info.append(infoLabel, infoVal);
                wrap.append(desc, info);
                break;
            }
            case "saved-posts": {
                const desc = document.createElement("p");
                desc.textContent = "Only you can see what you've saved. Bookmark posts and reels from your feed to view them here later.";
                const savedKey = loggedInUserId ? `inware_saved_posts_${loggedInUserId}` : null;
                let savedList = [];
                if (savedKey) {
                    try {
                        const raw = JSON.parse(localStorage.getItem(savedKey) || "[]");
                        if (Array.isArray(raw)) savedList = raw;
                    } catch {
                        savedList = [];
                    }
                }
                const listHost = document.createElement("div");
                listHost.className = "saved-posts-list";

                const renderSavedItems = () => {
                    listHost.replaceChildren();
                    if (savedList.length === 0) {
                        const empty = document.createElement("div");
                        empty.className = "empty-posts";
                        empty.textContent = "No saved posts yet.";
                        listHost.appendChild(empty);
                        return;
                    }
                    savedList.forEach(item => {
                        const card = document.createElement("div");
                        card.className = "saved-post-card";

                        const thumb = document.createElement("div");
                        thumb.className = "saved-post-thumb";
                        if (item.image_url && item.media_type === "video") {
                            const vid = document.createElement("video");
                            vid.src = item.image_url;
                            vid.muted = true;
                            vid.playsInline = true;
                            vid.preload = "metadata";
                            thumb.appendChild(vid);
                        } else if (item.image_url) {
                            const img = document.createElement("img");
                            img.src = item.image_url;
                            img.alt = item.caption || "Saved post";
                            thumb.appendChild(img);
                        } else {
                            thumb.textContent = "Post";
                        }

                        const meta = document.createElement("div");
                        meta.className = "saved-post-meta";
                        const authorEl = document.createElement("strong");
                        authorEl.textContent = `@${item.username || "inware_user"}`;
                        const capEl = document.createElement("span");
                        capEl.textContent = item.caption || "Saved post";
                        meta.append(authorEl, capEl);

                        const actions = document.createElement("div");
                        actions.className = "saved-post-actions";

                        const openBtn = document.createElement("button");
                        openBtn.type = "button";
                        openBtn.className = "secondary-profile-btn";
                        openBtn.textContent = "View";
                        openBtn.addEventListener("click", () => {
                            window.location.href = "home.html";
                        });

                        const removeBtn = document.createElement("button");
                        removeBtn.type = "button";
                        removeBtn.className = "secondary-profile-btn";
                        removeBtn.textContent = "Remove";
                        removeBtn.addEventListener("click", () => {
                            savedList = savedList.filter(s => String(s.id) !== String(item.id));
                            if (savedKey) {
                                localStorage.setItem(savedKey, JSON.stringify(savedList));
                            }
                            renderSavedItems();
                            showProfileToast("Removed from saved");
                        });

                        actions.append(openBtn, removeBtn);
                        card.append(thumb, meta, actions);
                        listHost.appendChild(card);
                    });
                };

                renderSavedItems();
                wrap.append(desc, listHost);
                break;
            }
            case "archive": {
                const desc = document.createElement("p");
                desc.textContent = "Your expired stories and archived posts are kept safe in your private Inware archive.";
                const empty = document.createElement("div");
                empty.className = "empty-posts";
                empty.textContent = "Your archive is currently empty.";
                wrap.append(desc, empty);
                break;
            }
            case "time-spent": {
                const desc = document.createElement("p");
                desc.textContent = "Monitor your daily screen time on Inware and schedule daily break reminders.";
                const stat = document.createElement("div");
                stat.className = "detail-toggle-row";
                stat.innerHTML = `<div><div class="detail-toggle-label">Daily Average</div><div class="detail-toggle-desc">Based on your activity this week</div></div><strong>~24 min</strong>`;
                wrap.append(desc, stat);
                break;
            }
            case "account-privacy": {
                const desc = document.createElement("p");
                desc.textContent = "When your account is public, anyone on or off Inware can see your profile and posts. When private, only approved followers can see what you share.";
                const toggle = createToggleRow("Private account", "Require approval for new followers", false, (val) => {
                    showProfileToast(val ? "Account privacy is managed by community rules" : "Account is public");
                });
                wrap.append(desc, toggle);
                break;
            }
            case "close-friends": {
                const desc = document.createElement("p");
                desc.textContent = "We don't send notifications when you edit your Close Friends list. Only members of this list can see your Close Friends stories.";
                const btn = document.createElement("button");
                btn.className = "secondary-profile-btn";
                btn.textContent = "Search friends to add";
                btn.addEventListener("click", () => window.location.href = "search.html");
                wrap.append(desc, btn);
                break;
            }
            case "blocked-users": {
                const desc = document.createElement("p");
                desc.textContent = "You can unblock people at any time. When you block someone, they won't be able to message you or find your profile.";
                const empty = document.createElement("div");
                empty.className = "empty-posts";
                empty.textContent = "You haven't blocked anyone.";
                wrap.append(desc, empty);
                break;
            }
            case "messages-replies": {
                const desc = document.createElement("p");
                desc.textContent = "Choose who can send you direct messages and story replies on Inware.";
                const toggle = createToggleRow("Direct messages from connections", "Only connected mutual followers can message you", true, (val) => {
                    localStorage.setItem("iw_dm_filter", String(val));
                    showProfileToast("Message preference saved");
                });
                wrap.append(desc, toggle);
                break;
            }
            case "tags-mentions": {
                const desc = document.createElement("p");
                desc.textContent = "Choose who can tag or @mention you in their captions, comments, and stories.";
                const toggle = createToggleRow("Allow tags from everyone", "Anyone can tag you in photos and reels", true, (val) => {
                    localStorage.setItem("iw_tags_allowed", String(val));
                    showProfileToast("Tagging preference saved");
                });
                wrap.append(desc, toggle);
                break;
            }
            case "hidden-words": {
                const desc = document.createElement("p");
                desc.textContent = "Protect yourself from comments and message requests that contain offensive words, phrases, or emojis.";
                const toggle = createToggleRow("Hide offensive comments", "Filtered automatically using smart community rules", true, (val) => {
                    localStorage.setItem("iw_filter_comments", String(val));
                    showProfileToast("Comment filter updated");
                });
                wrap.append(desc, toggle);
                break;
            }
            case "favorites": {
                const desc = document.createElement("p");
                desc.textContent = "Posts from your favorites will appear higher in your home feed. You can add or remove favorites at any time.";
                const btn = document.createElement("button");
                btn.className = "secondary-profile-btn";
                btn.textContent = "Manage Favorites";
                btn.addEventListener("click", () => window.location.href = "home.html");
                wrap.append(desc, btn);
                break;
            }
            case "muted-accounts": {
                const desc = document.createElement("p");
                desc.textContent = "Posts and stories from muted accounts won't appear in your feed. People won't know that you've muted them.";
                const empty = document.createElement("div");
                empty.className = "empty-posts";
                empty.textContent = "No accounts currently muted.";
                wrap.append(desc, empty);
                break;
            }
            case "theme-display": {
                const desc = document.createElement("p");
                desc.textContent = "Customize Inware's visual appearance. Choose between following your system preferences, luminous pearl glass light mode, or signature Liquid Glass Cosmic Obsidian.";

                const container = document.createElement("div");
                container.className = "theme-selector-container";

                const currentPref = (window.InwareTheme && typeof window.InwareTheme.getThemePreference === "function")
                    ? window.InwareTheme.getThemePreference()
                    : (localStorage.getItem("inware_theme_preference") || "system");

                const themeOptions = [
                    {
                        key: "system",
                        title: "System default",
                        desc: "Automatically follows your device's appearance settings",
                        badge: "System default — Following device",
                        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`
                    },
                    {
                        key: "light",
                        title: "Light mode",
                        desc: "Luminous pearl glass styling with high-contrast readability",
                        badge: "Light mode — Active",
                        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
                    },
                    {
                        key: "dark",
                        title: "Dark mode",
                        desc: "Liquid Glass Cosmic Obsidian with glowing violet spatial accents",
                        badge: "Dark mode — Active",
                        iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`
                    }
                ];

                const cardElements = [];

                themeOptions.forEach(opt => {
                    const card = document.createElement("div");
                    card.className = `theme-option-card${currentPref === opt.key ? " is-active" : ""}`;
                    card.setAttribute("role", "radio");
                    card.setAttribute("aria-checked", currentPref === opt.key ? "true" : "false");
                    card.setAttribute("tabindex", "0");

                    card.innerHTML = `
                        <div class="theme-option-info">
                            <div class="theme-option-title-row">
                                <span class="theme-option-icon">${opt.iconSvg}</span>
                                <span class="theme-option-title">${opt.title}</span>
                            </div>
                            <span class="theme-option-desc">${opt.desc}</span>
                            <span class="theme-option-badge">${opt.badge}</span>
                        </div>
                        <div class="theme-option-radio" aria-hidden="true"></div>
                    `;

                    const selectOption = () => {
                        if (window.InwareTheme && typeof window.InwareTheme.setThemePreference === "function") {
                            window.InwareTheme.setThemePreference(opt.key);
                        } else {
                            localStorage.setItem("inware_theme_preference", opt.key);
                            document.documentElement.setAttribute("data-theme", opt.key === "light" ? "light" : "dark");
                        }

                        cardElements.forEach(({ el, key }) => {
                            const isSelected = key === opt.key;
                            el.classList.toggle("is-active", isSelected);
                            el.setAttribute("aria-checked", isSelected ? "true" : "false");
                        });

                        const descEl = document.getElementById("themeStatusDesc");
                        if (descEl && window.InwareTheme && typeof window.InwareTheme.getThemeStatusInfo === "function") {
                            descEl.textContent = window.InwareTheme.getThemeStatusInfo().tagText;
                        }

                        showProfileToast(`${opt.title} selected`);
                    };

                    card.addEventListener("click", selectOption);
                    card.addEventListener("keydown", (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            selectOption();
                        }
                    });

                    cardElements.push({ el: card, key: opt.key });
                    container.appendChild(card);
                });

                wrap.append(desc, container);
                break;
            }
            case "media-quality": {
                const desc = document.createElement("p");
                desc.textContent = "Always upload highest quality photos and videos, even if uploading takes longer.";
                const highQualitySaved = localStorage.getItem("iw_high_quality_upload") !== "false";
                const toggle = createToggleRow("Upload at highest quality", "Avoid compression on posts and reels", highQualitySaved, (val) => {
                    localStorage.setItem("iw_high_quality_upload", String(val));
                    showProfileToast(val ? "High quality uploads enabled" : "Standard compression enabled");
                });
                wrap.append(desc, toggle);
                break;
            }
            case "help-center": {
                const desc = document.createElement("p");
                desc.textContent = "Find answers to common questions, view community guidelines, and report issues.";
                const links = document.createElement("div");
                links.style.display = "flex";
                links.style.flexDirection = "column";
                links.style.gap = "8px";

                const panel = document.createElement("div");
                panel.className = "help-detail-panel";
                panel.hidden = true;

                const showPanel = (topic) => {
                    panel.hidden = false;
                    panel.replaceChildren();
                    const headingEl = document.createElement("h4");
                    const copyEl = document.createElement("p");

                    if (topic === "guidelines") {
                        headingEl.textContent = "Community Guidelines";
                        copyEl.textContent = "Keep Inware respectful and authentic. Do not post harassment, spam, impersonation, or non-consensual media.";
                        panel.append(headingEl, copyEl);
                    } else if (topic === "safety") {
                        headingEl.textContent = "Safety and Privacy Hub";
                        copyEl.textContent = "Direct messaging is restricted to mutual/connected users. Manage comment filters, mentions, and security credentials in Settings.";
                        const secBtn = document.createElement("button");
                        secBtn.type = "button";
                        secBtn.className = "secondary-profile-btn";
                        secBtn.textContent = "Reset Password";
                        secBtn.addEventListener("click", () => {
                            window.location.href = "reset-password.html";
                        });
                        panel.append(headingEl, copyEl, secBtn);
                    } else if (topic === "report") {
                        headingEl.textContent = "Report a Problem";
                        copyEl.textContent = "Describe the issue you encountered so we can investigate.";
                        const textarea = document.createElement("textarea");
                        textarea.rows = 3;
                        textarea.placeholder = "Describe what happened...";
                        const submitBtn = document.createElement("button");
                        submitBtn.type = "button";
                        submitBtn.className = "primary-profile-btn";
                        submitBtn.textContent = "Submit Feedback";
                        submitBtn.addEventListener("click", () => {
                            if (!textarea.value.trim()) {
                                showProfileToast("Please describe the problem first.");
                                textarea.focus();
                                return;
                            }
                            textarea.value = "";
                            panel.hidden = true;
                            showProfileToast("Feedback noted — thank you");
                        });
                        panel.append(headingEl, copyEl, textarea, submitBtn);
                    }
                };

                const guidelinesBtn = document.createElement("button");
                guidelinesBtn.type = "button";
                guidelinesBtn.className = "secondary-profile-btn";
                guidelinesBtn.style.textAlign = "left";
                guidelinesBtn.textContent = "Community Guidelines";
                guidelinesBtn.addEventListener("click", () => showPanel("guidelines"));

                const safetyBtn = document.createElement("button");
                safetyBtn.type = "button";
                safetyBtn.className = "secondary-profile-btn";
                safetyBtn.style.textAlign = "left";
                safetyBtn.textContent = "Safety and Privacy Hub";
                safetyBtn.addEventListener("click", () => showPanel("safety"));

                const reportBtn = document.createElement("button");
                reportBtn.type = "button";
                reportBtn.className = "secondary-profile-btn";
                reportBtn.style.textAlign = "left";
                reportBtn.textContent = "Report a Problem";
                reportBtn.addEventListener("click", () => showPanel("report"));

                links.append(guidelinesBtn, safetyBtn, reportBtn);
                wrap.append(desc, links, panel);
                break;
            }
            case "about-inware": {
                break;
            }
            default: {
                const desc = document.createElement("p");
                desc.textContent = "Setting configuration updated.";
                wrap.appendChild(desc);
                break;
            }
        }

        return wrap;
    }

    function createToggleRow(label, desc, initialChecked, onChange) {
        const row = document.createElement("div");
        row.className = "detail-toggle-row";

        const info = document.createElement("div");
        const titleSpan = document.createElement("div");
        titleSpan.className = "detail-toggle-label";
        titleSpan.textContent = label;
        const descSpan = document.createElement("div");
        descSpan.className = "detail-toggle-desc";
        descSpan.textContent = desc;
        info.append(titleSpan, descSpan);

        const switchLabel = document.createElement("label");
        switchLabel.className = "detail-switch";
        const input = document.createElement("input");
        input.type = "checkbox";
        input.checked = initialChecked;
        input.addEventListener("change", () => onChange(input.checked));
        const slider = document.createElement("span");
        slider.className = "detail-slider";
        switchLabel.append(input, slider);

        row.append(info, switchLabel);
        return row;
    }

    // Open/Close bindings
    profileHamburgerBtn?.addEventListener("click", openSettings);
    settingsBackBtn?.addEventListener("click", closeSettings);
    settingsDetailBackBtn?.addEventListener("click", closeSettingsDetail);

    // Live search filter
    settingsSearchInput?.addEventListener("input", (e) => {
        const q = (e.target.value || "").trim().toLowerCase();
        const groups = document.querySelectorAll(".settings-group");

        groups.forEach(group => {
            const rows = group.querySelectorAll(".settings-row");
            let groupHasMatch = false;

            rows.forEach(row => {
                const title = (row.dataset.title || "").toLowerCase();
                const label = (row.querySelector(".settings-row-label")?.textContent || "").toLowerCase();
                const desc = (row.querySelector(".settings-row-desc")?.textContent || "").toLowerCase();

                const isMatch = !q || title.includes(q) || label.includes(q) || desc.includes(q);
                row.hidden = !isMatch;
                if (isMatch) groupHasMatch = true;
            });

            group.hidden = !groupHasMatch;
        });
    });

    // Row clicks
    const rows = document.querySelectorAll(".settings-row[data-action]");
    rows.forEach(row => {
        row.addEventListener("click", () => {
            const action = row.dataset.action;
            const title = row.dataset.title || "Settings";

            if (action === "edit-profile") {
                closeSettings();
                openEditProfile();
            } else if (action === "password-security") {
                window.location.href = "reset-password.html";
            } else if (action === "notifications-hub") {
                window.location.href = "notifications.html";
            } else {
                openSettingsDetail(action, title);
            }
        });
    });

    // Logout handling in Settings row
    settingsLogoutRow?.addEventListener("click", handleLogout);

    // Sync theme status row description dynamically
    function updateThemeStatusIndicator() {
        const descEl = document.getElementById("themeStatusDesc");
        if (descEl && window.InwareTheme && typeof window.InwareTheme.getThemeStatusInfo === "function") {
            const info = window.InwareTheme.getThemeStatusInfo();
            descEl.textContent = info.tagText;
        }
    }
    updateThemeStatusIndicator();
    window.addEventListener("inware-theme-changed", updateThemeStatusIndicator);

    // Keyboard accessibility: Escape to dismiss detail view or settings modal
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (settingsDetailView && !settingsDetailView.hidden) {
                closeSettingsDetail();
            } else if (settingsView && !settingsView.hidden) {
                closeSettings();
            }
        }
    });
}

async function handleLogout() {
    const confirmed = await showProfileConfirm({
        title: "Log out",
        message: "Are you sure you want to log out?",
        confirmText: "Log out",
        cancelText: "Stay",
        danger: true
    });
    if (!confirmed) return;

    if (logoutBtn) {
        logoutBtn.disabled = true;
        logoutBtn.textContent = "Logging out...";
    }

    const { error } = await supabaseClient.auth.signOut();
    if (error) {
        console.error("Logout error:", error);
        showProfileToast("Unable to logout.");
        if (logoutBtn) {
            logoutBtn.disabled = false;
            logoutBtn.innerHTML = getIconSvg("logout", { size: 18 });
        }
        return;
    }

    window.location.href = "index.html";
}

// ==========================================================================
// EVENT LISTENERS & INITIALIZATION
// ==========================================================================
backBtn?.addEventListener("click", profileBack);
profileCreateBtn?.addEventListener("click", () => {
    window.location.href = "home.html";
});
profileNotificationBtn?.addEventListener("click", () => {
    window.location.href = "notifications.html";
});

document.getElementById("followersStat")?.addEventListener("click", () => openConnections("followers"));
document.getElementById("followingStat")?.addEventListener("click", () => openConnections("following"));
connectionsSearchInput?.addEventListener("input", renderConnections);
editProfileForm?.addEventListener("submit", saveProfile);

avatarUploadBtn?.addEventListener("click", triggerAvatarSelection);
document.getElementById("editAvatarBtn")?.addEventListener("click", triggerAvatarSelection);
profileAvatar?.addEventListener("click", () => {
    if (isOwnProfileView) triggerAvatarSelection();
});
avatarFileInput?.addEventListener("change", async () => {
    const [file] = avatarFileInput.files || [];
    await uploadProfileAvatar(file);
    avatarFileInput.value = "";
});

document.getElementById("profileMenuShareBtn")?.addEventListener("click", () => {
    profileOptionsMenu.hidden = true;
    shareProfile();
});
profileOptionsBtn?.addEventListener("click", () => {
    profileOptionsMenu.hidden = !profileOptionsMenu.hidden;
    profileOptionsBtn.setAttribute("aria-expanded", String(!profileOptionsMenu.hidden));
});

document.addEventListener("click", event => {
    if (
        profileOptionsMenu &&
        profileOptionsBtn &&
        !profileOptionsMenu.contains(event.target) &&
        !profileOptionsBtn.contains(event.target)
    ) {
        profileOptionsMenu.hidden = true;
        profileOptionsBtn.setAttribute("aria-expanded", "false");
    }
});

window.addEventListener("popstate", () => {
    // If settings detail open, close it
    if (settingsDetailView?.classList.contains("is-open")) {
        settingsDetailView.classList.remove("is-open");
        setTimeout(() => {
            settingsDetailView.hidden = true;
            settingsDetailView.setAttribute("aria-hidden", "true");
        }, 260);
        return;
    }

    // If settings open, close it
    if (settingsView?.classList.contains("is-open")) {
        settingsView.classList.remove("is-open");
        setTimeout(() => {
            settingsView.hidden = true;
            settingsView.setAttribute("aria-hidden", "true");
        }, 260);
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const view = params.get("view");
    if (view === "followers" || view === "following") {
        activeConnectionsType = view;
        setSubview("connections");
        loadConnections(view);
    } else {
        setSubview("profile");
    }
});

// Admin panel direct click
adminPanelBtn?.addEventListener("click", () => {
    window.location.href = "admin.html";
});

// Legacy logout button
logoutBtn?.addEventListener("click", handleLogout);

// Initialize profile, tabs, and settings
setupProfileTabs();
setupSettingsDrawer();
loadProfile();
