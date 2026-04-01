const UNIT_SUPERINTENDENT = "PROTECTED AREA SUPERINTENDENT";
const UNIT_BIODIVERSITY = "BIODIVERSITY PROTECTION, LAW ENFORCEMENT & MONITORING SECTION";
const UNIT_CONSERVATION = "CONSERVATION, REGULATION AND DEVELOPMENT SECTION";
const UNIT_ADMIN = "ADMINISTRATIVE AND MANAGEMENT BOARD SUPPORT SECTION";
const UNIT_ORDER = [
    UNIT_SUPERINTENDENT,
    UNIT_BIODIVERSITY,
    UNIT_CONSERVATION,
    UNIT_ADMIN
];
const DEFAULT_ANNOUNCEMENT = "Please update office, leave, and travel statuses before the daily reporting cycle.";
const ANNOUNCEMENT_STORAGE_KEY = "mibnp_pamo_announcement";
const THEME_STORAGE_KEY = "mibnp_pamo_theme";
const STATUS_ORDER = ["Absent", "Late", "On Travel", "On Leave", "In Office"];
const DEFAULT_WEATHER = {
    value: "--",
    meta: "Weather unavailable"
};
const DEFAULT_COORDINATES = {
    latitude: 12.8797,
    longitude: 121.774
};

