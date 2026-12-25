use aether_runtime::RuntimeStatus;
use serde::Serialize;
use std::sync::Mutex;
use tauri::State;

struct AppState {
    runtime: Mutex<RuntimeStatus>,
}

#[derive(Serialize)]
struct DesktopStatus {
    name: &'static str,
    version: &'static str,
    runtime: RuntimeStatus,
}

#[tauri::command]
fn get_status(state: State<'_, AppState>) -> Result<DesktopStatus, String> {
    let runtime = state
        .runtime
        .lock()
        .map_err(|_| "Runtime status lock was poisoned".to_string())?
        .clone();

    Ok(DesktopStatus {
        name: "AETHER",
        version: env!("CARGO_PKG_VERSION"),
        runtime,
    })
}

#[tauri::command]
fn set_presence(state: State<'_, AppState>, presence: String) -> Result<(), String> {
    const ALLOWED: &[&str] = &["idle", "listening", "thinking", "working", "error"];
    if !ALLOWED.contains(&presence.as_str()) {
        return Err("Unsupported avatar presence state".into());
    }

    let mut runtime = state
        .runtime
        .lock()
        .map_err(|_| "Runtime status lock was poisoned".to_string())?;
    runtime.presence = presence;
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(AppState {
            runtime: Mutex::new(RuntimeStatus::default()),
        })
        .invoke_handler(tauri::generate_handler![get_status, set_presence])
        .run(tauri::generate_context!())
        .expect("failed to run AETHER desktop application");
}
