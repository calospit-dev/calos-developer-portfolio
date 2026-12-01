[Leggi in Italiano](README.it.md)

# Calos Developer Portfolio

![Preview](docs/images/preview.jpg)

Personal developer portfolio built with React, TypeScript, Vite, and Tailwind CSS, including a PHP contact endpoint and FTP deployment script.

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- PHP (`public/contact.php`) for contact form handling
- Python (`scripts/deploy.py`) for automated FTP deployment

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. For deployment, copy `.env.example` to `.env` and set `FTP_HOST`, `FTP_USER`, and `FTP_PASS`, then run `python scripts/deploy.py`.

## License

MIT

## Evolution & Changelog

- **Phase 1 — Static & PHP Contact:** Initial portfolio layout with PHP contact endpoint (`public/contact.php`).
- **Phase 2 — React + TypeScript + Vite (`v1.0.0`):** Rebuilt with modern component architecture, Tailwind CSS, and automated FTP deploy script.