const defaultStaff = [
    { id: 1, name: "Adrian Velasco", role: "PAMO Superintendent", unit: UNIT_SUPERINTENDENT, status: "In Office", birthday: "1988-03-25", location: "Main Office", note: "Executive desk" },
    { id: 2, name: "Bea Navarro", role: "Executive Assistant", unit: UNIT_SUPERINTENDENT, status: "In Office", birthday: "1991-09-17", location: "Main Office", note: "Front office support" },
    { id: 3, name: "Carlos Dela Cruz", role: "Planning Officer III", unit: UNIT_SUPERINTENDENT, status: "On Travel", birthday: "1989-05-12", location: "Regional Meeting", note: "Planning workshop" },
    { id: 4, name: "Daphne Ignacio", role: "Administrative Officer IV", unit: UNIT_ADMIN, status: "In Office", birthday: "1990-11-03", location: "Admin Office", note: "Admin operations" },
    { id: 5, name: "Ethan Solis", role: "Budget Analyst", unit: UNIT_ADMIN, status: "On Leave", birthday: "1993-01-08", location: "Leave", note: "Personal leave" },
    { id: 6, name: "Faith Manalo", role: "HR Management Officer", unit: UNIT_ADMIN, status: "In Office", birthday: "1992-03-25", location: "HR Office", note: "HR desk" },
    { id: 7, name: "Gino Alonzo", role: "Records Officer", unit: UNIT_ADMIN, status: "In Office", birthday: "1994-07-10", location: "Records Room", note: "Records filing" },
    { id: 8, name: "Hannah Pineda", role: "IT Support Specialist", unit: UNIT_ADMIN, status: "On Travel", birthday: "1996-04-21", location: "Satellite Site", note: "Equipment setup" },
    { id: 9, name: "Ian Robles", role: "Procurement Assistant", unit: UNIT_ADMIN, status: "In Office", birthday: "1995-12-09", location: "Supply Office", note: "Supply checking" },
    { id: 10, name: "Jessa Lim", role: "Cash Clerk", unit: UNIT_ADMIN, status: "On Leave", birthday: "1990-06-06", location: "Leave", note: "Medical leave" },
    { id: 11, name: "Kurt Mendoza", role: "Protected Area Specialist", unit: UNIT_BIODIVERSITY, status: "In Office", birthday: "1988-02-19", location: "Operations Room", note: "Status reports" },
    { id: 12, name: "Lara Francisco", role: "Wildlife Monitoring Officer", unit: UNIT_BIODIVERSITY, status: "On Travel", birthday: "1992-08-15", location: "Habitat Sector 2", note: "Field monitoring" },
    { id: 13, name: "Miguel Santos", role: "GIS Analyst", unit: UNIT_BIODIVERSITY, status: "In Office", birthday: "1991-10-01", location: "GIS Lab", note: "Map updates" },
    { id: 14, name: "Nina Torres", role: "Conservation Planner", unit: UNIT_CONSERVATION, status: "In Office", birthday: "1993-03-01", location: "Planning Office", note: "Action plans" },
    { id: 15, name: "Omar Javier", role: "Research Assistant", unit: UNIT_BIODIVERSITY, status: "On Leave", birthday: "1997-07-28", location: "Leave", note: "Vacation leave" },
    { id: 16, name: "Paula Gomez", role: "Chief Ranger", unit: UNIT_BIODIVERSITY, status: "In Office", birthday: "1987-05-23", location: "Ranger Office", note: "Ranger briefing" },
    { id: 17, name: "Quincy Ramos", role: "Ranger I", unit: UNIT_BIODIVERSITY, status: "On Travel", birthday: "1995-09-02", location: "North Patrol", note: "Joint patrol" },
    { id: 18, name: "Ria Benitez", role: "Ranger II", unit: UNIT_BIODIVERSITY, status: "On Travel", birthday: "1994-11-29", location: "Marine Patrol", note: "Marine patrol" },
    { id: 19, name: "Samuel Ortega", role: "Enforcement Officer", unit: UNIT_BIODIVERSITY, status: "In Office", birthday: "1990-04-09", location: "Compliance Office", note: "Case files" },
    { id: 20, name: "Trina Valdez", role: "Ranger Logistics Coordinator", unit: UNIT_BIODIVERSITY, status: "In Office", birthday: "1992-01-14", location: "Motor Pool", note: "Vehicle dispatch" },
    { id: 21, name: "Ulysses Mercado", role: "Coastal Resource Officer", unit: UNIT_CONSERVATION, status: "On Travel", birthday: "1991-03-30", location: "Eastern Reef Zone", note: "Reef visit" },
    { id: 22, name: "Vanessa Cruz", role: "Marine Biologist", unit: UNIT_CONSERVATION, status: "In Office", birthday: "1993-02-04", location: "Marine Lab", note: "Sample review" },
    { id: 23, name: "Warren Sison", role: "Boat Operations Officer", unit: UNIT_CONSERVATION, status: "In Office", birthday: "1989-12-12", location: "Dock Office", note: "Boat check" },
    { id: 24, name: "Xyra Bautista", role: "Fisheries Technician", unit: UNIT_CONSERVATION, status: "On Leave", birthday: "1996-08-22", location: "Leave", note: "Offset leave" },
    { id: 25, name: "Yuri Mendoza", role: "Ocean Data Encoder", unit: UNIT_CONSERVATION, status: "In Office", birthday: "1994-06-18", location: "Data Office", note: "Data entry" },
    { id: 26, name: "Zara Aquino", role: "Community Relations Officer", unit: UNIT_CONSERVATION, status: "In Office", birthday: "1992-10-30", location: "Community Desk", note: "Stakeholder support" },
    { id: 27, name: "Alden Perez", role: "IEC Specialist", unit: UNIT_CONSERVATION, status: "On Travel", birthday: "1995-07-16", location: "Barangay Outreach", note: "IEC session" },
    { id: 28, name: "Bianca Flores", role: "Livelihood Program Officer", unit: UNIT_CONSERVATION, status: "In Office", birthday: "1991-11-15", location: "Programs Office", note: "Program tracking" },
    { id: 29, name: "Cedric Noble", role: "Volunteer Coordinator", unit: UNIT_CONSERVATION, status: "On Leave", birthday: "1993-03-14", location: "Leave", note: "Offset leave" },
    { id: 30, name: "Denise Roman", role: "Social Development Aide", unit: UNIT_CONSERVATION, status: "In Office", birthday: "1997-05-20", location: "Frontline Desk", note: "Materials prep" },
    { id: 31, name: "Emil Jacinto", role: "Finance Officer", unit: UNIT_ADMIN, status: "In Office", birthday: "1988-09-19", location: "Finance Office", note: "Expense review" },
    { id: 32, name: "Farah Delos Reyes", role: "Accounting Analyst", unit: UNIT_ADMIN, status: "In Office", birthday: "1992-04-04", location: "Accounting Office", note: "Posting records" },
    { id: 33, name: "Gareth Villanueva", role: "Audit Liaison", unit: UNIT_ADMIN, status: "On Travel", birthday: "1990-01-27", location: "Provincial Capitol", note: "Compliance visit" },
    { id: 34, name: "Hillary Ponce", role: "Payroll Assistant", unit: UNIT_ADMIN, status: "In Office", birthday: "1994-03-07", location: "Payroll Office", note: "Payroll validation" },
    { id: 35, name: "Isaac Lopez", role: "Bookkeeping Clerk", unit: UNIT_ADMIN, status: "On Leave", birthday: "1996-12-24", location: "Leave", note: "Emergency leave" },
    { id: 36, name: "Jade Serrano", role: "Legal Officer", unit: UNIT_ADMIN, status: "In Office", birthday: "1991-08-11", location: "Legal Office", note: "Document review" },
    { id: 37, name: "Kean Villarta", role: "Compliance Specialist", unit: UNIT_CONSERVATION, status: "On Travel", birthday: "1993-10-08", location: "Inspection Site 4", note: "Inspection support" },
    { id: 38, name: "Lianne Co", role: "Document Controller", unit: UNIT_ADMIN, status: "In Office", birthday: "1990-02-26", location: "Records Annex", note: "Document archive" },
    { id: 39, name: "Marco Relova", role: "Case Monitoring Aide", unit: UNIT_BIODIVERSITY, status: "In Office", birthday: "1992-06-25", location: "Compliance Office", note: "Case tracking" },
    { id: 40, name: "Nessa Tupaz", role: "Permit Evaluator", unit: UNIT_CONSERVATION, status: "On Leave", birthday: "1995-11-20", location: "Leave", note: "Personal leave" },
    { id: 41, name: "Owen Cabrera", role: "Facilities Supervisor", unit: UNIT_ADMIN, status: "In Office", birthday: "1989-09-06", location: "Facilities Office", note: "Building checks" },
    { id: 42, name: "Patricia Yulo", role: "Fleet Dispatcher", unit: UNIT_ADMIN, status: "In Office", birthday: "1991-05-05", location: "Motor Pool", note: "Trip dispatch" },
    { id: 43, name: "Ramon Paredes", role: "Supply Custodian", unit: UNIT_ADMIN, status: "On Travel", birthday: "1994-07-04", location: "Outpost Site A", note: "Supply delivery" },
    { id: 44, name: "Sofia Domingo", role: "Building Maintenance Lead", unit: UNIT_ADMIN, status: "In Office", birthday: "1990-03-18", location: "Maintenance Deck", note: "Maintenance work" },
    { id: 45, name: "Tomas Acedo", role: "Utility Support Staff", unit: UNIT_ADMIN, status: "On Leave", birthday: "1998-01-30", location: "Leave", note: "Approved leave" },
    { id: 46, name: "Una Fajardo", role: "Monitoring & Evaluation Officer", unit: UNIT_ADMIN, status: "In Office", birthday: "1992-04-12", location: "Analytics Room", note: "Dashboard checks" },
    { id: 47, name: "Vince Arboleda", role: "Data Quality Analyst", unit: UNIT_ADMIN, status: "On Travel", birthday: "1993-10-26", location: "Partner Office", note: "Data reconciliation" },
    { id: 48, name: "Willa Estrella", role: "Dashboard Specialist", unit: UNIT_ADMIN, status: "In Office", birthday: "1994-12-03", location: "BI Workstation", note: "Screen refresh" },
    { id: 49, name: "Xander Luy", role: "Reporting Associate", unit: UNIT_ADMIN, status: "In Office", birthday: "1991-02-13", location: "Reporting Desk", note: "Daily report" },
    { id: 50, name: "Yana Evangelista", role: "Records Validation Clerk", unit: UNIT_ADMIN, status: "On Leave", birthday: "1996-06-29", location: "Leave", note: "Family leave" }
];

