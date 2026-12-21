// ==========================================================================
// INWARE - PRODUCTION ADMIN DASHBOARD ENGINE
// Scalable Management with Server-Side Pagination, Lazy Loading & Safe Moderation
// ==========================================================================

import {
    renderAvatar,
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

// ==========================================================================
// DOM ELEMENT BINDINGS
// ==========================================================================
const loadingSection = document.getElementById("loadingSection");
const adminDashboard = document.getElementById("adminDashboard");
const accessDenied = document.getElementById("accessDenied");
const accessDeniedDetail = document.getElementById("accessDeniedDetail");
const adminSessionBadge = document.getElementById("adminSessionBadge");
const backBtn = document.getElementById("backBtn");
const deniedBackBtn = document.getElementById("deniedBackBtn");

// Metric display nodes
const usersCountEl = document.getElementById("usersCount");
const postsCountEl = document.getElementById("postsCount");
const groupsCountEl = document.getElementById("groupsCount");
const messagesCountEl = document.getElementById("messagesCount");

// User management nodes
const userSearch = document.getElementById("userSearch");
const clearUserSearchBtn = document.getElementById("clearUserSearchBtn");
const usersList = document.getElementById("usersList");

// Post management nodes
const panelPosts = document.getElementById("panel-posts");
const postsHeader = document.getElementById("postsHeader");
const postsToggleBtn = document.getElementById("postsToggleBtn");
const postsContentCollapse = document.getElementById("postsContentCollapse");
const postsSectionCountBadge = document.getElementById("postsSectionCountBadge");
const postSearch = document.getElementById("postSearch");
const clearPostSearchBtn = document.getElementById("clearPostSearchBtn");
const postPageSize = document.getElementById("postPageSize");
const refreshPostsBtn = document.getElementById("refreshPostsBtn");
const postsList = document.getElementById("postsList");
const postsPagination = document.getElementById("postsPagination");
const postsPageInfo = document.getElementById("postsPageInfo");
const postsPrevBtn = document.getElementById("postsPrevBtn");
const postsPageCurrent = document.getElementById("postsPageCurrent");
const postsNextBtn = document.getElementById("postsNextBtn");

// Group management nodes
const panelGroups = document.getElementById("panel-groups");
const groupsHeader = document.getElementById("groupsHeader");
const groupsToggleBtn = document.getElementById("groupsToggleBtn");
const groupsContentCollapse = document.getElementById("groupsContentCollapse");
const groupsSectionCountBadge = document.getElementById("groupsSectionCountBadge");
const groupSearch = document.getElementById("groupSearch");
const clearGroupSearchBtn = document.getElementById("clearGroupSearchBtn");
const groupPageSize = document.getElementById("groupPageSize");
const refreshGroupsBtn = document.getElementById("refreshGroupsBtn");
const groupsList = document.getElementById("groupsList");
const groupsPagination = document.getElementById("groupsPagination");
const groupsPageInfo = document.getElementById("groupsPageInfo");
const groupsPrevBtn = document.getElementById("groupsPrevBtn");
const groupsPageCurrent = document.getElementById("groupsPageCurrent");
const groupsNextBtn = document.getElementById("groupsNextBtn");

// Message management nodes
const panelMessages = document.getElementById("panel-messages");
const messagesHeader = document.getElementById("messagesHeader");
const messagesToggleBtn = document.getElementById("messagesToggleBtn");
const messagesContentCollapse = document.getElementById("messagesContentCollapse");
const messagesSectionCountBadge = document.getElementById("messagesSectionCountBadge");
const messageSearch = document.getElementById("messageSearch");
const clearMessageSearchBtn = document.getElementById("clearMessageSearchBtn");
const messagePageSize = document.getElementById("messagePageSize");
const refreshMessagesBtn = document.getElementById("refreshMessagesBtn");
const messagesList = document.getElementById("messagesList");
const messagesPagination = document.getElementById("messagesPagination");
const messagesPageInfo = document.getElementById("messagesPageInfo");
const messagesPrevBtn = document.getElementById("messagesPrevBtn");
const messagesPageCurrent = document.getElementById("messagesPageCurrent");
const messagesNextBtn = document.getElementById("messagesNextBtn");

// Controls & settings
const refreshAdminBtn = document.getElementById("refreshAdminBtn");
const adminSecurityBtn = document.getElementById("adminSecurityBtn");
const securityStatus = document.getElementById("securityStatus");

// Modal & toast elements
const adminActionModal = document.getElementById("adminActionModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalCancelBtn = document.getElementById("modalCancelBtn");
const modalConfirmBtn = document.getElementById("modalConfirmBtn");
const modalIconWrap = document.getElementById("modalIconWrap");
const adminToast = document.getElementById("adminToast");

// ==========================================================================
// STATE MANAGEMENT
// ==========================================================================
let currentAdminUser = null;
let allUsers = [];
let activeUserFilter = "all";
let isRefreshing = false;

// Scalable Server-Side Pagination States
const postsState = {
    page: 1,
    pageSize: 10,
    totalCount: 0,
    searchQuery: "",
    isLoaded: false,
    isLoading: false,
    isExpanded: false,
    requestId: 0
};

const groupsState = {
    page: 1,
    pageSize: 10,
    totalCount: 0,
    searchQuery: "",
    isLoaded: false,
    isLoading: false,
    isExpanded: false,
    requestId: 0
};

const messagesState = {
    page: 1,
    pageSize: 10,
    totalCount: 0,
    searchQuery: "",
    isLoaded: false,
    isLoading: false,
    isExpanded: false,
    requestId: 0
};

// ==========================================================================
// TOAST & MODAL UTILITIES
// ==========================================================================
let toastTimer = null;

function showToast(message, type = "info") {
    if (!adminToast) return;
    clearTimeout(toastTimer);

    adminToast.textContent = message;
    adminToast.className = `admin-toast is-visible ${type === "error" ? "is-error" : (type === "success" ? "is-success" : "")}`;

    toastTimer = setTimeout(() => {
        adminToast.classList.remove("is-visible");
    }, 3200);
}

function showConfirmDialog({ title, message, confirmText = "Confirm", isDangerous = true }) {
    return new Promise((resolve) => {
        if (!adminActionModal) {
            const fallbackBackdrop = document.createElement("div");
            fallbackBackdrop.className = "admin-modal-overlay";
            fallbackBackdrop.style.display = "flex";

            const card = document.createElement("div");
            card.className = "admin-modal";

            const h3 = document.createElement("h3");
            h3.textContent = title || "Confirm Action";

            const p = document.createElement("p");
            p.textContent = message || "";

            const actions = document.createElement("div");
            actions.className = "modal-actions";

            const cancelFallback = document.createElement("button");
            cancelFallback.type = "button";
            cancelFallback.className = "admin-btn admin-btn-ghost";
            cancelFallback.textContent = "Cancel";

            const confirmFallback = document.createElement("button");
            confirmFallback.type = "button";
            confirmFallback.className = isDangerous ? "admin-btn action-btn-danger" : "admin-btn action-btn-warn";
            confirmFallback.textContent = confirmText;

            const closeFallback = (result) => {
                fallbackBackdrop.remove();
                resolve(result);
            };
            cancelFallback.addEventListener("click", () => closeFallback(false));
            confirmFallback.addEventListener("click", () => closeFallback(true));
            fallbackBackdrop.addEventListener("click", (e) => {
                if (e.target === fallbackBackdrop) closeFallback(false);
            });

            actions.append(cancelFallback, confirmFallback);
            card.append(h3, p, actions);
            fallbackBackdrop.appendChild(card);
            document.body.appendChild(fallbackBackdrop);
            confirmFallback.focus();
            return;
        }

        modalTitle.textContent = title || "Confirm Action";
        modalMessage.textContent = message;
        modalConfirmBtn.textContent = confirmText;

        if (isDangerous) {
            modalConfirmBtn.className = "admin-btn action-btn-danger";
            modalIconWrap.className = "modal-icon-wrap";
            modalIconWrap.innerHTML = getIconSvg("trash", { size: 28 });
        } else {
            modalConfirmBtn.className = "admin-btn action-btn-warn";
            modalIconWrap.className = "modal-icon-wrap is-warn";
            modalIconWrap.innerHTML = getIconSvg("block", { size: 28 });
        }

        adminActionModal.style.display = "flex";

        function cleanup(confirmed) {
            adminActionModal.style.display = "none";
            modalConfirmBtn.removeEventListener("click", onConfirm);
            modalCancelBtn.removeEventListener("click", onCancel);
            document.removeEventListener("keydown", onKeyDown);
            adminActionModal.removeEventListener("click", onOverlayClick);
            resolve(confirmed);
        }

        function onConfirm() { cleanup(true); }
        function onCancel() { cleanup(false); }
        function onKeyDown(e) { if (e.key === "Escape") cleanup(false); }
        function onOverlayClick(e) { if (e.target === adminActionModal) cleanup(false); }

        modalConfirmBtn.addEventListener("click", onConfirm);
        modalCancelBtn.addEventListener("click", onCancel);
        document.addEventListener("keydown", onKeyDown);
        adminActionModal.addEventListener("click", onOverlayClick);

        modalConfirmBtn.focus();
    });
}

// ==========================================================================
// NAVIGATION BINDINGS
// ==========================================================================
if (backBtn) {
    backBtn.addEventListener("click", () => {
        window.location.href = "home.html";
    });
}

if (deniedBackBtn) {
    deniedBackBtn.addEventListener("click", () => {
        window.location.href = "home.html";
    });
}

// Tab navigation switcher
const tabButtons = document.querySelectorAll(".admin-nav-tab");
tabButtons.forEach((tab) => {
    tab.addEventListener("click", () => {
        const target = tab.dataset.target;
        tabButtons.forEach(t => {
            t.classList.remove("is-active");
            t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");

        const sections = [
            document.getElementById("panel-users"),
            document.getElementById("panel-posts"),
            document.getElementById("panel-groups"),
            document.getElementById("panel-messages"),
            document.getElementById("panel-settings")
        ].filter(Boolean);

        if (target === "all") {
            sections.forEach(sec => { sec.style.display = "flex"; });
        } else {
            sections.forEach(sec => {
                sec.style.display = (sec.id === target) ? "flex" : "none";
            });

            // If switching directly to a management tab, automatically expand and load that section if collapsed
            if (target === "panel-posts" && !postsState.isExpanded) {
                toggleSection("posts", true);
            } else if (target === "panel-groups" && !groupsState.isExpanded) {
                toggleSection("groups", true);
            } else if (target === "panel-messages" && !messagesState.isExpanded) {
                toggleSection("messages", true);
            }

            const activeSec = document.getElementById(target);
            if (activeSec) {
                activeSec.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }
    });
});

// ==========================================================================
// AUTHENTICATION & ACCESS VERIFICATION (SECURITY BOUNDARY)
// ==========================================================================
async function checkAdmin() {
    try {
        if (loadingSection) loadingSection.style.display = "flex";
        if (adminDashboard) adminDashboard.style.display = "none";
        if (accessDenied) accessDenied.style.display = "none";
        if (adminSessionBadge) adminSessionBadge.style.display = "none";

        const { data: { user }, error: authError } = await supabaseClient.auth.getUser();

        if (authError || !user) {
            showAccessDenied("You are not logged in. Please sign in with an administrator account.");
            return;
        }

        currentAdminUser = user;

        const { data: profile, error: profileError } = await supabaseClient
            .from("profiles")
            .select("id, username, is_admin")
            .eq("id", user.id)
            .maybeSingle();

        if (profileError) {
            console.error("Admin verification lookup failed:", profileError);
            showAccessDenied("Unable to verify administrative authorization due to a network or profile query error.");
            return;
        }

        if (!profile || profile.is_admin !== true) {
            showAccessDenied(`Your account (@${profile?.username || user.email}) is authenticated, but is not authorized with is_admin = true.`);
            return;
        }

        // Access Granted: Reveal dashboard and initiate core data loading
        showAdminDashboard();

        // Perform parallel core data loading (lazy loads posts/groups/messages)
        await loadAllDashboardData();
    } catch (error) {
        console.error("Critical admin security check failure:", error);
        showAccessDenied("A platform security error occurred while checking admin access.");
    }
}

function showAdminDashboard() {
    if (loadingSection) loadingSection.style.display = "none";
    if (accessDenied) accessDenied.style.display = "none";
    if (adminDashboard) adminDashboard.style.display = "block";
    if (adminSessionBadge) adminSessionBadge.style.display = "inline-flex";
}

function showAccessDenied(detailMessage) {
    if (loadingSection) loadingSection.style.display = "none";
    if (adminDashboard) adminDashboard.style.display = "none";
    if (adminSessionBadge) adminSessionBadge.style.display = "none";
    if (accessDenied) accessDenied.style.display = "flex";
    if (accessDeniedDetail && detailMessage) {
        accessDeniedDetail.textContent = detailMessage;
    }
}

// LAZY LOADING: Only loads overview stats and user directory initially.
// Posts, Groups, and Messages remain collapsed and are fetched only when expanded.
async function loadAllDashboardData() {
    if (isRefreshing) return;
    isRefreshing = true;

    try {
        await Promise.all([
            loadStats(),
            loadUsers()
        ]);
    } finally {
        isRefreshing = false;
    }
}

// ==========================================================================
// DASHBOARD METRICS
// ==========================================================================
async function loadStats() {
    const fetchMetric = async (table, targetEl, badgeEl, labelSingular, labelPlural) => {
        try {
            const { count, error } = await supabaseClient
                .from(table)
                .select("*", { count: "exact", head: true });

            if (error) throw error;
            const num = Number(count || 0);

            if (targetEl) {
                targetEl.textContent = num.toLocaleString();
            }

            if (badgeEl) {
                badgeEl.textContent = `${num.toLocaleString()} ${num === 1 ? labelSingular : labelPlural}`;
            }

            return num;
        } catch (err) {
            console.error(`Failed to fetch ${table} metric:`, err);
            if (targetEl) {
                targetEl.innerHTML = `<span class="stat-error-text">Error</span>`;
            }
            return null;
        }
    };

    const [usersCount, postsCount, groupsCount, messagesCount] = await Promise.all([
        fetchMetric("profiles", usersCountEl, null, "user", "users"),
        fetchMetric("posts", postsCountEl, postsSectionCountBadge, "post", "posts"),
        fetchMetric("groups", groupsCountEl, groupsSectionCountBadge, "group", "groups"),
        fetchMetric("messages", messagesCountEl, messagesSectionCountBadge, "message", "messages")
    ]);

    if (postsCount !== null) postsState.totalCount = postsCount;
    if (groupsCount !== null) groupsState.totalCount = groupsCount;
    if (messagesCount !== null) messagesState.totalCount = messagesCount;
}

// ==========================================================================
// COLLAPSIBLE SECTIONS CONTROLLER
// ==========================================================================
function toggleSection(sectionKey, forceOpen = null) {
    let panel, header, contentCollapse, state, loader;

    if (sectionKey === "posts") {
        panel = panelPosts;
        header = postsHeader;
        contentCollapse = postsContentCollapse;
        state = postsState;
        loader = loadPostsPage;
    } else if (sectionKey === "groups") {
        panel = panelGroups;
        header = groupsHeader;
        contentCollapse = groupsContentCollapse;
        state = groupsState;
        loader = loadGroupsPage;
    } else if (sectionKey === "messages") {
        panel = panelMessages;
        header = messagesHeader;
        contentCollapse = messagesContentCollapse;
        state = messagesState;
        loader = loadMessagesPage;
    } else {
        return;
    }

    if (!panel || !contentCollapse) return;

    const nextState = forceOpen !== null ? forceOpen : !state.isExpanded;
    state.isExpanded = nextState;

    if (nextState) {
        panel.classList.remove("is-collapsed");
        panel.classList.add("is-expanded");
        if (header) header.setAttribute("aria-expanded", "true");
        contentCollapse.style.display = "flex";

        // Lazy load on first expansion
        if (!state.isLoaded) {
            loader();
        }
    } else {
        panel.classList.remove("is-expanded");
        panel.classList.add("is-collapsed");
        if (header) header.setAttribute("aria-expanded", "false");
        contentCollapse.style.display = "none";
    }
}

// Collapsible Click & Keyboard Bindings
[
    { key: "posts", header: postsHeader, toggleBtn: postsToggleBtn },
    { key: "groups", header: groupsHeader, toggleBtn: groupsToggleBtn },
    { key: "messages", header: messagesHeader, toggleBtn: messagesToggleBtn }
].forEach(({ key, header, toggleBtn }) => {
    if (header) {
        header.addEventListener("click", (e) => {
            // Prevent double triggers if chevron was directly clicked
            if (e.target.closest(".collapse-chevron-btn")) return;
            toggleSection(key);
        });

        header.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleSection(key);
            }
        });
    }

    if (toggleBtn) {
        toggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleSection(key);
        });
    }
});

