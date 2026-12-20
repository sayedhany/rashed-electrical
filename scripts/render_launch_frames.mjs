#!/usr/bin/env node
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SCENE_TEMPLATE = path.join(__dirname, "launch_reel_scene.html");

const workDir = process.argv[2];
if (!workDir) {
  console.error("Usage: node scripts/render_launch_frames.mjs <workdir>");
  process.exit(2);
}

const timelinePath = path.join(workDir, "timeline.json");
const timeline = JSON.parse(fs.readFileSync(timelinePath, "utf8"));
const totalFrames = timeline.totalFrames;
const framesDir = path.join(workDir, "frames");
fs.mkdirSync(framesDir, { recursive: true });

// Inject timeline & rootUri into render_scene.html
let html = fs.readFileSync(SCENE_TEMPLATE, "utf8");
html = html.replaceAll("__ROOT_URI__", timeline.rootUri);
html = html.replace("/*__TIMELINE_JSON__*/null", () => JSON.stringify(timeline));
const renderHtmlPath = path.join(workDir, "render_scene.html");
fs.writeFileSync(renderHtmlPath, html, "utf8");
const renderHtmlUrl = pathToFileURL(renderHtmlPath).href;

const userDataDir = path.join(workDir, "chrome_ud");
fs.mkdirSync(userDataDir, { recursive: true });

const chrome = spawn(
  CHROME_PATH,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--disable-crash-reporter",
    "--no-first-run",
    "--no-default-browser-check",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    `--user-data-dir=${userDataDir}`,
    "--window-size=1080,1920",
    "--remote-debugging-pipe",
    "about:blank",
  ],
  {
    env: {
      ...process.env,
      HOME: workDir,
      XDG_CONFIG_HOME: workDir,
      XDG_CACHE_HOME: workDir,
    },
    stdio: ["ignore", "pipe", "pipe", "pipe", "pipe"],
  }
);

const cdpWrite = chrome.stdio[3];
const cdpRead = chrome.stdio[4];

let stderrLog = "";
chrome.stderr.on("data", (chunk) => {
  stderrLog += chunk.toString();
});

let finishedNormally = false;
chrome.on("exit", (code, signal) => {
  if (!finishedNormally) {
    for (const { reject } of pending.values()) {
      reject(new Error(`Chrome exited unexpectedly (code=${code}, signal=${signal})`));
    }
    pending.clear();
  }
});

let nextId = 1;
const pending = new Map();
const eventWaiters = [];
let readChunks = [];

cdpRead.on("data", (chunk) => {
  let start = 0;
  for (let i = 0; i < chunk.length; i++) {
    if (chunk[i] === 0) {
      readChunks.push(chunk.subarray(start, i));
      const msgStr = Buffer.concat(readChunks).toString("utf8");
      readChunks = [];
      start = i + 1;
      if (msgStr.trim().length > 0) {
        handleMessage(JSON.parse(msgStr));
      }
    }
  }
  if (start < chunk.length) {
    readChunks.push(chunk.subarray(start));
  }
});

function handleMessage(msg) {
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) {
      reject(new Error(`CDP error ${msg.error.code}: ${msg.error.message}`));
    } else {
      resolve(msg.result || {});
    }
    return;
  }
  if (msg.method) {
    for (let i = eventWaiters.length - 1; i >= 0; i--) {
      const w = eventWaiters[i];
      if (w.method === msg.method && (!w.sessionId || w.sessionId === msg.sessionId)) {
        eventWaiters.splice(i, 1);
        w.resolve(msg.params || {});
      }
    }
  }
}

function send(method, params = {}, sessionId = undefined) {
  const id = nextId++;
  const payload = { id, method, params };
  if (sessionId) payload.sessionId = sessionId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    cdpWrite.write(JSON.stringify(payload) + "\0");
  });
}

function waitForEvent(method, sessionId = undefined, timeoutMs = 15000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const idx = eventWaiters.findIndex((w) => w.resolve === wrappedResolve);
      if (idx >= 0) eventWaiters.splice(idx, 1);
      reject(new Error(`Timeout waiting for ${method}`));
    }, timeoutMs);
    const wrappedResolve = (params) => {
      clearTimeout(timer);
      resolve(params);
    };
    eventWaiters.push({ method, sessionId, resolve: wrappedResolve });
  });
}

async function main() {
  const startTime = Date.now();
  const { targetInfos } = await send("Target.getTargets");
  let pageTarget = targetInfos.find((t) => t.type === "page");
  if (!pageTarget) {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    pageTarget = { targetId };
  }

  const { sessionId } = await send("Target.attachToTarget", {
    targetId: pageTarget.targetId,
    flatten: true,
  });

  await send("Page.enable", {}, sessionId);
  await send(
    "Emulation.setDeviceMetricsOverride",
    { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false },
    sessionId
  );

  const loadPromise = waitForEvent("Page.loadEventFired", sessionId, 20000);
  await send("Page.navigate", { url: renderHtmlUrl }, sessionId);
  await loadPromise;

  // Wait for fonts & brand logos to finish decoding
  await send(
    "Runtime.evaluate",
    {
      expression: `Promise.all([
        document.fonts.ready,
        ...Array.from(document.images).map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; }))
      ]).then(() => true)`,
      awaitPromise: true,
    },
    sessionId
  );

  console.log(`Rendering ${totalFrames} frames (1080x1920) via headless Chrome CDP...`);
  for (let f = 0; f < totalFrames; f++) {
    await send(
      "Runtime.evaluate",
      { expression: `window.renderFrame(${f}); true` },
      sessionId
    );
    const { data } = await send(
      "Page.captureScreenshot",
      { format: "jpeg", quality: 93 },
      sessionId
    );
    const outPath = path.join(framesDir, `frame_${String(f).padStart(4, "0")}.jpg`);
    fs.writeFileSync(outPath, Buffer.from(data, "base64"));

    if ((f + 1) % 60 === 0 || f + 1 === totalFrames) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`  Captured ${f + 1}/${totalFrames} frames (${elapsed}s)`);
    }
  }

  finishedNormally = true;
  try {
    await send("Browser.close");
  } catch {
    // ignore close error
  }
  chrome.kill();
}

main().catch((err) => {
  console.error("Chrome render failed:", err);
  if (stderrLog) console.error("Chrome stderr:\n" + stderrLog.slice(-1500));
  chrome.kill();
  process.exit(1);
});