const state = {
    staff: [],
    announcement: DEFAULT_ANNOUNCEMENT,
    viewerSearch: "",
    viewerStatus: "All",
    adminSearch: "",
    selectedId: null,
    currentView: "viewer",
    pendingAction: null,
    isLoading: false,
    lastUpdatedAt: null,
    weather: { ...DEFAULT_WEATHER },
    auth: {
        authenticated: false,
        username: null,
        role: "viewer"
    }
};

const el = {
    themeToggle: document.querySelector("[data-theme-toggle]"),
    themeToggleText: document.querySelector("[data-theme-toggle-text]"),
    roleChip: document.querySelector("[data-role-chip]"),
    roleChipText: document.querySelector("[data-role-chip-text]"),
    liveTime: document.querySelector("[data-live-time]"),
    liveDate: document.querySelector("[data-live-date]"),
    totalCount: document.querySelector("[data-total-count]"),
    officeCount: document.querySelector("[data-office-count]"),
    leaveCount: document.querySelector("[data-leave-count]"),
    travelCount: document.querySelector("[data-travel-count]"),
    absentCount: document.querySelector("[data-absent-count]"),
    lateCount: document.querySelector("[data-late-count]"),
    presentRate: document.querySelector("[data-present-rate]"),
    attentionCount: document.querySelector("[data-attention-count]"),
    weatherValue: document.querySelector("[data-weather-value]"),
    weatherMeta: document.querySelector("[data-weather-meta]"),
    syncStatus: document.querySelector("[data-sync-status]"),
    announcementPanel: document.querySelector("[data-announcement-panel]"),
    announcementText: document.querySelector("[data-announcement-text]"),
    viewerBoard: document.querySelector("[data-viewer-board]"),
    viewerSearch: document.querySelector("[data-viewer-search]"),
    viewerStatusFilter: document.querySelector("[data-viewer-status-filter]"),
    adminSearch: document.querySelector("[data-admin-search]"),
    adminList: document.querySelector("[data-admin-list]"),
    adminForm: document.querySelector("[data-admin-form]"),
    adminWorkspace: document.querySelector("[data-admin-workspace]"),
    adminLoginPanel: document.querySelector("[data-admin-login-panel]"),
    logoutButton: document.querySelector("[data-logout-button]"),
    confirmModal: document.querySelector("[data-confirm-modal]"),
    confirmTitle: document.querySelector("[data-confirm-title]"),
    confirmMessage: document.querySelector("[data-confirm-message]"),
    confirmCancel: document.querySelector("[data-confirm-cancel]"),
    confirmOk: document.querySelector("[data-confirm-ok]"),
    newStaff: document.querySelector("[data-new-staff]"),
    resetForm: document.querySelector("[data-reset-form]"),
    deleteStaff: document.querySelector("[data-delete-staff]"),
    photoPreview: document.querySelector("[data-photo-preview]"),
    photoFile: document.querySelector("[data-photo-file]"),
    announcementInput: document.querySelector("[data-announcement-input]"),
    announcementSave: document.querySelector("[data-announcement-save]"),
    announcementReset: document.querySelector("[data-announcement-reset]"),
    announcementStatus: document.querySelector("[data-announcement-status]"),
    unitSelect: document.querySelector("[data-unit-select]"),
    viewButtons: Array.from(document.querySelectorAll("[data-view-button]")),
    screens: Array.from(document.querySelectorAll("[data-screen]"))
};