// ==========================================================================
// USER MANAGEMENT
// ==========================================================================
async function loadUsers() {
    if (!usersList) return;

    usersList.innerHTML = `
        <div class="list-placeholder-state">
            <div class="spinner-ring sm"></div>
            <span>Loading user directory from Supabase...</span>
        </div>
    `;

    try {
        const { data, error } = await supabaseClient
            .from("profiles")
            .select("id, username, name, avatar_idx, is_admin, is_blocked")
            .order("username", { ascending: true });

        if (error) throw error;

        allUsers = data || [];
        filterAndRenderUsers();
    } catch (error) {
        console.error("Users load error:", error);
        usersList.innerHTML = `
            <div class="list-error-state">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-block"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                <p>Failed to load users: ${escapeHTML(error.message || "Unknown error")}</p>
                <button type="button" class="admin-btn admin-btn-secondary" onclick="window.InwareAdmin.loadUsers()">Retry</button>
            </div>
        `;
    }
}

function filterAndRenderUsers() {
    if (!usersList) return;

    const query = (userSearch?.value || "").trim().toLowerCase();
    let filtered = allUsers.filter(u => {
        const username = (u.username || "").toLowerCase();
        const name = (u.name || "").toLowerCase();
        const id = (u.id || "").toLowerCase();
        return username.includes(query) || name.includes(query) || id.includes(query);
    });

    if (activeUserFilter === "active") {
        filtered = filtered.filter(u => !u.is_blocked && !u.is_admin);
    } else if (activeUserFilter === "blocked") {
        filtered = filtered.filter(u => u.is_blocked === true);
    } else if (activeUserFilter === "admin") {
        filtered = filtered.filter(u => u.is_admin === true);
    }

    renderUsers(filtered);
}

