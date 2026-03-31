import { createServer } from "node:http";
import { readFile, writeFile, access, mkdir, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "staff.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const UPLOADS_DIR = path.join(__dirname, "uploads");
const SESSION_COOKIE = "mibnp_pamo_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "MIBNP-PAMO123";
const VIEWER_USERNAME = process.env.VIEWER_USERNAME || "viewer";
const VIEWER_PASSWORD = process.env.VIEWER_PASSWORD || "PAMO-Viewer123";
const DEFAULT_SETTINGS = {
    announcement: "Please update office, leave, and travel statuses before the daily reporting cycle."
};
const PUBLIC_FILES = new Map([
    ["/", "index.html"],
    ["/index.html", "index.html"],
    ["/login.html", "login.html"],
    ["/login.js", "login.js"],
    ["/style.css", "style.css"],
    ["/script.js", "script.js"]
]);

const MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".svg": "image/svg+xml"
};

const sessions = new Map();

function sendJson(response, statusCode, payload, headers = {}) {
    response.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        ...headers
    });
    response.end(JSON.stringify(payload));
}

function sendNoContent(response, headers = {}) {
    response.writeHead(204, headers);
    response.end();
}

function sendText(response, statusCode, message) {
    response.writeHead(statusCode, {
        "Content-Type": "text/plain; charset=utf-8"
    });
    response.end(message);
}

async function readBody(request) {
    const chunks = [];
    for await (const chunk of request) {
        chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks).toString("utf8");
    return raw ? JSON.parse(raw) : {};
}

function parseCookies(request) {
    const cookieHeader = request.headers.cookie || "";
    return cookieHeader.split(";").reduce((acc, part) => {
        const [key, ...valueParts] = part.trim().split("=");
        if (!key) return acc;
        acc[key] = decodeURIComponent(valueParts.join("="));
        return acc;
    }, {});
}

function hashValue(value) {
    return createHash("sha256").update(value).digest();
}

function safeEqual(left, right) {
    const leftHash = hashValue(left);
    const rightHash = hashValue(right);
    return timingSafeEqual(leftHash, rightHash);
}

function createSession(user) {
    const token = randomBytes(32).toString("hex");
    sessions.set(token, {
        username: user.username,
        role: user.role,
        expiresAt: Date.now() + SESSION_TTL_MS
    });
    return token;
}

function getSession(request) {
    const cookies = parseCookies(request);
    const token = cookies[SESSION_COOKIE];
    if (!token) return null;

    const session = sessions.get(token);
    if (!session) return null;
    if (session.expiresAt < Date.now()) {
        sessions.delete(token);
        return null;
    }
    return { token, ...session };
}

function clearSession(token) {
    if (token) {
        sessions.delete(token);
    }
}

function sessionCookie(token) {
    return `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${SESSION_TTL_MS / 1000}`;
}

function expiredSessionCookie() {
    return `${SESSION_COOKIE}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`;
}

async function readStaff() {
    const raw = await readFile(DATA_FILE, "utf8");
    return JSON.parse(raw);
}

async function writeStaff(staff) {
    await writeFile(DATA_FILE, JSON.stringify(staff, null, 2), "utf8");
}

function isEmbeddedPhoto(value) {
    return typeof value === "string" && value.startsWith("data:image/");
}

function isUploadedPhotoPath(value) {
    return typeof value === "string" && value.startsWith("/uploads/");
}

function parseDataUrl(dataUrl) {
    const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(String(dataUrl || ""));
    if (!match) {
        return null;
    }

    const mimeType = match[1].toLowerCase();
    const extensionMap = {
        "image/jpeg": ".jpg",
        "image/jpg": ".jpg",
        "image/png": ".png",
        "image/webp": ".webp",
        "image/gif": ".gif",
        "image/svg+xml": ".svg"
    };
    const extension = extensionMap[mimeType];
    if (!extension) {
        return null;
    }

    return {
        extension,
        buffer: Buffer.from(match[2], "base64")
    };
}

async function ensureUploadsDir() {
    await mkdir(UPLOADS_DIR, { recursive: true });
}

async function savePhotoDataUrl(dataUrl, key = "staff") {
    const parsed = parseDataUrl(dataUrl);
    if (!parsed) {
        throw new Error("Invalid image upload.");
    }

    await ensureUploadsDir();
    const digest = createHash("sha1").update(parsed.buffer).digest("hex").slice(0, 12);
    const safeKey = String(key || "staff").replace(/[^a-zA-Z0-9_-]/g, "-").replace(/-+/g, "-").toLowerCase();
    const filename = `${safeKey}-${Date.now()}-${digest}${parsed.extension}`;
    const absolutePath = path.join(UPLOADS_DIR, filename);
    await writeFile(absolutePath, parsed.buffer);
    return `/uploads/${filename}`;
}

async function deleteUploadedPhoto(photoPath) {
    if (!isUploadedPhotoPath(photoPath)) return;

    const absolutePath = path.join(UPLOADS_DIR, path.basename(photoPath));
    try {
        await unlink(absolutePath);
    } catch {
        // Ignore cleanup errors for missing files.
    }
}

