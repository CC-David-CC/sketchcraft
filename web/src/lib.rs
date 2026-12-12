//! Standalone tabs use the upstream worker. WebOS supplies the file account and session.
#[cfg(not(feature="webos"))]
mod worker;
#[cfg(feature="webos")]
mod account;
#[cfg(feature="webos")]
pub use account::*;
