// ============================
// INWARE SEARCH
// ============================
import {
    renderAvatar,
    initAvatarRemoteSync,
    resolveAvatarsForUsers
} from "./avatar.js";

const SUPABASE_URL =
    "https://iwsaqcopxhqizduvutdh.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_LUfYdLWIP1Gc83usTvUsFQ_VTjFmF_c";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

initAvatarRemoteSync(supabaseClient);


// ============================
// ELEMENTS
// ============================

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const clearBtn = document.getElementById("clearBtn");
const backBtn = document.getElementById("backBtn");

function escapeHTML(str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function renderSearchAvatar(element, user) {
    if (!element) return;
    renderAvatar(element, user, { size: "md", userId: user?.id });
}


// ============================
// LOGIN CHECK
// ============================

async function checkLogin() {

    const {
        data: { session },
        error
    } = await supabaseClient.auth.getSession();

    if (error || !session) {
        window.location.href = "index.html";
        return;
    }

    console.log("Search user:", session.user.email);
}


// ============================
// SEARCH USERS
// ============================

let searchDebounceTimer = null;
let currentSearchSeq = 0;

async function searchUsers() {
    const seq = ++currentSearchSeq;
    const query = searchInput.value.trim();

    if (!query) {
        searchResults.innerHTML = `
            <div class="empty-message">
                Search for users
            </div>
        `;
        clearBtn.style.display = "none";
        return;
    }

    clearBtn.style.display = "flex";

    const sanitizedQuery = query.replace(/[%(),.*"'\\]/g, "").trim();
    if (!sanitizedQuery) {
        searchResults.innerHTML = `
            <div class="empty-message">
                No users found
            </div>
        `;
        return;
    }

    searchResults.innerHTML = `
        <div class="empty-message">
            Searching...
        </div>
    `;

    // Query both username and display name for better discovery
    const { data, error } = await supabaseClient
        .from("profiles")
        .select("id, username, name, avatar_idx, is_blocked")
        .or(`username.ilike.%${sanitizedQuery}%,name.ilike.%${sanitizedQuery}%`)
        .limit(25);

    // Guard against out-of-order stale responses
    if (seq !== currentSearchSeq) {
        return;
    }

    if (error) {
        searchResults.innerHTML = `
            <div class="empty-message">
                Search error: ${escapeHTML(error.message)}
            </div>
        `;
        return;
    }

    const visibleUsers = (data || []).filter(u => u.is_blocked !== true);

    if (visibleUsers.length === 0) {
        searchResults.innerHTML = `
            <div class="empty-message">
                No users found
            </div>
        `;
        return;
    }

    searchResults.innerHTML = "";

    visibleUsers.forEach(function(user) {
        const firstLetter =
            (user.name || user.username || "U")
                .charAt(0)
                .toUpperCase();

        const userElement =
            document.createElement("div");

        userElement.className = "user-item";

        userElement.innerHTML = `
            <div class="user-avatar">
                ${escapeHTML(firstLetter)}
            </div>

            <div class="user-details">
                <strong>
                    @${escapeHTML(user.username || "user")}
                </strong>

                <small>
                    ${escapeHTML(user.name || "")}
                </small>
            </div>
        `;

        renderSearchAvatar(userElement.querySelector(".user-avatar"), user);

        userElement.addEventListener(
            "click",
            function () {
                window.location.href =
                    "profile.html?id=" + encodeURIComponent(user.id);
            }
        );

        searchResults.appendChild(userElement);
    });

    resolveAvatarsForUsers(
        supabaseClient,
        visibleUsers.map(u => u.id)
    ).catch(() => {});
}


// ============================
// INPUT (DEBOUNCED)
// ============================

searchInput.addEventListener(
    "input",
    function() {
        const hasValue = searchInput.value.trim().length > 0;
        clearBtn.style.display = hasValue ? "flex" : "none";
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(searchUsers, 250);
    }
);


// ============================
// CLEAR
// ============================

clearBtn.addEventListener(
    "click",
    function() {

        searchInput.value = "";
        clearTimeout(searchDebounceTimer);
        currentSearchSeq++;

        searchResults.innerHTML = `
            <div class="empty-message">
                Search for users
            </div>
        `;

        clearBtn.style.display = "none";

        searchInput.focus();

    }
);


// ============================
// BACK
// ============================

backBtn.addEventListener(
    "click",
    function() {

        window.location.href = "home.html";

    }
);


// ============================
// START
// ============================

checkLogin();