function renderUsers(users) {
    if (!usersList) return;

    if (!users.length) {
        usersList.innerHTML = `
            <div class="list-empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <p>${userSearch?.value.trim() ? "No users match your search query." : "No registered profiles found."}</p>
            </div>
        `;
        return;
    }

    usersList.innerHTML = "";

    users.forEach((user) => {
        const row = document.createElement("div");
        row.className = "user-row";

        // User Identity Left
        const userLeft = document.createElement("div");
        userLeft.className = "user-left";

        const avatarWrap = document.createElement("div");
        avatarWrap.className = "admin-user-avatar";
        renderAvatar(avatarWrap, user, { size: "sm", userId: user.id });
        userLeft.appendChild(avatarWrap);

        const info = document.createElement("div");
        info.className = "user-info";

        const namesLine = document.createElement("div");
        namesLine.className = "user-names-line";

        const usernameStrong = document.createElement("strong");
        usernameStrong.className = "user-username";
        usernameStrong.textContent = `@${user.username || "unknown"}`;

        namesLine.appendChild(usernameStrong);

        if (user.name) {
            const displayName = document.createElement("span");
            displayName.className = "user-display-name";
            displayName.textContent = `· ${user.name}`;
            namesLine.appendChild(displayName);
        }

        const subline = document.createElement("div");
        subline.className = "user-meta-subline";
        subline.innerHTML = `<span class="user-id-snippet">ID: ${user.id.slice(0, 8)}...</span>`;

        info.appendChild(namesLine);
        info.appendChild(subline);
        userLeft.appendChild(info);

        // Status Tag
        const status = document.createElement("span");
        if (user.is_admin === true) {
            status.className = "status-chip is-admin";
            status.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="13" height="13" fill="#eab308" stroke="#eab308" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-crown"><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14v2H5z" fill="currentColor"/></svg><span>Admin</span>`;
        } else if (user.is_blocked === true) {
            status.className = "status-chip is-blocked";
            status.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-block"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg><span>Blocked</span>`;
        } else {
            status.className = "status-chip is-active";
            status.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-check"><polyline points="20 6 9 17 4 12"/></svg><span>Active</span>`;
        }

        // Action Controls
        const controls = document.createElement("div");
        controls.className = "user-controls";
        controls.appendChild(status);

        // Non-admin action controls
        if (user.is_admin !== true) {
            // Block / Unblock Toggle
            const blockBtn = document.createElement("button");
            blockBtn.type = "button";
            blockBtn.className = user.is_blocked === true ? "action-btn-warn user-action-btn" : "admin-btn admin-btn-secondary user-action-btn";
            blockBtn.innerHTML = user.is_blocked === true
                ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-lock"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span>Unblock</span>`
                : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-block"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg><span>Block</span>`;

            blockBtn.addEventListener("click", async () => {
                const targetState = user.is_blocked !== true;
                const confirmed = await showConfirmDialog({
                    title: targetState ? "Block User Account" : "Unblock User Account",
                    message: targetState
                        ? `Are you sure you want to block @${user.username || "this user"}? They will be unable to log in to Inware.`
                        : `Are you sure you want to unblock @${user.username || "this user"}? Their account access will be restored.`,
                    confirmText: targetState ? "Block Account" : "Unblock Account",
                    isDangerous: targetState
                });

                if (!confirmed) return;

                blockBtn.disabled = true;
                blockBtn.textContent = targetState ? "Blocking..." : "Unblocking...";

                const { error } = await supabaseClient
                    .from("profiles")
                    .update({ is_blocked: targetState })
                    .eq("id", user.id);

                if (error) {
                    console.error("User block toggle failed:", error);
                    showToast(error.message || "Failed to update user block state.", "error");
                    blockBtn.disabled = false;
                    filterAndRenderUsers();
                    return;
                }

                user.is_blocked = targetState;
                showToast(`User @${user.username} ${targetState ? "blocked" : "unblocked"} successfully.`, "success");
                filterAndRenderUsers();
            });

            // Delete User Account
            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.className = "action-btn-danger user-action-btn";
            deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-trash"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg><span>Delete</span>`;

            deleteBtn.addEventListener("click", async () => {
                const confirmed = await showConfirmDialog({
                    title: "Delete User Profile",
                    message: `Are you sure you want to delete @${user.username || "this user"}? This will permanently delete their account and associated records.`,
                    confirmText: "Delete Account",
                    isDangerous: true
                });

                if (!confirmed) return;

                deleteBtn.disabled = true;
                deleteBtn.textContent = "Deleting...";

                const { data, error } = await supabaseClient.rpc("admin_delete_user", {
                    p_user_id: user.id
                });

                if (error) {
                    console.error("Delete user RPC failed:", error);
                    showToast(error.message || "Unable to delete user profile.", "error");
                    deleteBtn.disabled = false;
                    filterAndRenderUsers();
                    return;
                }

                allUsers = allUsers.filter(item => item.id !== user.id);
                showToast(`User @${user.username} deleted successfully.`, "success");
                filterAndRenderUsers();
                loadStats();
            });

            controls.appendChild(blockBtn);
            controls.appendChild(deleteBtn);
        }

        row.appendChild(userLeft);
        row.appendChild(controls);
        usersList.appendChild(row);
    });
}

