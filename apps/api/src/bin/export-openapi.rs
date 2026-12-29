//! Writes the OpenAPI document to the given path without starting the server
//! or reading runtime configuration.

use std::env;
use std::fs;
use std::path::PathBuf;

use anyhow::{Context, bail};

fn main() -> anyhow::Result<()> {
    let mut args = env::args_os().skip(1);
    let (Some(output), None) = (args.next(), args.next()) else {
        bail!("usage: export-openapi <output-path>");
    };
    let output = PathBuf::from(output);

    let mut json = billnosh_api::openapi::document()
        .to_pretty_json()
        .context("failed to serialize the OpenAPI document")?;
    json.push('\n');

    if let Some(parent) = output.parent().filter(|p| !p.as_os_str().is_empty()) {
        fs::create_dir_all(parent)
            .with_context(|| format!("failed to create {}", parent.display()))?;
    }
    fs::write(&output, json).with_context(|| format!("failed to write {}", output.display()))?;
    println!("Exported {}", output.display());
    Ok(())
}
