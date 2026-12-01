import os
import sys
from ftplib import FTP

host = os.getenv("FTP_HOST")
user = os.getenv("FTP_USER")
password = os.getenv("FTP_PASS")

if not all([host, user, password]):
    print("Errore: impostare FTP_HOST, FTP_USER e FTP_PASS nelle variabili d'ambiente.", file=sys.stderr)
    sys.exit(1)

dist_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist"))

def upload_directory(ftp, local_path, remote_path):
    print(f"Deploying directory: {remote_path}")
    try:
        ftp.cwd(remote_path)
    except Exception:
        try:
            ftp.mkd(remote_path)
            ftp.cwd(remote_path)
        except Exception as e:
            print(f"Errore creazione cartella {remote_path}: {e}")

    # List all items including dotfiles like .htaccess
    for item in os.listdir(local_path):
        local_item = os.path.join(local_path, item)
        if os.path.isfile(local_item):
            size = os.path.getsize(local_item)
            print(f"  -> Upload: {item} ({size:,} bytes)")
            with open(local_item, 'rb') as f:
                ftp.storbinary(f"STOR {item}", f)
        elif os.path.isdir(local_item):
            upload_directory(ftp, local_item, f"{remote_path}/{item}")
            ftp.cwd(remote_path)

def calculate_remote_usage(ftp, path="/public_html"):
    total_bytes = 0
    try:
        ftp.cwd(path)
        items = []
        ftp.retrlines("LIST", items.append)
        for item in items:
            parts = item.split()
            if len(parts) >= 9:
                name = parts[-1]
                if name in [".", ".."]:
                    continue
                try:
                    size = int(parts[4])
                except ValueError:
                    size = 0
                if parts[0].startswith("d"):
                    total_bytes += calculate_remote_usage(ftp, f"{path}/{name}")
                    ftp.cwd(path)
                else:
                    total_bytes += size
    except Exception as e:
        print(f"Info calcolo spazio: {e}")
    return total_bytes

def main():
    try:
        print(f"Connessione FTP a {host}...")
        ftp = FTP(host, timeout=30)
        ftp.login(user, password)
        print("Autenticazione riuscita!")

        # Move to /public_html
        ftp.cwd("/public_html")
        print(f"Directory remota attiva: {ftp.pwd()}")

        # Clean old obsolete asset bundles in /public_html/assets if present
        try:
            ftp.cwd("/public_html/assets")
            existing_assets = []
            ftp.retrlines("NLST", existing_assets.append)
            for f in existing_assets:
                if f not in [".", ".."]:
                    try:
                        ftp.delete(f)
                    except Exception:
                        pass
            ftp.cwd("/public_html")
        except Exception:
            pass

        # Upload dist/ contents into /public_html
        upload_directory(ftp, dist_dir, "/public_html")

        # Verify quota usage
        print("\nCalcolo spazio utilizzato in /public_html...")
        used_bytes = calculate_remote_usage(ftp, "/public_html")
        used_mb = used_bytes / (1024 * 1024)
        quota_mb = 1024.0 # 1 GB
        free_mb = quota_mb - used_mb

        print("\n" + "="*50)
        print("VERIFICA QUOTA NETSONS (Limite 1 GB):")
        print(f"• Spazio totale /public_html: {used_mb:.2f} MB ({used_bytes:,} bytes)")
        print(f"• Quota Netsons Free:         {quota_mb:.0f} MB (1.00 GB)")
        print(f"• Spazio libero rimanente:   {free_mb:.2f} MB ({(free_mb/quota_mb)*100:.1f}%)")
        print("="*50)

        ftp.quit()
        print("\nDeploy completato con successo su calos.netsons.org!")

    except Exception as e:
        print(f"Errore durante il deploy: {e}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    main()