// User Search & Filters
if (userSearch) {
    userSearch.addEventListener("input", () => {
        if (clearUserSearchBtn) {
            clearUserSearchBtn.style.display = userSearch.value.trim() ? "flex" : "none";
        }
        filterAndRenderUsers();
    });
}

if (clearUserSearchBtn) {
    clearUserSearchBtn.addEventListener("click", () => {
        if (userSearch) {
            userSearch.value = "";
            clearUserSearchBtn.style.display = "none";
            userSearch.focus();
            filterAndRenderUsers();
        }
    });
}

const filterPills = document.querySelectorAll(".filter-pill");
filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
        filterPills.forEach(p => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        activeUserFilter = pill.dataset.filter || "all";
        filterAndRenderUsers();
    });
});

// ==========================================================================
// POST MANAGEMENT (SERVER-SIDE PAGINATION & SEARCH)
// ==========================================================================
async function loadPostsPage() {
    if (!postsList) return;

    postsState.isLoading = true;
    const currentReq = ++postsState.requestId;

    postsList.innerHTML = `
        <div class="list-placeholder-state" style="grid-column: 1 / -1;">
            <div class="spinner-ring sm"></div>
            <span>Fetching posts (Page ${postsState.page})...</span>
        </div>
    `;

    if (postsPrevBtn) postsPrevBtn.disabled = true;
    if (postsNextBtn) postsNextBtn.disabled = true;

    try {
        const from = (postsState.page - 1) * postsState.pageSize;
        const to = from + postsState.pageSize - 1;

        let query = supabaseClient
            .from("posts")
            .select("id, user_id, image_url, caption, created_at, profiles (id, username, name, avatar_idx)", { count: "exact" });

        if (postsState.searchQuery) {
            query = query.ilike("caption", `%${postsState.searchQuery}%`);
        }

        let result = await query
            .order("created_at", { ascending: false })
            .range(from, to);

        // Fallback to flat query if foreign key relationship differs
        if (result.error && result.error.message && result.error.message.includes("profiles")) {
            console.warn("Relational post select failed, trying flat select:", result.error);
            let flatQuery = supabaseClient
                .from("posts")
                .select("id, user_id, image_url, caption, created_at", { count: "exact" });

            if (postsState.searchQuery) {
                flatQuery = flatQuery.ilike("caption", `%${postsState.searchQuery}%`);
            }

            result = await flatQuery
                .order("created_at", { ascending: false })
                .range(from, to);
        }

        if (result.error) throw result.error;

        // Check for stale response
        if (currentReq !== postsState.requestId) return;

        const posts = result.data || [];
        const total = result.count !== null ? result.count : posts.length;
        postsState.totalCount = total;
        postsState.isLoaded = true;

        // Update badge
        if (postsSectionCountBadge) {
            postsSectionCountBadge.textContent = `${total.toLocaleString()} post${total === 1 ? "" : "s"}`;
        }

        renderPosts(posts, total, from);
    } catch (error) {
        if (currentReq !== postsState.requestId) return;
        console.error("Posts load error:", error);
        postsList.innerHTML = `
            <div class="list-error-state" style="grid-column: 1 / -1;">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-block"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                <p>Failed to load posts: ${escapeHTML(error.message)}</p>
                <button type="button" class="admin-btn admin-btn-secondary" onclick="window.InwareAdmin.loadPosts()">Retry</button>
            </div>
        `;
        if (postsPagination) postsPagination.style.display = "none";
    } finally {
        if (currentReq === postsState.requestId) {
            postsState.isLoading = false;
        }
    }
}

