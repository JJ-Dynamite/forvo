use axum::{Router, Json};
use serde::{Deserialize, Serialize};

#[derive(Deserialize)]
struct PronounceRequest { word: String, language: Option<String> }
#[derive(Serialize)]
struct Pronunciation { id: String, word: String, language: String, audio_url: String, speaker: String }

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt::init();
    let app = Router::new()
        .route("/", axum::routing::get(root))
        .route("/health", axum::routing::get(health))
        .route("/pronounce", axum::routing::post(pronounce_word))
        .layer(tower_http::cors::CorsLayer::permissive());
    let port = std::env::var("PORT").unwrap_or_else(|_| "3001".into());
    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port)).await.unwrap();
    tracing::info!("forvo backend running on :{}", port);
    axum::serve(listener, app).await.unwrap();
}

async fn root() -> Json<serde_json::Value> { Json(serde_json::json!({"service": "forvo", "status": "running"})) }
async fn health() -> Json<serde_json::Value> { Json(serde_json::json!({"status": "healthy"})) }

async fn pronounce_word(Json(req): Json<PronounceRequest>) -> Json<serde_json::Value> {
    let lang = req.language.unwrap_or_else(|| "en".into());
    let pronunciations = vec![
        Pronunciation { id: "1".into(), word: req.word.clone(), language: lang.clone(), audio_url: format!("/audio/{}_{}.mp3", req.word, lang), speaker: "Native Speaker".into() },
    ];
    Json(serde_json::json!({ "word": req.word, "pronunciations": pronunciations }))
}
