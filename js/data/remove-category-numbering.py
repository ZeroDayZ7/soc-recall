
import re
import shutil
from pathlib import Path

FILE = Path("design-patterns.js")
BACKUP = FILE.with_suffix(".js.numbering-backup")

if not FILE.exists():
    raise FileNotFoundError(f"Nie znaleziono pliku: {FILE}")

source = FILE.read_text(encoding="utf-8")

pattern = re.compile(
    r'(\bcategory\s*:\s*["\'])(\d+\.\s*)([^"\']*)(["\'])'
)

updated, count = pattern.subn(
    lambda m: m.group(1) + m.group(3) + m.group(4),
    source
)

if count == 0:
    print("Nie znaleziono numerowanych kategorii.")
    raise SystemExit(0)

shutil.copy2(FILE, BACKUP)
FILE.write_text(updated, encoding="utf-8")

print(f"Usunięto numerację z {count} kategorii.")
print(f"Kopia zapasowa: {BACKUP}")