function renderPosts(posts, total, from) {
    if (!postsList) return;

    if (!posts.length) {
        postsList.innerHTML = `
            <div class="list-empty-state" style="grid-column: 1 / -1;">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-camera"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                <p>${postsState.searchQuery ? `No posts found matching "${escapeHTML(postsState.searchQuery)}".` : "No published posts found."}</p>
            </div>
        `;

        if (postsPagination) {
            postsPagination.style.display = total > 0 ? "flex" : "none";
        }
        updatePostsPaginationControls(0, 0, total);
        return;
    }

    postsList.innerHTML = "";

    posts.forEach((post) => {
        const card = document.createElement("article");
        card.className = "post-admin-card";

        // Media Thumbnail
        const mediaContainer = document.createElement("div");
        mediaContainer.className = "post-media-container";

        if (post.image_url) {
            const img = document.createElement("img");
            img.src = post.image_url;
            img.className = "post-admin-image";
            img.alt = post.caption ? post.caption.slice(0, 40) : "Post media";
            img.loading = "lazy";
            img.onerror = () => {
                mediaContainer.innerHTML = `
                    <div class="post-media-fallback">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-image"><rect x="3" y="3" width="18" height="18" rx="3" ry="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                        <span>Media unavailable</span>
                    </div>
                `;
            };
            mediaContainer.appendChild(img);
        } else {
            mediaContainer.innerHTML = `
                <div class="post-media-fallback">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-image"><rect x="3" y="3" width="18" height="18" rx="3" ry="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    <span>Text-only post</span>
                </div>
            `;
        }

        // Card Content Body
        const body = document.createElement("div");
        body.className = "post-card-body";

        // Author & Date Line
        const authorLine = document.createElement("div");
        authorLine.className = "post-author-line";

        const authorChip = document.createElement("div");
        authorChip.className = "author-chip";

        const authorAvatar = document.createElement("div");
        authorAvatar.className = "author-avatar-sm";
        renderAvatar(authorAvatar, post.profiles || { id: post.user_id }, { size: "xs", userId: post.user_id });

        const authorName = document.createElement("span");
        authorName.textContent = `@${post.profiles?.username || "user"}`;

        authorChip.appendChild(authorAvatar);
        authorChip.appendChild(authorName);

        const date = document.createElement("time");
        date.className = "post-timestamp";
        date.textContent = post.created_at ? new Date(post.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "Recently";

        authorLine.appendChild(authorChip);
        authorLine.appendChild(date);

        // Caption
        const caption = document.createElement("p");
        caption.className = "post-caption-text";
        caption.textContent = post.caption || "No caption provided.";

        // Footer Actions
        const footer = document.createElement("div");
        footer.className = "post-card-footer";

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "action-btn-danger";
        deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-trash"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg><span>Delete Post</span>`;

        deleteBtn.addEventListener("click", async () => {
            const confirmed = await showConfirmDialog({
                title: "Delete Published Post",
                message: "Are you sure you want to permanently delete this post and its comments from Inware?",
                confirmText: "Delete Post",
                isDangerous: true
            });

            if (!confirmed) return;

            deleteBtn.disabled = true;
            deleteBtn.textContent = "Deleting...";

            const { error } = await supabaseClient.rpc("admin_delete_post", {
                p_post_id: post.id
            });

            if (error) {
                console.error("Delete post error:", error);
                showToast(error.message || "Unable to delete post.", "error");
                deleteBtn.disabled = false;
                deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-trash"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg><span>Delete Post</span>`;
                return;
            }

            showToast("Post deleted successfully.", "success");

            // If the deleted record was the last on this page and page > 1, go back one page
            if (posts.length === 1 && postsState.page > 1) {
                postsState.page--;
            }

            loadPostsPage();
            loadStats();
        });

        footer.appendChild(deleteBtn);

        body.appendChild(authorLine);
        body.appendChild(caption);
        body.appendChild(footer);

        card.appendChild(mediaContainer);
        card.appendChild(body);
        postsList.appendChild(card);
    });

    if (postsPagination) postsPagination.style.display = "flex";
    const startRange = from + 1;
    const endRange = Math.min(from + posts.length, total);
    updatePostsPaginationControls(startRange, endRange, total);
}

function updatePostsPaginationControls(startRange, endRange, total) {
    const totalPages = Math.max(1, Math.ceil(total / postsState.pageSize));

    if (postsPageInfo) {
        postsPageInfo.textContent = total > 0
            ? `Showing ${startRange}–${endRange} of ${total.toLocaleString()} posts`
            : "No posts to display";
    }

    if (postsPageCurrent) {
        postsPageCurrent.textContent = `Page ${postsState.page} of ${totalPages}`;
    }

    if (postsPrevBtn) {
        postsPrevBtn.disabled = postsState.page <= 1 || postsState.isLoading;
    }

    if (postsNextBtn) {
        postsNextBtn.disabled = postsState.page >= totalPages || postsState.isLoading;
    }
}

// Post Pagination & Search Listeners
let postSearchTimer = null;
if (postSearch) {
    postSearch.addEventListener("input", () => {
        clearTimeout(postSearchTimer);
        const query = postSearch.value.trim();
        if (clearPostSearchBtn) {
            clearPostSearchBtn.style.display = query ? "flex" : "none";
        }
        postSearchTimer = setTimeout(() => {
            postsState.searchQuery = query;
            postsState.page = 1;
            loadPostsPage();
        }, 300);
    });

    postSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            clearTimeout(postSearchTimer);
            postsState.searchQuery = postSearch.value.trim();
            postsState.page = 1;
            loadPostsPage();
        }
    });
}

if (clearPostSearchBtn) {
    clearPostSearchBtn.addEventListener("click", () => {
        if (postSearch) {
            postSearch.value = "";
            clearPostSearchBtn.style.display = "none";
            postsState.searchQuery = "";
            postsState.page = 1;
            loadPostsPage();
            postSearch.focus();
        }
    });
}

