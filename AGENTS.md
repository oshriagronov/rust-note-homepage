# Rust Note homepage

Keep this a static site. Run `python3 -m http.server 8080` from the project root for local checks.
Verify desktop, tablet and phone layouts, keyboard navigation, and download behavior with and without GitHub API access.
Use the official Rust Note icon and capture screenshots in the Rust Note simulator with sample data. Keep personal notebooks out of site assets.
Use the latest GitHub release for the APK and SideStore source. Never pin the homepage to a release version.

## Git

- For AI-assisted commits, use the user's Git identity as both author and committer. Add a `Co-authored-by: <agent name> <agent email>` trailer to the commit message for each contributing AI agent, using its verified attribution identity and including its model in the name when known. Separate the trailers from the commit description with a blank line. Use an email associated with the agent's GitHub account when available so GitHub can link the co-author; do not invent an identity, email, or model.
- Start each commit message with a type and a short description, for example `fix: prevent duplicate saves`.