function populateUnitOptions() {
    if (!el.unitSelect) return;
    el.unitSelect.innerHTML = UNIT_ORDER.map((unit) => `<option value="${unit}">${unit}</option>`).join("");
}

function normalizeUnitName(unit) {
    if (unit === UNIT_SUPERINTENDENT || unit === UNIT_BIODIVERSITY || unit === UNIT_CONSERVATION || unit === UNIT_ADMIN) {
        return unit;
    }

    if (unit === "Executive Office") return UNIT_SUPERINTENDENT;
    if (unit === "Biodiversity Protection" || unit === "Enforcement & Ranger Unit") return UNIT_BIODIVERSITY;
    if (unit === "Coastal & Marine" || unit === "Community Programs" || unit === "Legal & Compliance") return UNIT_CONSERVATION;
    return UNIT_ADMIN;
}

function normalizeStaffUnit(staff) {
    return {
        ...staff,
        unit: normalizeUnitName(staff.unit)
    };
}

async function apiRequest(path, options = {}) {
    const response = await fetch(path, {
        credentials: "same-origin",
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        },
        ...options
    });

    if (!response.ok) {
        let message = "Request failed.";
        try {
            const payload = await response.json();
            if (payload?.error) {
                message = payload.error;
            }
        } catch {
            message = response.statusText || message;
        }
        const error = new Error(message);
        error.status = response.status;
        throw error;
    }

    return response.status === 204 ? null : response.json();
}

async function fetchStaffFromServer() {
    try {
        const staff = await apiRequest("/api/staff");
        state.staff = Array.isArray(staff) ? staff.map(normalizeStaffUnit) : defaultStaff.map(normalizeStaffUnit);
    } catch (error) {
        console.warn("Falling back to bundled staff data.", error);
        state.staff = defaultStaff.map(normalizeStaffUnit);
    }
    state.staff.sort((a, b) => a.name.localeCompare(b.name));
    state.lastUpdatedAt = new Date();
}

async function fetchBootstrapFromServer() {
    const payload = await apiRequest("/api/bootstrap");
    state.auth.authenticated = Boolean(payload?.auth?.authenticated);
    state.auth.username = payload?.auth?.username || null;
    state.auth.role = payload?.auth?.role || "viewer";
    state.announcement = String(payload?.settings?.announcement || DEFAULT_ANNOUNCEMENT).trim() || DEFAULT_ANNOUNCEMENT;
    state.staff = Array.isArray(payload?.staff)
        ? payload.staff.map(normalizeStaffUnit)
        : defaultStaff.map(normalizeStaffUnit);
    state.staff.sort((a, b) => a.name.localeCompare(b.name));
    state.lastUpdatedAt = new Date();
}

async function fetchSettingsFromServer() {
    try {
        const settings = await apiRequest("/api/settings");
        state.announcement = String(settings?.announcement || DEFAULT_ANNOUNCEMENT).trim() || DEFAULT_ANNOUNCEMENT;
    } catch (error) {
        console.warn("Using default announcement settings.", error);
        state.announcement = readAnnouncementFallback() || DEFAULT_ANNOUNCEMENT;
    }
}

async function fetchAuthSession() {
    try {
        const payload = await apiRequest("/api/auth/session");
        state.auth.authenticated = Boolean(payload?.authenticated);
        state.auth.username = payload?.username || null;
        state.auth.role = payload?.role || "viewer";
    } catch (error) {
        console.warn("Auth session unavailable. Viewer mode only.", error);
        state.auth.authenticated = false;
        state.auth.username = null;
        state.auth.role = "viewer";
    }
}

function formatClock() {
    return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    }).format(new Date());
}

function formatDate() {
    return new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(new Date());
}

function statusClass(status) {
    if (status === "In Office") return "office";
    if (status === "On Leave") return "leave";
    if (status === "On Travel") return "travel";
    if (status === "Absent") return "absent";
    return "late";
}

function statusPriority(status) {
    const index = STATUS_ORDER.indexOf(status);
    return index === -1 ? STATUS_ORDER.length : index;
}

function formatTimeStamp(date) {
    return new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    }).format(date);
}

function weatherLabelFromCode(code) {
    const map = {
        0: "Clear",
        1: "Mostly Clear",
        2: "Partly Cloudy",
        3: "Cloudy",
        45: "Fog",
        48: "Fog",
        51: "Light Drizzle",
        53: "Drizzle",
        55: "Heavy Drizzle",
        61: "Light Rain",
        63: "Rain",
        65: "Heavy Rain",
        71: "Light Snow",
        73: "Snow",
        75: "Heavy Snow",
        80: "Rain Showers",
        81: "Rain Showers",
        82: "Heavy Showers",
        95: "Thunderstorm"
    };
    return map[code] || "Forecast";
}

function updateWeatherState(current) {
    state.weather = current || { ...DEFAULT_WEATHER };
}

