# Clint Ivins Website

This repository contains the source for https://clint-ivins.co.uk/.

## Structure
- `index.html` root landing page
- `assets/` static CSS/JS
- `.vscode/sftp.json` (ignored) local deployment config for FTPS to 123Reg `public_html`.

## Deployment
Uses VS Code SFTP extension (natizyskunk.sftp). Trigger from Command Palette:
- `SFTP: Upload Project` to push root files to server.

`uploadOnSave` may be enabled locally; for bulk edits consider disabling to avoid partial deploys.

## Security
- Do not commit credentials. `.vscode/sftp.json` is ignored via `.gitignore`.

## Next Steps / Ideas
- Add favicon & open graph tags
- Contact form (PHP or external service)
- Build pipeline (Vite) generating `dist/` (keep ignored; deploy artifacts selectively)
