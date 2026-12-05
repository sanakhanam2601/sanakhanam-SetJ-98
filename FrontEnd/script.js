
/* ==========================================
   EVENTIFY - MUSIC EVENT MANAGEMENT SYSTEM
   ========================================== */

// API CONFIGURATION

const API_URL = "http://localhost:8080/api/music-events";

let events = [];

let alertTimer;


// DOM SHORTCUT

const $ = id => document.getElementById(id);


// LOAD EVENTS WHEN PAGE OPENS

document.addEventListener("DOMContentLoaded", loadEvents);


// ==========================================
// CONNECTION STATUS
// ==========================================

function setConnection(online) {

    $("statusDot").className =
        online ? "status-dot online" : "status-dot offline";

    $("statusText").textContent =
        online ? "API connected" : "API unavailable";
}


// ==========================================
// ALERT MESSAGE
// ==========================================

function showAlert(message, type = "success") {

    $("alertBox").textContent = message;

    $("alertBox").className = `alert ${type}`;

    clearTimeout(alertTimer);

    alertTimer = setTimeout(() => {
        $("alertBox").classList.add("hidden");
    }, 4500);
}


// ==========================================
// READ API RESPONSE
// ==========================================

async function readResponse(response) {

    const text = await response.text();

    if (!text) return null;

    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
}


function getErrorMessage(data, response) {

    if (typeof data === "string" && data.trim()) {
        return data;
    }

    if (data && typeof data === "object") {

        return data.message ||
            data.error ||
            data.detail ||
            `Request failed (${response.status})`;
    }

    return `Request failed (${response.status})`;
}


// ==========================================
// HTML SAFETY
// ==========================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[ch]);
}


// ==========================================
// STATUS BADGE
// ==========================================

function statusClass(status) {

    const normalized = String(status || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-");

    const allowed = [
        "upcoming",
        "ongoing",
        "completed",
        "cancelled"
    ];

    return allowed.includes(normalized)
        ? `status-${normalized}`
        : "status-upcoming";
}


// ==========================================
// LOAD EVENTS - GET
// ==========================================

async function loadEvents() {

    $("eventTableBody").innerHTML = `
        <tr>
            <td colspan="9" class="empty">
                Loading music events...
            </td>
        </tr>
    `;

    try {

        const response = await fetch(API_URL, {
            headers: {
                Accept: "application/json"
            }
        });

        const data = await readResponse(response);

        if (!response.ok) {
            throw new Error(getErrorMessage(data, response));
        }

        if (!Array.isArray(data)) {
            throw new Error("GET API must return a JSON array.");
        }

        events = data;

        setConnection(true);

        renderAll();

    } catch (error) {

        events = [];

        setConnection(false);

        updateStats();

        $("eventTableBody").innerHTML = `
            <tr>
                <td colspan="9" class="empty">
                    Unable to load events.
                    <br><br>
                    ${escapeHTML(error.message)}
                    <br><br>
                    Check whether your Spring Boot application is running.
                </td>
            </tr>
        `;

        $("recordCount").textContent =
            "Showing 0 events";

        showAlert(error.message, "error");
    }
}


// ==========================================
// RENDER ALL SECTIONS
// ==========================================

function renderAll() {

    updateStats();

    renderTable();
}


// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function updateStats() {

    const total = events.length;

    const upcoming = events.filter(
        e => String(e.eventStatus || "").toLowerCase() === "upcoming"
    ).length;

    const completed = events.filter(
        e => String(e.eventStatus || "").toLowerCase() === "completed"
    ).length;

    const totalPrice = events.reduce(
        (sum, e) => sum + (Number(e.ticketPrice) || 0), 0
    );

    const average = total > 0 ? totalPrice / total : 0;


    $("totalEvents").textContent = total;

    $("upcomingEvents").textContent = upcoming;

    $("completedEvents").textContent = completed;

    $("averagePrice").textContent =
        "₹" + average.toFixed(2);
}


// ==========================================
// DISPLAY EVENTS - GET
// ==========================================