async function fetchWeatherForecast() {
    let latitude = DEFAULT_COORDINATES.latitude;
    let longitude = DEFAULT_COORDINATES.longitude;

    try {
        if (navigator.geolocation) {
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    enableHighAccuracy: false,
                    timeout: 4000,
                    maximumAge: 1000 * 60 * 30
                });
            });
            latitude = position.coords.latitude;
            longitude = position.coords.longitude;
        }
    } catch {
        // Fall back to office-area coordinates when browser location is unavailable.
    }

    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&timezone=auto`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Weather request failed.");
        }

        const payload = await response.json();
        const temperature = Math.round(payload?.current?.temperature_2m ?? NaN);
        const weatherCode = Number(payload?.current?.weather_code);
        if (Number.isNaN(temperature)) {
            throw new Error("Invalid weather payload.");
        }

        updateWeatherState({
            value: `${temperature}°C`,
            meta: weatherLabelFromCode(weatherCode)
        });
    } catch {
        updateWeatherState({
            value: "--",
            meta: "Forecast unavailable"
        });
    }
}

function initials(name) {
    return name
        .split(" ")
        .slice(0, 2)
        .map((part) => part[0] || "")
        .join("")
        .toUpperCase();
}

function avatarDataUrl(name, status) {
    const palette =
        status === "In Office"
            ? ["#0d3a2f", "#42e7b3"]
            : status === "On Leave"
              ? ["#4e3600", "#ffc95a"]
              : status === "On Travel"
                ? ["#112d54", "#7dbdff"]
                : status === "Absent"
                  ? ["#4b0f22", "#ff6a84"]
                  : ["#5b2d08", "#ff9a54"];
    const label = initials(name);
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="88" height="88" viewBox="0 0 88 88">
            <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${palette[0]}"/>
                    <stop offset="100%" stop-color="${palette[1]}"/>
                </linearGradient>
            </defs>
            <rect width="88" height="88" rx="22" fill="url(#g)"/>
            <circle cx="44" cy="31" r="16" fill="rgba(255,255,255,0.18)"/>
            <path d="M19 73c5-13 16-20 25-20s20 7 25 20" fill="rgba(255,255,255,0.18)"/>
            <text x="44" y="49" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#ffffff">${label}</text>
        </svg>
    `;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function readAnnouncementFallback() {
    try {
        return window.localStorage.getItem(ANNOUNCEMENT_STORAGE_KEY) || "";
    } catch {
        return "";
    }
}

function writeAnnouncementFallback(message) {
    try {
        window.localStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, message);
    } catch {
        // Ignore storage failures and keep runtime state only.
    }
}

function readStoredTheme() {
    try {
        return window.localStorage.getItem(THEME_STORAGE_KEY) || "night";
    } catch {
        return "night";
    }
}

function applyTheme(theme) {
    const isDay = theme === "day";
    document.body.classList.toggle("theme-day", isDay);
    document.body.classList.toggle("theme-night", !isDay);

    if (el.themeToggle) {
        const nextThemeLabel = isDay ? "Switch to Night Mode" : "Switch to Day Mode";
        el.themeToggle.title = nextThemeLabel;
        el.themeToggle.setAttribute("aria-label", nextThemeLabel);
    }

    if (el.themeToggleText) {
        el.themeToggleText.textContent = isDay ? "Day Mode" : "Night Mode";
    }
}

function saveTheme(theme) {
    try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
        // Ignore storage failures and keep the current runtime theme.
    }
}

function toggleTheme() {
    const nextTheme = document.body.classList.contains("theme-day") ? "night" : "day";
    applyTheme(nextTheme);
    saveTheme(nextTheme);
}

function setView(view) {
    if (view === "admin" && (!state.auth.authenticated || state.auth.role !== "admin")) {
        window.location.href = "./login.html";
        return;
    }
    state.currentView = view;
    el.viewButtons.forEach((button) => {
        button.classList.toggle("is-active", button.dataset.viewButton === view);
    });
    el.screens.forEach((screen) => {
        screen.classList.toggle("is-active", screen.dataset.screen === view);
    });
}

function renderAuthState() {
    const isAuthenticated = state.auth.authenticated;
    const isAdmin = isAuthenticated && state.auth.role === "admin";
    const roleLabel = isAdmin ? "Admin Mode" : "Viewer Mode";

    if (el.adminLoginPanel) el.adminLoginPanel.hidden = isAdmin;
    if (el.adminWorkspace) el.adminWorkspace.hidden = !isAdmin;
    if (el.logoutButton) el.logoutButton.hidden = !isAdmin;
    if (el.newStaff) el.newStaff.hidden = !isAdmin;
    if (el.roleChip) {
        el.roleChip.dataset.role = isAdmin ? "admin" : "viewer";
        el.roleChip.title = roleLabel;
        el.roleChip.setAttribute("aria-label", roleLabel);
    }
    if (el.roleChipText) {
        el.roleChipText.textContent = roleLabel;
    }

    el.viewButtons.forEach((button) => {
        const isAdminButton = button.dataset.viewButton === "admin";
        button.hidden = false;
        if (isAdminButton) {
            const buttonLabel = isAdmin ? "Open Admin Side" : "Open Admin Login";
            button.title = buttonLabel;
            button.setAttribute("aria-label", buttonLabel);
            button.classList.toggle("is-locked", !isAdmin);
        }
    });

    if (!isAdmin && state.currentView === "admin") {
        state.currentView = "viewer";
    }
    if (!isAdmin) {
        setView("viewer");
    }
}

