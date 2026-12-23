
import re
import shutil
from pathlib import Path
from collections import Counter

FILE = Path("design-patterns.js")
BACKUP = FILE.with_suffix(".js.backup")

if not FILE.exists():
    raise FileNotFoundError(f"Nie znaleziono pliku: {FILE}")

source = FILE.read_text(encoding="utf-8")

# Wykrywamy identyfikatory wpisów w tablicy.
matches = list(re.finditer(
    r'\bid\s*:\s*["\']([^"\']+)["\']',
    source
))

seen = set()
duplicates = []
blocks_to_remove = []

def find_object_start(text, position):
    """Znajduje początek obiektu zawierającego wskazaną pozycję."""
    return text.rfind("{", 0, position)

def find_object_end(text, start):
    """Znajduje zamykającą klamrę obiektu, uwzględniając stringi."""
    depth = 0
    quote = None
    escaped = False

    for i in range(start, len(text)):
        char = text[i]

        if quote:
            if escaped:
                escaped = False
            elif char == "\\":
                escaped = True
            elif char == quote:
                quote = None
            continue

        if char in ("'", '"', "`"):
            quote = char
        elif char == "{":
            depth += 1
        elif char == "}":
            depth -= 1
            if depth == 0:
                return i + 1

    raise ValueError("Nie znaleziono końca obiektu")

for match in matches:
    pattern_id = match.group(1)

    if pattern_id not in seen:
        seen.add(pattern_id)
        continue

    start = find_object_start(source, match.start())
    end = find_object_end(source, start)

    # Usuwamy również przecinek po obiekcie.
    while end < len(source) and source[end] in " \t":
        end += 1

    if end < len(source) and source[end] == ",":
        end += 1

    # Usuwamy pustą linię po obiekcie.
    if end < len(source) and source[end] == "\r":
        end += 1
    if end < len(source) and source[end] == "\n":
        end += 1

    blocks_to_remove.append((start, end, pattern_id))

# Usuwanie od końca, aby nie zmieniać pozycji wcześniejszych bloków.
for start, end, pattern_id in reversed(blocks_to_remove):
    source = source[:start] + source[end:]

# Kontrola przed zapisaniem.
remaining_ids = re.findall(
    r'\bid\s*:\s*["\']([^"\']+)["\']',
    source
)

counts = Counter(remaining_ids)
remaining_duplicates = {
    key: count for key, count in counts.items() if count > 1
}

if remaining_duplicates:
    raise RuntimeError(
        f"Nadal istnieją duplikaty: {remaining_duplicates}"
    )

# Kopia zapasowa oryginału.
shutil.copy2(FILE, BACKUP)

# Zapis naprawionego pliku.
FILE.write_text(source, encoding="utf-8")

print("Naprawa zakończona.")
print(f"Usunięte wpisy: {len(blocks_to_remove)}")
print(f"Unikalne ID: {len(remaining_ids)}")
print(f"Kopia zapasowa: {BACKUP}")

for _, _, pattern_id in blocks_to_remove:
    print(f"  - {pattern_id}")