function renderTable() {

    const query = $("searchInput").value.trim().toLowerCase();

    const genreFilter = $("genreFilter").value.toLowerCase();

    const statusFilter = $("statusFilter").value.toLowerCase();


    const rows = events.filter(event => {

        const searchable = [

            event.eventName,
            event.artistName,
            event.musicGenre,
            event.venue,
            event.city,
            event.eventStatus

        ].join(" ").toLowerCase();


        const genreMatches =
            !genreFilter ||
            String(event.musicGenre || "").toLowerCase() === genreFilter;

        const statusMatches =
            !statusFilter ||
            String(event.eventStatus || "").toLowerCase() === statusFilter;


        return searchable.includes(query) &&
            genreMatches &&
            statusMatches;
    });


    if (!rows.length) {

        $("eventTableBody").innerHTML = `
            <tr>
                <td colspan="9" class="empty">
                    No music events found.
                    <br><br>
                    Try changing your search or filters.
                </td>
            </tr>
        `;

    } else {

        $("eventTableBody").innerHTML =
            rows.map(event => {

                const status = String(event.eventStatus || "Upcoming");

                return `
                    <tr>

                        <td>
                            <div class="event-title">
                                🎵 ${escapeHTML(event.eventName)}
                            </div>

                            <div class="event-id">
                                Event ID: ${escapeHTML(event.eventId)}
                            </div>
                        </td>

                        <td>
                            🎤 ${escapeHTML(event.artistName)}
                        </td>

                        <td>
                            <span class="genre-badge">
                                ${escapeHTML(event.musicGenre)}
                            </span>
                        </td>

                        <td>
                            ${escapeHTML(event.venue)}
                        </td>

                        <td>
                            📍 ${escapeHTML(event.city)}
                        </td>

                        <td>
                            📅 ${escapeHTML(event.eventDate)}
                        </td>

                        <td>
                            <span class="price">
                                ₹${escapeHTML(event.ticketPrice)}
                            </span>
                        </td>

                        <td>
                            <span class="status-badge ${statusClass(status)}">
                                ${escapeHTML(status)}
                            </span>
                        </td>

                        <td>
                            <div class="action-group">

                                <button
                                    class="action-btn view-btn"
                                    data-action="view"
                                    data-id="${escapeHTML(event.eventId)}">
                                    View
                                </button>

                                <button
                                    class="action-btn edit-btn"
                                    data-action="edit"
                                    data-id="${escapeHTML(event.eventId)}">
                                    Edit
                                </button>

                                <button
                                    class="action-btn delete-btn"
                                    data-action="delete"
                                    data-id="${escapeHTML(event.eventId)}">
                                    Delete
                                </button>

                            </div>
                        </td>

                    </tr>
                `;

            }).join("");
    }


    $("recordCount").textContent =
        `Showing ${rows.length} of ${events.length} events`;
}


// ==========================================
// OPEN ADD EVENT FORM
// ==========================================

function openAddForm() {

    $("eventForm").reset();

    $("eventId").value = "";

    $("modalTitle").textContent =
        "Create a new event";

    $("saveBtn").textContent =
        "Create Event";

    $("modalOverlay").classList.remove("hidden");

    $("eventName").focus();
}


// ==========================================
// OPEN EDIT EVENT FORM
// ==========================================

function openEditForm(id) {

    const event = events.find(
        item => String(item.eventId) === String(id)
    );

    if (!event) {

        showAlert(
            "Event not found. Refresh and try again.",
            "error"
        );

        return;
    }


    $("eventId").value = event.eventId;

    $("eventName").value = event.eventName ?? "";

    $("artistName").value = event.artistName ?? "";

    $("musicGenre").value = event.musicGenre ?? "";

    $("venue").value = event.venue ?? "";

    $("city").value = event.city ?? "";

    $("eventDate").value = event.eventDate ?? "";

    $("ticketPrice").value = event.ticketPrice ?? "";

    $("eventStatus").value = event.eventStatus ?? "Upcoming";


    $("modalTitle").textContent =
        "Update event details";

    $("saveBtn").textContent =
        "Update Event";

    $("modalOverlay").classList.remove("hidden");

    $("eventName").focus();
}


// ==========================================
// CLOSE FORM
// ==========================================

function closeForm() {

    $("modalOverlay").classList.add("hidden");

    $("eventForm").reset();

    $("eventId").value = "";
}


// ==========================================
// GET FORM DATA
// ==========================================

function getFormData() {

    return {

        eventName:
            $("eventName").value.trim(),

        artistName:
            $("artistName").value.trim(),

        musicGenre:
            $("musicGenre").value,

        venue:
            $("venue").value.trim(),

        city:
            $("city").value.trim(),

        eventDate:
            $("eventDate").value,

        ticketPrice:
            Number($("ticketPrice").value),

        eventStatus:
            $("eventStatus").value

    };
}


// ==========================================
// FORM VALIDATION
// ==========================================

function validateForm(data) {

    if (
        !data.eventName ||
        !data.artistName ||
        !data.musicGenre ||
        !data.venue ||
        !data.city ||
        !data.eventDate ||
        !data.eventStatus
    ) {
        return "Please complete all required fields.";
    }

    if (
        !Number.isFinite(data.ticketPrice) ||
        data.ticketPrice < 0
    ) {
        return "Ticket price cannot be negative.";
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.eventDate)) {
        return "Please select a valid event date.";
    }

    return "";
}


// ==========================================
// POST AND PUT OPERATIONS
// ==========================================