function renderSummary() {
    const total = state.staff.length;
    const office = state.staff.filter((item) => item.status === "In Office").length;
    const leave = state.staff.filter((item) => item.status === "On Leave").length;
    const travel = state.staff.filter((item) => item.status === "On Travel").length;
    const absent = state.staff.filter((item) => item.status === "Absent").length;
    const late = state.staff.filter((item) => item.status === "Late").length;
    const present = office + late;
    const presentRate = total ? Math.round((present / total) * 100) : 0;
    const attention = absent + late;

    el.totalCount.textContent = total;
    el.officeCount.textContent = office;
    el.leaveCount.textContent = leave;
    el.travelCount.textContent = travel;
    if (el.absentCount) el.absentCount.textContent = absent;
    if (el.lateCount) el.lateCount.textContent = late;
    if (el.presentRate) el.presentRate.textContent = `${presentRate}%`;
    if (el.attentionCount) el.attentionCount.textContent = attention;
    if (el.weatherValue) {
        el.weatherValue.textContent = state.weather.value;
    }
    if (el.weatherMeta) {
        el.weatherMeta.textContent = state.weather.meta;
    }
    if (el.syncStatus) {
        el.syncStatus.textContent = state.isLoading ? "Updating" : "Live";
        el.syncStatus.dataset.state = state.isLoading ? "updating" : "live";
    }
}

function renderAnnouncement() {
    const message = String(state.announcement || "").trim();
    el.announcementPanel.hidden = !message;
    el.announcementText.textContent = message;
    if (el.announcementInput) {
        el.announcementInput.value = message;
    }
}

function setAnnouncementStatus(message, tone = "info") {
    if (!el.announcementStatus) return;
    el.announcementStatus.hidden = !message;
    el.announcementStatus.textContent = message || "";
    el.announcementStatus.dataset.tone = tone;
}

function filteredViewerStaff() {
    const query = state.viewerSearch.trim().toLowerCase();
    return state.staff.filter((item) => {
        const matchSearch = !query || [item.name, item.role, item.unit, item.status].join(" ").toLowerCase().includes(query);
        const matchStatus = state.viewerStatus === "All" || item.status === state.viewerStatus;
        return matchSearch && matchStatus;
    });
}

function renderViewer() {
    const list = filteredViewerStaff();
    if (!list.length) {
        el.viewerBoard.innerHTML = '<div class="empty-state">No staff found.</div>';
        return;
    }

    const grouped = list.reduce((acc, member) => {
        if (!acc[member.unit]) acc[member.unit] = [];
        acc[member.unit].push(member);
        return acc;
    }, {});

    el.viewerBoard.innerHTML = Object.entries(grouped)
        .sort((a, b) => UNIT_ORDER.indexOf(a[0]) - UNIT_ORDER.indexOf(b[0]))
        .map(([unit, members]) => {
            const sortedMembers = members
                .slice()
                .sort((left, right) => {
                    const priorityGap = statusPriority(left.status) - statusPriority(right.status);
                    if (priorityGap !== 0) return priorityGap;
                    return left.name.localeCompare(right.name);
                });
            const staffColumns = Math.max(1, Math.ceil(sortedMembers.length / 5));

            return `
            <section class="unit-card ${staffColumns > 1 ? "has-staff-columns" : ""}">
                <div class="unit-card-head">
                    <div>
                        <h3 class="unit-card-title">${unit}</h3>
                        <p class="unit-card-count">${members.length} staff</p>
                    </div>
                    <div class="unit-card-kpis">
                        <span class="unit-chip ${members.some((member) => member.status === "Absent" || member.status === "Late") ? "is-alert" : ""}">
                            ${members.filter((member) => member.status === "Absent" || member.status === "Late").length} alert
                        </span>
                    </div>
                </div>
                <div class="unit-staff-list ${staffColumns > 1 ? "is-split" : ""}" style="--unit-staff-columns: ${staffColumns};">
                    ${sortedMembers
                        .map(
                            (member) => `
                                <article class="unit-staff-item ${statusClass(member.status)}">
                                    <img class="unit-photo" src="${member.photo || avatarDataUrl(member.name, member.status)}" alt="${member.name}">
                                    <div class="unit-staff-copy">
                                        <h4 class="unit-staff-name">${member.name}</h4>
                                        <p class="unit-staff-role">${member.role}</p>
                                        <p class="unit-staff-meta">${member.location || member.unit}</p>
                                        <span class="unit-inline-status ${statusClass(member.status)}">${member.status}</span>
                                    </div>
                                </article>
                            `
                        )
                        .join("")}
                </div>
            </section>
        `;
        })
        .join("");
}

function filteredAdminStaff() {
    const query = state.adminSearch.trim().toLowerCase();
    return state.staff.filter((item) => {
        return !query || [item.name, item.role, item.unit].join(" ").toLowerCase().includes(query);
    });
}

function renderAdminList() {
    const list = filteredAdminStaff();
    if (!list.length) {
        el.adminList.innerHTML = '<div class="empty-state">No staff found.</div>';
        return;
    }

    el.adminList.innerHTML = list
        .map((item) => `
            <button class="staff-list-item ${item.id === state.selectedId ? "is-active" : ""}" type="button" data-select-id="${item.id}">
                <strong>${item.name}</strong>
                <span>${item.unit} | ${item.status}</span>
            </button>
        `)
        .join("");
}

