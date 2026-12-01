[Read in English](README.md)

# Calos Developer Portfolio

![Preview](docs/images/preview.jpg)

Portfolio personale da sviluppatore realizzato con React, TypeScript, Vite e Tailwind CSS, completo di endpoint PHP per i contatti e script Python per il deploy FTP.

## Stack Tecnologico

- React + TypeScript
- Vite
- Tailwind CSS
- PHP (`public/contact.php`) per la gestione del form contatti
- Python (`scripts/deploy.py`) per il deploy automatico via FTP

## Configurazione

1. Installa le dipendenze:
   ```bash
   npm install
   ```
2. Avvia il server di sviluppo:
   ```bash
   npm run dev
   ```
3. Compila per la produzione:
   ```bash
   npm run build
   ```
4. Per il deploy, copia `.env.example` in `.env`, imposta `FTP_HOST`, `FTP_USER` e `FTP_PASS`, poi esegui `python scripts/deploy.py`.

## Licenza

MIT
