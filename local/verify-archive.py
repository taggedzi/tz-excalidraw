"""Check the actual release archive after packaging. Run from the repository root."""

import base64
import csv
import hashlib
import re
import sys
from pathlib import Path
from zipfile import ZipFile


def sha(data):
    return hashlib.sha256(data).hexdigest()


def verify_archive(archive):
    with ZipFile(archive) as site:
        for source, target in [
            ("LICENSE", "LICENSE.txt"),
            ("local/public/.htaccess", ".htaccess"),
            ("deployment/THIRD-PARTY-NOTICES.txt", "THIRD-PARTY-NOTICES.txt"),
        ]:
            if site.read(target) != Path(source).read_bytes():
                raise ValueError(f"Packaged copy differs: {target}")

        notices = site.read("THIRD-PARTY-NOTICES.txt").decode("utf-8")
        with open("LICENSE-INVENTORY.csv", encoding="utf-8", newline="") as inventory:
            rows = list(csv.reader(inventory))[1:]
        if not rows:
            raise ValueError("Empty package inventory")
        for name, version, terms, digest in rows:
            label = f"{name}@{version} ({terms})"
            tail = notices.split("\n" + label + "\n", 1)
            if len(tail) != 2:
                raise ValueError(f"Missing notice: {label}")
            # Several packages can share one identical license body.
            # The first blank line terminates the complete group of labels.
            body = ("\n" + tail[1]).split("\n\n", 1)[1]
            if not any(sha(body[:m.start()].encode()) == digest
                       for m in re.finditer(r"\n\n|\n\Z", body)):
                raise ValueError(f"Incomplete notice: {label}")

        manifest = Path("local/licenses/assets.sha256").read_text().splitlines()
        expected = {line.split(":")[1] for line in manifest if ".woff2:" in line}
        actual = set()
        for name in site.namelist():
            if name.endswith((".css", ".js")):
                for encoded in re.findall(rb"data:font/woff2;base64,([A-Za-z0-9+/=]+)", site.read(name)):
                    actual.add(sha(base64.b64decode(encoded, validate=True)))
        if not expected or expected != actual:
            raise ValueError("Embedded font files differ from reviewed inventory")
        print(f"Verified {len(rows)} package notices and {len(actual)} font files in {archive}")


if __name__ == "__main__":
    verify_archive(sys.argv[1])