function fillForm(staff) {
    if (!el.adminForm) return;
    el.adminForm.elements.id.value = staff.id || "";
    el.adminForm.elements.name.value = staff.name || "";
    el.adminForm.elements.role.value = staff.role || "";
    el.adminForm.elements.unit.value = staff.unit || "";
    el.adminForm.elements.status.value = staff.status || "In Office";
    el.adminForm.elements.birthday.value = staff.birthday || "";
    el.adminForm.elements.location.value = staff.location || "";
    el.adminForm.elements.note.value = staff.note || "";
    el.adminForm.elements.photo.value = staff.photo || "";
    el.photoPreview.src = staff.photo || avatarDataUrl(staff.name || "Staff", staff.status || "In Office");
    el.photoFile.value = "";
}

function selectStaff(id) {
    const item = state.staff.find((staff) => staff.id === id);
    if (!item) return;
    state.selectedId = id;
    fillForm(item);
    renderAdminList();
}

function resetFormForNew() {
    state.selectedId = null;
    fillForm({
        id: "",
        name: "",
        role: "",
        unit: "",
        status: "In Office",
        birthday: "",
        location: "",
        note: "",
        photo: ""
    });
    renderAdminList();
}

function renderClock() {
    el.liveTime.textContent = formatClock();
    el.liveDate.textContent = formatDate();
}

function renderAll() {
    renderAuthState();
    renderSummary();
    renderAnnouncement();
    renderViewer();
    if (state.auth.authenticated) {
        renderAdminList();
    }
}

function nextId() {
    return state.staff.length ? Math.max(...state.staff.map((item) => item.id)) + 1 : 1;
}

function buildFormPayload() {
    const formData = new FormData(el.adminForm);
    return {
        id: formData.get("id") ? Number(formData.get("id")) : nextId(),
        name: String(formData.get("name")).trim(),
        role: String(formData.get("role")).trim(),
        unit: String(formData.get("unit")).trim(),
        status: String(formData.get("status")).trim(),
        birthday: String(formData.get("birthday")).trim(),
        location: String(formData.get("location")).trim(),
        note: String(formData.get("note")).trim(),
        photo: String(formData.get("photo")).trim()
    };
}

async function applySave(payload) {
    const existingIndex = state.staff.findIndex((item) => item.id === payload.id);
    const method = existingIndex >= 0 ? "PUT" : "POST";
    const path = existingIndex >= 0 ? `/api/staff/${payload.id}` : "/api/staff";

    await apiRequest(path, {
        method,
        body: JSON.stringify(payload)
    });

    await fetchStaffFromServer();
    state.selectedId = payload.id;
    renderAll();
    selectStaff(payload.id);
}

async function saveAnnouncement(message) {
    if (!state.auth.authenticated) {
        window.alert("Admin login required.");
        return;
    }

    const payload = {
        announcement: String(message || "").trim() || DEFAULT_ANNOUNCEMENT
    };

    try {
        await apiRequest("/api/settings", {
            method: "PUT",
            body: JSON.stringify(payload)
        });
    } catch (error) {
        if (error.status !== 404) {
            throw error;
        }

        await apiRequest("/api/settings", {
            method: "POST",
            body: JSON.stringify(payload)
        });
    }

    writeAnnouncementFallback(payload.announcement);
    state.announcement = payload.announcement;
    renderAnnouncement();
    setAnnouncementStatus("Announcement saved successfully.", "success");
}

function openConfirm(title, message, action) {
    state.pendingAction = action;
    el.confirmTitle.textContent = title;
    el.confirmMessage.textContent = message;
    el.confirmModal.hidden = false;
}

function closeConfirm() {
    state.pendingAction = null;
    el.confirmModal.hidden = true;
}

async function confirmPendingAction() {
    if (typeof state.pendingAction === "function") {
        state.isLoading = true;
        try {
            await state.pendingAction();
        } catch (error) {
            if (error.status === 401) {
                state.auth.authenticated = false;
                state.auth.username = null;
                state.auth.role = "viewer";
                renderAuthState();
            }
            window.alert(error.message || "Action failed.");
        } finally {
            state.isLoading = false;
        }
    }
    closeConfirm();
}

function saveForm(event) {
    event.preventDefault();
    if (!state.auth.authenticated) {
        window.alert("Admin login required.");
        return;
    }
    const payload = buildFormPayload();
    const isEdit = state.staff.some((item) => item.id === payload.id);
    const actionText = isEdit
        ? `Are you sure you want to save changes for ${payload.name}?`
        : `Are you sure you want to add ${payload.name}?`;

    openConfirm("Save Staff", actionText, async () => applySave(payload));
}

function deleteSelectedStaff() {
    if (!state.auth.authenticated) {
        window.alert("Admin login required.");
        return;
    }
    if (!state.selectedId) return;
    const selected = state.staff.find((item) => item.id === state.selectedId);
    if (!selected) return;

    openConfirm(
        "Delete Staff",
        `Are you sure you want to delete ${selected.name}?`,
        async () => {
            await apiRequest(`/api/staff/${state.selectedId}`, {
                method: "DELETE"
            });
            await fetchStaffFromServer();
            state.selectedId = null;
            renderAll();
            resetFormForNew();
        }
    );
}

