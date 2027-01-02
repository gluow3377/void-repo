import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "www" / "packages.json"
ARCH = "x86_64"


def read_var(template: str, name: str) -> str:
    match = re.search(
        rf"^{name}=(?:\"((?:\\.|[^\"])*)\"|'([^']*)'|([^\s#]*))",
        template,
        flags=re.MULTILINE,
    )
    if not match:
        return ""
    value = next((g for g in match.groups() if g is not None), "")
    return value.replace('\\"', '"').replace("\\$", "$")


def arch_matches(archs: str, arch: str) -> bool:
    if not archs:
        return True
    for token in archs.split():
        negate = token.startswith("~")
        pattern = token[1:] if negate else token
        try:
            matched = re.fullmatch(pattern, arch) is not None
        except re.error:
            matched = pattern == arch
        if negate and matched:
            return False
        if not negate and matched:
            return True
    return False


def load_local_only() -> set[str]:
    path = ROOT / ".ci" / "local-only"
    if not path.exists():
        return set()
    names: set[str] = set()
    for line in path.read_text().splitlines():
        line = line.split("#", 1)[0].strip()
        if line:
            names.update(line.split())
    return names


def collect() -> list[dict]:
    local_only = load_local_only()
    packages = []
    for template_path in sorted((ROOT / "srcpkgs").glob("*/template")):
        if template_path.parent.is_symlink():
            continue
        name = template_path.parent.name
        text = template_path.read_text()
        version = read_var(text, "version")
        revision = read_var(text, "revision")
        description = read_var(text, "short_desc")
        homepage = read_var(text, "homepage").replace("${version}", version)
        license_ = read_var(text, "license")
        archs = read_var(text, "archs")
        restricted = read_var(text, "restricted")

        published = (
            name not in local_only
            and not restricted
            and arch_matches(archs, ARCH)
        )

        packages.append(
            {
                "name": name,
                "version": version,
                "revision": revision,
                "description": description,
                "homepage": homepage,
                "license": license_,
                "published": published,
            }
        )
    return packages


def main() -> None:
    packages = collect()
    OUT.write_text(
        json.dumps({"packages": packages}, indent=2, ensure_ascii=False) + "\n"
    )
    published = sum(1 for p in packages if p["published"])
    print(
        f"Wrote {OUT} ({published} published, {len(packages) - published} templates only)"
    )


if __name__ == "__main__":
    main()
