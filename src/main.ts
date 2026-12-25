import { invoke } from "@tauri-apps/api/core";
import "./style.css";

type RuntimeStatus = {
  state: string;
  presence: string;
  inference_ready: boolean;
  automation_ready: boolean;
};

type DesktopStatus = {
  name: string;
  version: string;
  runtime: RuntimeStatus;
};

const root = document.querySelector<HTMLDivElement>("#app");
if (!root) throw new Error("AETHER root element was not found");

root.innerHTML = `
  <main class="window">
    <header class="topbar" data-tauri-drag-region>
      <div class="brand"><span class="brand-mark">A</span><span>AETHER</span></div>
      <div class="window-actions">
        <button class="icon-button" id="collapse" aria-label="Collapse assistant" title="Collapse">—</button>
        <button class="icon-button close" id="close" aria-label="Close window" title="Close">×</button>
      </div>
    </header>
    <section class="hero">
      <button class="avatar-button" id="avatar" aria-label="Toggle assistant panel">
        <span class="orbit orbit-one"></span><span class="orbit orbit-two"></span>
        <span class="avatar-core"><span class="avatar-eye"></span><span class="avatar-eye"></span></span>
      </button>
      <div class="presence"><span class="presence-dot"></span><span id="presence-label">Starting up</span></div>
      <p class="tagline">Your local assistant, ready when you are.</p>
    </section>
    <section class="panel" id="panel">
      <div class="panel-heading"><div><p class="eyebrow">ASSISTANT</p><h1>What can I help with?</h1></div><span class="version" id="version">v0.1.0</span></div>
      <div class="notice"><span class="notice-icon">i</span><p>AETHER's desktop shell is online. Local reasoning and computer control are not enabled yet.</p></div>
      <div class="quick-actions">
        <button class="quick-action" data-prompt="Check system status"><span>⌁</span><b>System status</b><small>Runtime diagnostics</small></button>
        <button class="quick-action" data-prompt="Show planned capabilities"><span>◇</span><b>Capabilities</b><small>What is coming next</small></button>
      </div>
      <div class="status-card">
        <div class="status-title"><span>Runtime status</span><span class="live"><i></i> LOCAL</span></div>
        <div class="status-row"><span>Desktop shell</span><b class="good">Online</b></div>
        <div class="status-row"><span>Local inference</span><b id="inference-status">Not installed</b></div>
        <div class="status-row"><span>Computer control</span><b id="automation-status">Not enabled</b></div>
      </div>
      <form id="composer" class="composer">
        <input id="message" autocomplete="off" placeholder="AETHER is not ready for chat yet…" disabled />
        <button type="submit" disabled aria-label="Send message">↑</button>
      </form>
      <p class="footnote" id="footer-status">Initialising local runtime…</p>
    </section>
  </main>
`;

const setPresence = async (presence: string) => {
  try { await invoke("set_presence", { presence }); } catch (error) { console.error(error); }
};

async function refreshStatus() {
  try {
    const data = await invoke<DesktopStatus>("get_status");
    document.querySelector("#version")!.textContent = `v${data.version}`;
    document.querySelector("#presence-label")!.textContent = "Ready";
    document.querySelector("#inference-status")!.textContent = data.runtime.inference_ready ? "Ready" : "Not installed";
    document.querySelector("#automation-status")!.textContent = data.runtime.automation_ready ? "Ready" : "Not enabled";
    document.querySelector("#footer-status")!.textContent = "Running locally · No cloud inference";
    document.querySelector(".presence-dot")!.classList.add("online");
  } catch (error) {
    document.querySelector("#presence-label")!.textContent = "Preview mode";
    document.querySelector("#footer-status")!.textContent = "Open this app with the Tauri runtime for live status.";
    console.error("Could not read runtime status", error);
  }
}

document.querySelector("#avatar")?.addEventListener("click", () => {
  document.querySelector("#panel")?.classList.toggle("hidden");
});
document.querySelector("#collapse")?.addEventListener("click", () => {
  document.querySelector("#panel")?.classList.add("hidden");
});
document.querySelector("#close")?.addEventListener("click", async () => {
  try {
    const { getCurrentWindow } = await import("@tauri-apps/api/window");
    await getCurrentWindow().close();
  } catch { document.querySelector("#panel")?.classList.add("hidden"); }
});
document.querySelectorAll<HTMLButtonElement>(".quick-action").forEach((button) => {
  button.addEventListener("click", async () => {
    const prompt = button.dataset.prompt ?? "";
    await setPresence("thinking");
    const footer = document.querySelector("#footer-status");
    if (footer) footer.textContent = prompt === "Check system status"
      ? "Status is shown above. Inference and automation are not yet available."
      : "Planned: local models, guarded automation, memory, vision, and integrations.";
    await setPresence("idle");
  });
});

void refreshStatus();