function handlePhotoChange(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        el.adminForm.elements.photo.value = result;
        el.photoPreview.src = result || avatarDataUrl(el.adminForm.elements.name.value || "Staff", el.adminForm.elements.status.value || "In Office");
    };
    reader.readAsDataURL(file);
}

async function handleLogout() {
    try {
        await apiRequest("/api/auth/logout", {
            method: "POST",
            headers: {}
        });
    } catch (error) {
        console.error(error);
    }
    state.auth.authenticated = false;
    state.auth.username = null;
    state.auth.role = "viewer";
    state.selectedId = null;
    resetFormForNew();
    renderAll();
}

async function handleAnnouncementSave() {
    try {
        setAnnouncementStatus("Saving announcement...", "info");
        await saveAnnouncement(el.announcementInput.value);
    } catch (error) {
        if (error.status === 401) {
            state.auth.authenticated = false;
            state.auth.username = null;
            state.auth.role = "viewer";
            renderAuthState();
            setAnnouncementStatus(error.message || "Admin login required.", "danger");
            return;
        }
        const fallbackMessage = String(el.announcementInput.value || "").trim() || DEFAULT_ANNOUNCEMENT;
        writeAnnouncementFallback(fallbackMessage);
        state.announcement = fallbackMessage;
        renderAnnouncement();
        setAnnouncementStatus("Saved only in this browser. Restart server.mjs to restore shared saving.", "warning");
    }
}

function handleAnnouncementReset() {
    el.announcementInput.value = DEFAULT_ANNOUNCEMENT;
    setAnnouncementStatus("", "info");
}

function bindEvents() {
    if (el.themeToggle) {
        el.themeToggle.addEventListener("click", toggleTheme);
    }

    el.viewButtons.forEach((button) => {
        button.addEventListener("click", () => setView(button.dataset.viewButton));
    });

    if (el.viewerSearch) {
        el.viewerSearch.addEventListener("input", (event) => {
            state.viewerSearch = event.target.value;
            renderViewer();
        });
    }

    if (el.viewerStatusFilter) {
        el.viewerStatusFilter.addEventListener("change", (event) => {
            state.viewerStatus = event.target.value;
            renderViewer();
        });
    }

    if (el.adminSearch) {
        el.adminSearch.addEventListener("input", (event) => {
            state.adminSearch = event.target.value;
            renderAdminList();
        });
    }

    if (el.adminList) {
        el.adminList.addEventListener("click", (event) => {
            const button = event.target.closest("[data-select-id]");
            if (!button) return;
            selectStaff(Number(button.dataset.selectId));
        });
    }

    if (el.logoutButton) el.logoutButton.addEventListener("click", handleLogout);
    if (el.adminForm) el.adminForm.addEventListener("submit", saveForm);
    if (el.newStaff) el.newStaff.addEventListener("click", resetFormForNew);
    if (el.photoFile) el.photoFile.addEventListener("change", handlePhotoChange);
    if (el.deleteStaff) el.deleteStaff.addEventListener("click", deleteSelectedStaff);
    if (el.announcementSave) el.announcementSave.addEventListener("click", handleAnnouncementSave);
    if (el.announcementReset) el.announcementReset.addEventListener("click", handleAnnouncementReset);
    if (el.resetForm) {
        el.resetForm.addEventListener("click", () => {
            if (state.selectedId) {
                selectStaff(state.selectedId);
            } else {
                resetFormForNew();
            }
        });
    }

    if (el.confirmCancel) el.confirmCancel.addEventListener("click", closeConfirm);
    if (el.confirmOk) el.confirmOk.addEventListener("click", confirmPendingAction);
    if (el.confirmModal) {
        el.confirmModal.addEventListener("click", (event) => {
            if (event.target === el.confirmModal) {
                closeConfirm();
            }
        });
    }
}

async function refreshSharedData() {
    state.isLoading = true;
    renderSummary();
    try {
        await fetchBootstrapFromServer();
    } catch (error) {
        console.warn("Bootstrap route unavailable. Falling back to individual requests.", error);
        await fetchAuthSession();
        await fetchSettingsFromServer();
        await fetchStaffFromServer();
        state.lastUpdatedAt = new Date();
    } finally {
        state.isLoading = false;
    }
    renderAll();
    if (state.auth.authenticated && state.selectedId) {
        selectStaff(state.selectedId);
    }
}

async function init() {
    applyTheme(readStoredTheme());
    populateUnitOptions();
    bindEvents();
    resetFormForNew();
    renderClock();
    await fetchWeatherForecast();
    await refreshSharedData();
    window.setInterval(renderClock, 1000);
    window.setInterval(fetchWeatherForecast, 1000 * 60 * 10);
    window.setInterval(() => {
        if (state.currentView === "viewer" && !state.isLoading) {
            refreshSharedData();
        }
    }, 15000);
}

init().catch((error) => {
    console.error(error);
    window.alert("Unable to fully load the dashboard. Start the server with: npm start");
});