$("eventForm").addEventListener("submit", async event => {

    event.preventDefault();

    const id = $("eventId").value;

    const editing = Boolean(id);

    const data = getFormData();

    const error = validateForm(data);


    if (error) {

        showAlert(error, "error");

        return;
    }


    $("saveBtn").disabled = true;

    $("saveBtn").textContent =
        editing ? "Updating..." : "Creating...";


    try {

        const response = await fetch(
            editing
                ? `${API_URL}/${encodeURIComponent(id)}`
                : API_URL,
            {
                method: editing ? "PUT" : "POST",

                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },

                body: JSON.stringify(data)
            }
        );


        const result = await readResponse(response);

        if (!response.ok) {

            throw new Error(getErrorMessage(result, response));
        }


        closeForm();

        await loadEvents();

        showAlert(
            editing
                ? "Music event updated successfully! 🎉"
                : "New music event created successfully! 🎵",
            "success"
        );


    } catch (error) {

        showAlert(error.message, "error");

    } finally {

        $("saveBtn").disabled = false;

        $("saveBtn").textContent =
            editing ? "Update Event" : "Create Event";
    }

});


// ==========================================
// GET EVENT BY ID
// ==========================================

async function viewEvent(id) {

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                headers: {
                    Accept: "application/json"
                }
            }
        );


        const event = await readResponse(response);

        if (!response.ok) {

            throw new Error(getErrorMessage(event, response));
        }

        if (!event || typeof event !== "object") {

            throw new Error("Event details could not be read.");
        }


        const details = [

            ["Event ID", event.eventId],

            ["Event name", event.eventName],

            ["Artist name", event.artistName],

            ["Music genre", event.musicGenre],

            ["Venue", event.venue],

            ["City", event.city],

            ["Event date", event.eventDate],

            ["Ticket price", `₹${event.ticketPrice ?? "—"}`],

            ["Event status", event.eventStatus]

        ];


        $("viewDetails").innerHTML = details.map(([label, value]) => {

            return `
                <div class="detail-card">

                    <div class="detail-label">
                        ${escapeHTML(label)}
                    </div>

                    <div class="detail-value">
                        ${escapeHTML(value ?? "—")}
                    </div>

                </div>
            `;

        }).join("");


        $("viewOverlay").classList.remove("hidden");


    } catch (error) {

        showAlert(error.message, "error");
    }

}


// ==========================================
// CLOSE VIEW MODAL
// ==========================================

function closeView() {

    $("viewOverlay").classList.add("hidden");
}


// ==========================================
// DELETE EVENT
// ==========================================

async function deleteEvent(id) {

    const event = events.find(
        item => String(item.eventId) === String(id)
    );


    if (!event) {

        showAlert(
            "Event not found. Refresh and try again.",
            "error"
        );

        return;
    }


    const confirmed = window.confirm(
        `Are you sure you want to delete "${event.eventName}"?`
    );


    if (!confirmed) return;


    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                method: "DELETE",

                headers: {
                    Accept: "application/json"
                }
            }
        );


        const result = await readResponse(response);

        if (!response.ok) {

            throw new Error(getErrorMessage(result, response));
        }


        await loadEvents();

        showAlert(
            "Music event deleted successfully.",
            "success"
        );


    } catch (error) {

        showAlert(error.message, "error");
    }

}


// ==========================================
// TABLE ACTIONS
// ==========================================

$("eventTableBody").addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;


    if (button.dataset.action === "view") {
        viewEvent(id);
    }

    if (button.dataset.action === "edit") {
        openEditForm(id);
    }

    if (button.dataset.action === "delete") {
        deleteEvent(id);
    }

});


// ==========================================
// BUTTON EVENTS
// ==========================================

$("addBtn").addEventListener("click", openAddForm);

$("refreshBtn").addEventListener("click", loadEvents);

$("closeBtn").addEventListener("click", closeForm);

$("cancelBtn").addEventListener("click", closeForm);

$("closeViewBtn").addEventListener("click", closeView);

$("closeViewAction").addEventListener("click", closeView);


// ==========================================
// SEARCH
// ==========================================

$("searchInput").addEventListener("input", renderTable);


// ==========================================
// FILTERS
// ==========================================

$("genreFilter").addEventListener("change", renderTable);

$("statusFilter").addEventListener("change", renderTable);


// ==========================================
// CLICK OUTSIDE MODAL TO CLOSE
// ==========================================

$("modalOverlay").addEventListener("click", event => {

    if (event.target === $("modalOverlay")) {
        closeForm();
    }

});


$("viewOverlay").addEventListener("click", event => {

    if (event.target === $("viewOverlay")) {
        closeView();
    }

});


// ==========================================
// ESCAPE KEY
// ==========================================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeForm();

        closeView();
    }

});
