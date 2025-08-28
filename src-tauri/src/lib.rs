use tauri_plugin_shell::ShellExt;

// Custom commands for Rails integration
#[tauri::command]
fn get_app_info() -> String {
    "Vault Desktop - Rails User Management System".to_string()
}

#[tauri::command]
fn open_external_url(app_handle: tauri::AppHandle, url: String) -> Result<(), String> {
    app_handle.shell().open(url, None).map_err(|e| e.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .setup(|app| {
            // Setup logging for development
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            
            // Print app info on startup
            println!("🚀 Starting Vault Desktop Application");
            println!("📱 Window will load Rails app from http://localhost:3000");
            
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_app_info,
            open_external_url
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