if (postPageSize) {
    postPageSize.addEventListener("change", (e) => {
        postsState.pageSize = parseInt(e.target.value, 10) || 10;
        postsState.page = 1;
        loadPostsPage();
    });
}

if (refreshPostsBtn) {
    refreshPostsBtn.addEventListener("click", () => {
        loadPostsPage();
        loadStats();
    });
}

if (postsPrevBtn) {
    postsPrevBtn.addEventListener("click", () => {
        if (postsState.page > 1 && !postsState.isLoading) {
            postsState.page--;
            loadPostsPage();
        }
    });
}

if (postsNextBtn) {
    postsNextBtn.addEventListener("click", () => {
        const totalPages = Math.ceil(postsState.totalCount / postsState.pageSize);
        if (postsState.page < totalPages && !postsState.isLoading) {
            postsState.page++;
            loadPostsPage();
        }
    });
}

// ==========================================================================
// GROUP MANAGEMENT (SERVER-SIDE PAGINATION & SEARCH)
// ==========================================================================
async function loadGroupsPage() {
    if (!groupsList) return;

    groupsState.isLoading = true;
    const currentReq = ++groupsState.requestId;

    groupsList.innerHTML = `
        <div class="list-placeholder-state">
            <div class="spinner-ring sm"></div>
            <span>Fetching groups (Page ${groupsState.page})...</span>
        </div>
    `;

    if (groupsPrevBtn) groupsPrevBtn.disabled = true;
    if (groupsNextBtn) groupsNextBtn.disabled = true;

    try {
        const from = (groupsState.page - 1) * groupsState.pageSize;
        const to = from + groupsState.pageSize - 1;

        let query = supabaseClient
            .from("groups")
            .select("id, name, created_by, created_at", { count: "exact" });

        if (groupsState.searchQuery) {
            query = query.ilike("name", `%${groupsState.searchQuery}%`);
        }

        const result = await query
            .order("created_at", { ascending: false })
            .range(from, to);

        if (result.error) throw result.error;

        // Check for stale response
        if (currentReq !== groupsState.requestId) return;

        const groups = result.data || [];
        const total = result.count !== null ? result.count : groups.length;
        groupsState.totalCount = total;
        groupsState.isLoaded = true;

        if (groupsSectionCountBadge) {
            groupsSectionCountBadge.textContent = `${total.toLocaleString()} group${total === 1 ? "" : "s"}`;
        }

        renderGroups(groups, total, from);
    } catch (error) {
        if (currentReq !== groupsState.requestId) return;
        console.error("Groups load error:", error);
        groupsList.innerHTML = `
            <div class="list-error-state">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-block"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                <p>Failed to load groups: ${escapeHTML(error.message)}</p>
                <button type="button" class="admin-btn admin-btn-secondary" onclick="window.InwareAdmin.loadGroups()">Retry</button>
            </div>
        `;
        if (groupsPagination) groupsPagination.style.display = "none";
    } finally {
        if (currentReq === groupsState.requestId) {
            groupsState.isLoading = false;
        }
    }
}

function renderGroups(groups, total, from) {
    if (!groupsList) return;

    if (!groups.length) {
        groupsList.innerHTML = `
            <div class="list-empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-users"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                <p>${groupsState.searchQuery ? `No community groups found matching "${escapeHTML(groupsState.searchQuery)}".` : "No community groups found."}</p>
            </div>
        `;

        if (groupsPagination) {
            groupsPagination.style.display = total > 0 ? "flex" : "none";
        }
        updateGroupsPaginationControls(0, 0, total);
        return;
    }

    groupsList.innerHTML = "";

    groups.forEach((group) => {
        const row = document.createElement("div");
        row.className = "group-admin-row";

        const info = document.createElement("div");
        info.className = "group-info-block";

        const name = document.createElement("div");
        name.className = "group-title-line";
        name.textContent = group.name || "Unnamed Group";

        const meta = document.createElement("div");
        meta.className = "group-meta-line";
        const dateStr = group.created_at ? new Date(group.created_at).toLocaleString() : "Date unknown";
        meta.innerHTML = `<span>Created: ${dateStr}</span> <span class="mono-tag">ID: ${group.id.slice(0, 8)}...</span>`;

        info.appendChild(name);
        info.appendChild(meta);

        const controls = document.createElement("div");
        controls.className = "user-controls";

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "action-btn-danger user-action-btn";
        deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-trash"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg><span>Delete</span>`;

        deleteBtn.addEventListener("click", async () => {
            const confirmed = await showConfirmDialog({
                title: "Delete Community Group",
                message: `Are you sure you want to delete the group '${group.name || "this group"}'? All member linkages and messages will be removed.`,
                confirmText: "Delete Group",
                isDangerous: true
            });

            if (!confirmed) return;

            deleteBtn.disabled = true;
            deleteBtn.textContent = "Deleting...";

            const { error } = await supabaseClient.rpc("admin_delete_group", {
                p_group_id: group.id
            });

            if (error) {
                console.error("Delete group error:", error);
                showToast(error.message || "Unable to delete group.", "error");
                deleteBtn.disabled = false;
                deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-trash"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg><span>Delete</span>`;
                return;
            }

            showToast("Group deleted successfully.", "success");

            if (groups.length === 1 && groupsState.page > 1) {
                groupsState.page--;
            }

            loadGroupsPage();
            loadStats();
        });

        controls.appendChild(deleteBtn);
        row.appendChild(info);
        row.appendChild(controls);
        groupsList.appendChild(row);
    });

    if (groupsPagination) groupsPagination.style.display = "flex";
    const startRange = from + 1;
    const endRange = Math.min(from + groups.length, total);
    updateGroupsPaginationControls(startRange, endRange, total);
}

function updateGroupsPaginationControls(startRange, endRange, total) {
    const totalPages = Math.max(1, Math.ceil(total / groupsState.pageSize));

    if (groupsPageInfo) {
        groupsPageInfo.textContent = total > 0
            ? `Showing ${startRange}–${endRange} of ${total.toLocaleString()} groups`
            : "No groups to display";
    }

    if (groupsPageCurrent) {
        groupsPageCurrent.textContent = `Page ${groupsState.page} of ${totalPages}`;
    }

    if (groupsPrevBtn) {
        groupsPrevBtn.disabled = groupsState.page <= 1 || groupsState.isLoading;
    }

    if (groupsNextBtn) {
        groupsNextBtn.disabled = groupsState.page >= totalPages || groupsState.isLoading;
    }
}

