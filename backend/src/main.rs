use axum::{extract::{Query, routing::get}, Router, http::StatusCode, Json};
use serde::{Deserialize, Serialize};
use std::net::SocketAddr;
use std::collections::HashMap;

#[derive(Serialize)]
struct Domain { name: String, status: String, age_days: u32, backlinks: u32, price: Option<String> }

#[derive(Serialize)]
struct SearchResponse { query: String, count: usize, domains: Vec<Domain> }

async fn health() -> &'static str { "OK" }
async fn root() -> &'static str { "ExpiredDomains API - Hunt expired & drooping domains" }

async fn search(Query(params): Query<HashMap<String, String>>) -> Result<Json<SearchResponse>, StatusCode> {
    let query = params.get("q").cloned().unwrap_or_default();
    let domains = vec![
        Domain { name: format!("{}.com", query), status: "expired".into(), age_days: 365, backlinks: 150, price: Some("$299".into()) },
        Domain { name: format!("{}-hub.com", query), status: "dropping".into(), age_days: 180, backlinks: 45, price: Some("$79".into()) },
        Domain { name: format!("my{}.io", query), status: "expired".into(), age_days: 730, backlinks: 320, price: Some("$599".into()) },
        Domain { name: format!("{}.dev", query), status: "available".into(), age_days: 90, backlinks: 12, price: None },
        Domain { name: format!("get{}.com", query), status: "dropping".into(), age_days: 540, backlinks: 89, price: Some("$199".into()) },
    ];
    Ok(Json(SearchResponse { query, count: domains.len(), domains }))
}

#[tokio::main]
async fn main() {
    tracing_subscriber::init();
    let app = Router::new()
        .route("/", get(root))
        .route("/health", get(health))
        .route("/search", get(search));
    let addr = SocketAddr::from(([0, 0, 0, 0], 3001));
    println!("ExpiredDomains running on {}", addr);
    axum::Server::bind(&addr).serve(app.into_make_service()).await.unwrap();
}