async function normalizeIncomingPhoto(photoValue, key = "staff") {
    const photo = String(photoValue || "").trim();
    if (!photo) return "";
    if (isEmbeddedPhoto(photo)) {
        return savePhotoDataUrl(photo, key);
    }
    return photo;
}

async function migrateEmbeddedPhotos() {
    const staff = await readStaff();
    let changed = false;
    const nextStaff = [];

    for (const item of staff) {
        if (isEmbeddedPhoto(item.photo)) {
            nextStaff.push({
                ...item,
                photo: await savePhotoDataUrl(item.photo, `${item.id}-${item.name || "staff"}`)
            });
            changed = true;
        } else {
            nextStaff.push(item);
        }
    }

    if (changed) {
        await writeStaff(nextStaff);
    }
}

async function readSettings() {
    const raw = await readFile(SETTINGS_FILE, "utf8");
    return {
        ...DEFAULT_SETTINGS,
        ...JSON.parse(raw)
    };
}

async function writeSettings(settings) {
    const nextSettings = {
        ...DEFAULT_SETTINGS,
        ...settings
    };
    await writeFile(SETTINGS_FILE, JSON.stringify(nextSettings, null, 2), "utf8");
}

function normalizeStaffPayload(payload) {
    return {
        id: Number(payload.id),
        name: String(payload.name || "").trim(),
        role: String(payload.role || "").trim(),
        unit: String(payload.unit || "").trim(),
        status: String(payload.status || "").trim(),
        birthday: String(payload.birthday || "").trim(),
        location: String(payload.location || "").trim(),
        note: String(payload.note || "").trim(),
        photo: String(payload.photo || "").trim()
    };
}

function isValidStaff(staff) {
    return Boolean(
        staff.id &&
            staff.name &&
            staff.role &&
            staff.unit &&
            staff.status &&
            staff.birthday &&
            staff.location
    );
}

function nextStaffId(staff) {
    return staff.length ? Math.max(...staff.map((item) => Number(item.id) || 0)) + 1 : 1;
}

async function ensureDataFile() {
    try {
        await access(DATA_FILE);
    } catch {
        if (!existsSync(DATA_DIR)) {
            throw new Error("Missing data directory. Expected data/staff.json to exist.");
        }
        await writeFile(DATA_FILE, "[]", "utf8");
    }
}

async function ensureSettingsFile() {
    try {
        await access(SETTINGS_FILE);
    } catch {
        if (!existsSync(DATA_DIR)) {
            throw new Error("Missing data directory. Expected data/settings.json to exist.");
        }
        await writeFile(SETTINGS_FILE, JSON.stringify(DEFAULT_SETTINGS, null, 2), "utf8");
    }
}