// Group Pagination & Search Listeners
let groupSearchTimer = null;
if (groupSearch) {
    groupSearch.addEventListener("input", () => {
        clearTimeout(groupSearchTimer);
        const query = groupSearch.value.trim();
        if (clearGroupSearchBtn) {
            clearGroupSearchBtn.style.display = query ? "flex" : "none";
        }
        groupSearchTimer = setTimeout(() => {
            groupsState.searchQuery = query;
            groupsState.page = 1;
            loadGroupsPage();
        }, 300);
    });

    groupSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            clearTimeout(groupSearchTimer);
            groupsState.searchQuery = groupSearch.value.trim();
            groupsState.page = 1;
            loadGroupsPage();
        }
    });
}

if (clearGroupSearchBtn) {
    clearGroupSearchBtn.addEventListener("click", () => {
        if (groupSearch) {
            groupSearch.value = "";
            clearGroupSearchBtn.style.display = "none";
            groupsState.searchQuery = "";
            groupsState.page = 1;
            loadGroupsPage();
            groupSearch.focus();
        }
    });
}

if (groupPageSize) {
    groupPageSize.addEventListener("change", (e) => {
        groupsState.pageSize = parseInt(e.target.value, 10) || 10;
        groupsState.page = 1;
        loadGroupsPage();
    });
}

if (refreshGroupsBtn) {
    refreshGroupsBtn.addEventListener("click", () => {
        loadGroupsPage();
        loadStats();
    });
}

if (groupsPrevBtn) {
    groupsPrevBtn.addEventListener("click", () => {
        if (groupsState.page > 1 && !groupsState.isLoading) {
            groupsState.page--;
            loadGroupsPage();
        }
    });
}

if (groupsNextBtn) {
    groupsNextBtn.addEventListener("click", () => {
        const totalPages = Math.ceil(groupsState.totalCount / groupsState.pageSize);
        if (groupsState.page < totalPages && !groupsState.isLoading) {
            groupsState.page++;
            loadGroupsPage();
        }
    });
}

// ==========================================================================
// MESSAGE MANAGEMENT (SERVER-SIDE PAGINATION & SEARCH)
// ==========================================================================
async function loadMessagesPage() {
    if (!messagesList) return;

    messagesState.isLoading = true;
    const currentReq = ++messagesState.requestId;

    messagesList.innerHTML = `
        <div class="list-placeholder-state">
            <div class="spinner-ring sm"></div>
            <span>Fetching messages (Page ${messagesState.page})...</span>
        </div>
    `;

    if (messagesPrevBtn) messagesPrevBtn.disabled = true;
    if (messagesNextBtn) messagesNextBtn.disabled = true;

    try {
        const from = (messagesState.page - 1) * messagesState.pageSize;
        const to = from + messagesState.pageSize - 1;

        let query = supabaseClient
            .from("messages")
            .select("id, sender_id, receiver_id, text, created_at", { count: "exact" });

        if (messagesState.searchQuery) {
            query = query.ilike("text", `%${messagesState.searchQuery}%`);
        }

        const result = await query
            .order("created_at", { ascending: false })
            .range(from, to);

        if (result.error) throw result.error;

        // Check for stale response
        if (currentReq !== messagesState.requestId) return;

        const messages = result.data || [];
        const total = result.count !== null ? result.count : messages.length;
        messagesState.totalCount = total;
        messagesState.isLoaded = true;

        if (messagesSectionCountBadge) {
            messagesSectionCountBadge.textContent = `${total.toLocaleString()} message${total === 1 ? "" : "s"}`;
        }

        renderMessages(messages, total, from);
    } catch (error) {
        if (currentReq !== messagesState.requestId) return;
        console.error("Messages load error:", error);
        messagesList.innerHTML = `
            <div class="list-error-state">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-block"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                <p>Failed to load messages: ${escapeHTML(error.message)}</p>
                <button type="button" class="admin-btn admin-btn-secondary" onclick="window.InwareAdmin.loadMessages()">Retry</button>
            </div>
        `;
        if (messagesPagination) messagesPagination.style.display = "none";
    } finally {
        if (currentReq === messagesState.requestId) {
            messagesState.isLoading = false;
        }
    }
}

function renderMessages(messages, total, from) {
    if (!messagesList) return;

    if (!messages.length) {
        messagesList.innerHTML = `
            <div class="list-empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-chat"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8.5v.5z"/></svg>
                <p>${messagesState.searchQuery ? `No chat messages found matching "${escapeHTML(messagesState.searchQuery)}".` : "No chat messages found."}</p>
            </div>
        `;

        if (messagesPagination) {
            messagesPagination.style.display = total > 0 ? "flex" : "none";
        }
        updateMessagesPaginationControls(0, 0, total);
        return;
    }

    messagesList.innerHTML = "";

    messages.forEach((message) => {
        const row = document.createElement("div");
        row.className = "message-admin-row";

        const info = document.createElement("div");
        info.className = "message-info-block";

        const textBubble = document.createElement("div");
        textBubble.className = "message-bubble-preview";
        textBubble.textContent = message.text || "(Empty message attachment)";

        const meta = document.createElement("div");
        meta.className = "message-meta-line";
        const dateStr = message.created_at ? new Date(message.created_at).toLocaleString() : "Date unknown";
        meta.innerHTML = `
            <span>From: <code class="mono-tag">${message.sender_id ? message.sender_id.slice(0, 8) + '...' : 'Unknown'}</code></span>
            <span>To: <code class="mono-tag">${message.receiver_id ? message.receiver_id.slice(0, 8) + '...' : 'Group'}</code></span>
            <span>· ${dateStr}</span>
        `;

        info.appendChild(textBubble);
        info.appendChild(meta);

        const controls = document.createElement("div");
        controls.className = "user-controls";

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "action-btn-danger user-action-btn";
        deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-trash"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg><span>Delete</span>`;

        deleteBtn.addEventListener("click", async () => {
            const confirmed = await showConfirmDialog({
                title: "Delete Chat Message",
                message: "Are you sure you want to permanently delete this message record?",
                confirmText: "Delete Message",
                isDangerous: true
            });

            if (!confirmed) return;

            deleteBtn.disabled = true;
            deleteBtn.textContent = "Deleting...";

            const { error } = await supabaseClient.rpc("admin_delete_message", {
                p_message_id: message.id
            });

            if (error) {
                console.error("Delete message error:", error);
                showToast(error.message || "Unable to delete message.", "error");
                deleteBtn.disabled = false;
                deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-trash"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg><span>Delete</span>`;
                return;
            }

            showToast("Message deleted successfully.", "success");

            if (messages.length === 1 && messagesState.page > 1) {
                messagesState.page--;
            }

            loadMessagesPage();
            loadStats();
        });

        controls.appendChild(deleteBtn);
        row.appendChild(info);
        row.appendChild(controls);
        messagesList.appendChild(row);
    });

    if (messagesPagination) messagesPagination.style.display = "flex";
    const startRange = from + 1;
    const endRange = Math.min(from + messages.length, total);
    updateMessagesPaginationControls(startRange, endRange, total);
}

