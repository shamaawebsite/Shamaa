// auth.js

const API_BASE = window.location.origin;

// Returns logout text based on current language
function getLogoutText() {
    const lang = localStorage.getItem("lang") || "en";
    return lang === "ar" ? "تسجيل الخروج" : "Log Out";
}

async function handleAuthentication() {
    try {
        const response = await fetch(`${API_BASE}/profile`, {
            method: "GET",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Not authenticated");
        }

        const data = await response.json();

        // Only show profile on pages that have a login button (index.html)
        if ($("#login-button").length) {

            $("#login-button").hide();

            $(".profile").remove();

            $("#auth-container").append(`
                <div class="profile">
                    <div class="profile-dropdown">

                        <i class="fa-solid fa-user" id="profile-icon"></i>

                        <div class="dropdown-menu" id="dropdown-menu">
                            <p><strong>${data.name}</strong></p>
                            <p>${data.phone}</p>
                            <button id="logout-btn">
                                ${getLogoutText()}
                            </button>
                        </div>

                    </div>
                </div>
            `);
        }

        return data;

    } catch (error) {

        $(".profile").remove();
        $("#login-button").show();

        return null;
    }
}

// =========================
// EVENT LISTENERS
// =========================

// Open / close profile dropdown
$(document).on("click", "#profile-icon", function (e) {
    e.stopPropagation();
    $("#dropdown-menu").toggleClass("show");
});

// Close dropdown when clicking outside
$(document).on("click", function (e) {
    if (!$(e.target).closest(".profile-dropdown").length) {
        $("#dropdown-menu").removeClass("show");
    }
});

// Logout
$(document).on("click", "#logout-btn", async function () {

    try {

        const response = await fetch(`${API_BASE}/logout`, {
            method: "POST",
            credentials: "include",
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        alert(result.message);

        $(".profile").remove();
        $("#login-button").show();

    } catch (error) {
        console.error(error);
        alert("Error logging out.");
    }

});

// Run when page loads
$(document).ready(function () {
    handleAuthentication();
});