// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
use mail_send::{mail_builder::MessageBuilder, SmtpClientBuilder};
use tauri::{AppHandle, Manager};
use serde_json::{json, Value};
use std::fs::{ File, OpenOptions};
use std::io::{Read, Write};

#[tauri::command]
fn save_result(text: Value, app_handle: AppHandle) -> Result<(), String> {
    // Получаем текущие данные
    let mut base_array = get_json_array(&app_handle)?;
    // Добавляем новые данные
    base_array.insert(0, text);
    
    // Получаем путь к директории данных приложения
    let app_dir = app_handle.path()
        .app_local_data_dir()
        .map_err(|e| format!("Не удалось получить директорию данных приложения: {}", e))?;
    
    // Создаем директорию, если она не существует
    std::fs::create_dir_all(&app_dir)
        .map_err(|e| format!("Не удалось создать директорию: {}", e))?;
    
    // Формируем полный путь к файлу
    let file_path = app_dir.join("save.txt");
    
    // Открываем файл для записи
    let mut file = OpenOptions::new()
        .create(true)
        .write(true)
        // .truncate(true) // Важно: очищаем файл перед записью
        .open(&file_path)
        .map_err(|e| format!("Не удалось открыть файл: {}", e))?;
    
    // Записываем JSON как отформатированную строку
    let json_string = serde_json::to_string_pretty(&base_array)
        .map_err(|e| format!("Ошибка сериализации JSON: {}", e))?;
    
    write!(file, "{}", json_string)
        .map_err(|e| format!("Ошибка записи: {}", e))?;

    // let _ = fs::remove_file(&file_path);
    Ok(())
}

#[tauri::command]
fn get_result(app_handle: AppHandle) -> Result<Value, String> {
    let array = get_json_array(&app_handle)?;
    println!("{:?}", array);
    let res = Value::Array(array);
    println!("{:?}", res);
    Ok(res)
}

// Вспомогательная функция для чтения JSON массива
fn get_json_array(app_handle: &AppHandle) -> Result<Vec<Value>, String> {
    // Получаем путь к директории данных приложения
    let app_dir = app_handle.path()
        .app_local_data_dir()
        .map_err(|e| format!("Не удалось получить директорию данных приложения: {}", e))?;
    
    // Формируем полный путь к файлу
    let file_path = app_dir.join("save.txt");
    
    // Проверяем, существует ли файл
    if !file_path.exists() {
        return Ok(Vec::new()); // Возвращаем пустой массив, если файла нет
    }
    
    // Открываем файл для чтения
    let mut file = File::open(&file_path)
        .map_err(|e| format!("Не удалось открыть файл: {}", e))?;
    
    // Читаем содержимое файла
    let mut contents = String::new();
    file.read_to_string(&mut contents)
        .map_err(|e| format!("Ошибка чтения файла: {}", e))?;
    
    // Парсим JSON
    if contents.trim().is_empty() {
        Ok(Vec::new())
    } else {
        let mut value: Value = serde_json::from_str(&contents)
            .map_err(|e| format!("Ошибка парсинга JSON: {}", e))?;
        
        value = json!(value);
        
        match value {
            Value::Array(arr) => Ok(arr),
            _ => Err("Файл содержит не массив JSON".to_string()),
        }
    }
}


#[tauri::command]
async fn send_result(send_message: String) -> String {
    // Build a simple multipart message
    let message = MessageBuilder::new()
        .from(("APP", "app_szondi@mail.ru"))
        .to(vec![("kesha", "innokent14@mail.ru")])
        .subject("Hi!")
        .html_body(send_message)
        .text_body("Hello world!");

    SmtpClientBuilder::new("smtp.mail.ru", 465)
        .implicit_tls(true)
        .credentials(("app_szondi@mail.ru", "Nh6yoZWrCD432UbpBiN0"))
        .connect()
        .await
        .unwrap()
        .send(message)
        .await
        .unwrap();
    "Succseesful".into()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![ save_result, get_result, send_result])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