function updateMessagesPaginationControls(startRange, endRange, total) {
    const totalPages = Math.max(1, Math.ceil(total / messagesState.pageSize));

    if (messagesPageInfo) {
        messagesPageInfo.textContent = total > 0
            ? `Showing ${startRange}–${endRange} of ${total.toLocaleString()} messages`
            : "No messages to display";
    }

    if (messagesPageCurrent) {
        messagesPageCurrent.textContent = `Page ${messagesState.page} of ${totalPages}`;
    }

    if (messagesPrevBtn) {
        messagesPrevBtn.disabled = messagesState.page <= 1 || messagesState.isLoading;
    }

    if (messagesNextBtn) {
        messagesNextBtn.disabled = messagesState.page >= totalPages || messagesState.isLoading;
    }
}

// Message Pagination & Search Listeners
let messageSearchTimer = null;
if (messageSearch) {
    messageSearch.addEventListener("input", () => {
        clearTimeout(messageSearchTimer);
        const query = messageSearch.value.trim();
        if (clearMessageSearchBtn) {
            clearMessageSearchBtn.style.display = query ? "flex" : "none";
        }
        messageSearchTimer = setTimeout(() => {
            messagesState.searchQuery = query;
            messagesState.page = 1;
            loadMessagesPage();
        }, 300);
    });

    messageSearch.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            clearTimeout(messageSearchTimer);
            messagesState.searchQuery = messageSearch.value.trim();
            messagesState.page = 1;
            loadMessagesPage();
        }
    });
}

if (clearMessageSearchBtn) {
    clearMessageSearchBtn.addEventListener("click", () => {
        if (messageSearch) {
            messageSearch.value = "";
            clearMessageSearchBtn.style.display = "none";
            messagesState.searchQuery = "";
            messagesState.page = 1;
            loadMessagesPage();
            messageSearch.focus();
        }
    });
}

if (messagePageSize) {
    messagePageSize.addEventListener("change", (e) => {
        messagesState.pageSize = parseInt(e.target.value, 10) || 10;
        messagesState.page = 1;
        loadMessagesPage();
    });
}

if (refreshMessagesBtn) {
    refreshMessagesBtn.addEventListener("click", () => {
        loadMessagesPage();
        loadStats();
    });
}

if (messagesPrevBtn) {
    messagesPrevBtn.addEventListener("click", () => {
        if (messagesState.page > 1 && !messagesState.isLoading) {
            messagesState.page--;
            loadMessagesPage();
        }
    });
}

if (messagesNextBtn) {
    messagesNextBtn.addEventListener("click", () => {
        const totalPages = Math.ceil(messagesState.totalCount / messagesState.pageSize);
        if (messagesState.page < totalPages && !messagesState.isLoading) {
            messagesState.page++;
            loadMessagesPage();
        }
    });
}

// ==========================================================================
// REFRESH & SECURITY STATUS HANDLERS
// ==========================================================================
if (refreshAdminBtn) {
    refreshAdminBtn.addEventListener("click", async () => {
        if (isRefreshing) return;
        refreshAdminBtn.disabled = true;
        refreshAdminBtn.innerHTML = `
            <div class="spinner-ring sm"></div>
            <span>Refreshing...</span>
        `;

        try {
            await loadAllDashboardData();

            // Also reload active expanded management sections
            const reloadPromises = [];
            if (postsState.isExpanded) reloadPromises.push(loadPostsPage());
            if (groupsState.isExpanded) reloadPromises.push(loadGroupsPage());
            if (messagesState.isExpanded) reloadPromises.push(loadMessagesPage());

            if (reloadPromises.length) {
                await Promise.all(reloadPromises);
            }

            showToast("Admin dashboard data refreshed.", "success");
        } catch (err) {
            console.error("Refresh error:", err);
            showToast("Failed to refresh some metrics.", "error");
        } finally {
            refreshAdminBtn.disabled = false;
            refreshAdminBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="iw-icon iw-icon-refresh" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
                <span>Refresh Data</span>
            `;
        }
    });
}

if (adminSecurityBtn) {
    adminSecurityBtn.addEventListener("click", () => {
        if (!securityStatus) return;

        securityStatus.innerHTML = `
            <div style="display:flex;align-items:center;gap:9px;margin-bottom:10px;">
                <span style="color:#10b981;display:inline-flex;">${getIconSvg("shield", { size: 20 })}</span>
                <strong class="security-audit-title">Server-Side Security & Permissions Audit</strong>
            </div>
            <p>Admin privileges are enforced via PostgreSQL Row Level Security (RLS) and stored procedures:</p>
            <ul class="security-checklist">
                <li class="security-check-item">
                    <span class="security-check-icon" style="color:#10b981;">${getIconSvg("check", { size: 16 })}</span>
                    <div><strong>Authentication Check:</strong> Active session verified via <code>supabase.auth.getUser()</code>. Client ID: <code class="code-tag">${escapeHTML(currentAdminUser?.id || "verified")}</code>.</div>
                </li>
                <li class="security-check-item">
                    <span class="security-check-icon" style="color:#10b981;">${getIconSvg("check", { size: 16 })}</span>
                    <div><strong>Role Verification:</strong> Verified against <code>public.profiles.is_admin = true</code> on the server.</div>
                </li>
                <li class="security-check-item">
                    <span class="security-check-icon" style="color:#10b981;">${getIconSvg("check", { size: 16 })}</span>
                    <div><strong>Server-Side Pagination:</strong> Range queries limit transfer loads to 10/20/50 records per page without memory spikes.</div>
                </li>
                <li class="security-check-item">
                    <span class="security-check-icon" style="color:#10b981;">${getIconSvg("check", { size: 16 })}</span>
                    <div><strong>Destructive Operations:</strong> Secured via database RPC procedures (<code>admin_delete_user</code>, <code>admin_delete_post</code>, <code>admin_delete_group</code>, <code>admin_delete_message</code>).</div>
                </li>
                <li class="security-check-item">
                    <span class="security-check-icon" style="color:#f59e0b;">${getIconSvg("lock", { size: 16 })}</span>
                    <div><strong>Defense in Depth:</strong> Lazy loading keeps management panels collapsed until explicitly needed, preventing redundant queries.</div>
                </li>
            </ul>
        `;
    });
}

// Global hooks for console or external interactions
window.InwareAdmin = {
    loadUsers,
    loadPosts: loadPostsPage,
    loadGroups: loadGroupsPage,
    loadMessages: loadMessagesPage,
    loadStats,
    toggleSection
};

// ==========================================================================
// STARTUP LIFECYCLE (SECURITY FIRST: CHECK ADMIN BEFORE ANY DATA QUERIES)
// ==========================================================================
checkAdmin();