async function handleApi(request, response, pathname) {
    if (pathname === "/api/bootstrap" && request.method === "GET") {
        const session = getSession(request);
        const [settings, staff] = await Promise.all([readSettings(), readStaff()]);
        return sendJson(response, 200, {
            auth: {
                authenticated: Boolean(session),
                username: session?.username || null,
                role: session?.role || "viewer"
            },
            settings,
            staff
        });
    }

    if (pathname === "/api/auth/session" && request.method === "GET") {
        const session = getSession(request);
        return sendJson(response, 200, {
            authenticated: Boolean(session),
            username: session?.username || null,
            role: session?.role || "viewer"
        });
    }

    if (pathname === "/api/auth/login" && request.method === "POST") {
        const payload = await readBody(request);
        const username = String(payload.username || "").trim();
        const password = String(payload.password || "");
        const users = [
            { username: ADMIN_USERNAME, password: ADMIN_PASSWORD, role: "admin" },
            { username: VIEWER_USERNAME, password: VIEWER_PASSWORD, role: "viewer" }
        ];
        const matchedUser = users.find((user) => safeEqual(username, user.username) && safeEqual(password, user.password));

        if (!matchedUser) {
            return sendJson(response, 401, { error: "Invalid username or password." });
        }

        const token = createSession(matchedUser);
        return sendJson(response, 200, {
            authenticated: true,
            username: matchedUser.username,
            role: matchedUser.role
        }, {
            "Set-Cookie": sessionCookie(token)
        });
    }

    if (pathname === "/api/auth/logout" && request.method === "POST") {
        const session = getSession(request);
        clearSession(session?.token);
        return sendNoContent(response, {
            "Set-Cookie": expiredSessionCookie()
        });
    }

    if (pathname === "/api/staff" && request.method === "GET") {
        const staff = await readStaff();
        return sendJson(response, 200, staff);
    }

    if (pathname === "/api/settings" && request.method === "GET") {
        const settings = await readSettings();
        return sendJson(response, 200, settings);
    }

    if (pathname === "/api/settings" && (request.method === "PUT" || request.method === "POST")) {
        const session = getSession(request);
        if (!session) {
            return sendJson(response, 401, { error: "Admin login required." });
        }

        const payload = await readBody(request);
        const settings = await readSettings();
        const nextSettings = {
            ...settings,
            announcement: String(payload.announcement || "").trim() || DEFAULT_SETTINGS.announcement
        };
        await writeSettings(nextSettings);
        return sendJson(response, 200, nextSettings);
    }

    if (pathname === "/api/staff" && request.method === "POST") {
        const session = getSession(request);
        if (!session) {
            return sendJson(response, 401, { error: "Admin login required." });
        }
        const payload = normalizeStaffPayload(await readBody(request));
        const staff = await readStaff();
        payload.id = payload.id || nextStaffId(staff);
        payload.photo = await normalizeIncomingPhoto(payload.photo, `${payload.id}-${payload.name || "staff"}`);
        if (!isValidStaff(payload)) {
            return sendJson(response, 400, { error: "Invalid staff payload." });
        }
        staff.push(payload);
        staff.sort((a, b) => a.name.localeCompare(b.name));
        await writeStaff(staff);
        return sendJson(response, 201, payload);
    }

    if (pathname.startsWith("/api/staff/")) {
        const session = getSession(request);
        const id = Number(pathname.split("/").pop());
        if (!id) {
            return sendJson(response, 400, { error: "Invalid staff id." });
        }

        if (request.method === "PUT") {
            if (!session) {
                return sendJson(response, 401, { error: "Admin login required." });
            }
            const payload = normalizeStaffPayload(await readBody(request));
            if (!isValidStaff(payload)) {
                return sendJson(response, 400, { error: "Invalid staff payload." });
            }
            const staff = await readStaff();
            const index = staff.findIndex((item) => item.id === id);
            if (index < 0) {
                return sendJson(response, 404, { error: "Staff not found." });
            }
            const previousPhoto = String(staff[index].photo || "").trim();
            payload.photo = await normalizeIncomingPhoto(payload.photo, `${payload.id}-${payload.name || "staff"}`);
            staff[index] = payload;
            staff.sort((a, b) => a.name.localeCompare(b.name));
            await writeStaff(staff);
            if (previousPhoto && previousPhoto !== payload.photo) {
                await deleteUploadedPhoto(previousPhoto);
            }
            return sendJson(response, 200, payload);
        }

        if (request.method === "DELETE") {
            if (!session) {
                return sendJson(response, 401, { error: "Admin login required." });
            }
            const staff = await readStaff();
            const nextStaff = staff.filter((item) => item.id !== id);
            if (nextStaff.length === staff.length) {
                return sendJson(response, 404, { error: "Staff not found." });
            }
            const removed = staff.find((item) => item.id === id);
            await writeStaff(nextStaff);
            await deleteUploadedPhoto(removed?.photo);
            return sendJson(response, 200, { success: true });
        }
    }

    return sendJson(response, 404, { error: "API route not found." });
}

async function handleStatic(response, pathname) {
    const decodedPathname = decodeURIComponent(pathname);

    if (pathname.startsWith("/images/") || pathname.startsWith("/uploads/")) {
        const filePath = path.join(__dirname, decodedPathname);
        if (!existsSync(filePath)) {
            return sendText(response, 404, "Not found");
        }

        const ext = path.extname(filePath);
        const content = await readFile(filePath);
        response.writeHead(200, {
            "Content-Type": MIME_TYPES[ext] || "application/octet-stream"
        });
        response.end(content);
        return;
    }

    const relativePath = PUBLIC_FILES.get(decodedPathname) || PUBLIC_FILES.get(pathname);
    if (!relativePath) {
        return sendText(response, 404, "Not found");
    }

    const filePath = path.join(__dirname, relativePath);
    const ext = path.extname(filePath);
    const content = await readFile(filePath);
    response.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream"
    });
    response.end(content);
}

async function start() {
    await ensureDataFile();
    await ensureSettingsFile();
    await ensureUploadsDir();
    await migrateEmbeddedPhotos();

    const server = createServer(async (request, response) => {
        try {
            const url = new URL(request.url || "/", "http://localhost");
            if (url.pathname.startsWith("/api/")) {
                return await handleApi(request, response, url.pathname);
            }
            return await handleStatic(response, url.pathname);
        } catch (error) {
            console.error(error);
            return sendJson(response, 500, { error: "Server error." });
        }
    });

    const preferredPort = Number(process.env.PORT || 3000);
    const maxPort = preferredPort + 20;

    const listenOnPort = (port) => {
        server.listen(port, "0.0.0.0", () => {
            console.log(`Attendance server running at http://localhost:${port}`);
        });
    };

    server.on("error", (error) => {
        if (error?.code === "EADDRINUSE") {
            const attemptedPort = Number(error.port || preferredPort);
            const nextPort = attemptedPort + 1;
            if (nextPort > maxPort) {
                console.error(`No available port found between ${preferredPort} and ${maxPort}.`);
                process.exit(1);
            }
            console.warn(`Port ${attemptedPort} is in use. Trying http://localhost:${nextPort} ...`);
            listenOnPort(nextPort);
            return;
        }

        throw error;
    });

    listenOnPort(preferredPort);
}

start();
