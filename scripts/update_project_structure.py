from __future__ import annotations

import argparse
import difflib
import sys
from pathlib import Path

START_MARKER = "<!-- PROJECT_STRUCTURE:START -->"
END_MARKER = "<!-- PROJECT_STRUCTURE:END -->"

IGNORE_NAMES = {
    ".git",
    ".mypy_cache",
    ".next",
    ".pytest_cache",
    ".ruff_cache",
    ".venv",
    ".vscode",
    "__pycache__",
    "build",
    "dist",
    "logs",
    "next-env.d.ts",
    "node_modules",
    "venv",
}

IGNORE_SUFFIXES = {
    ".pyc",
    ".pyo",
}


def should_ignore(path: Path) -> bool:
    if path.name in IGNORE_NAMES:
        return True
    if path.suffix in IGNORE_SUFFIXES:
        return True
    return path.name in {".DS_Store", "Thumbs.db"}


def sorted_children(directory: Path) -> list[Path]:
    children = [child for child in directory.iterdir() if not should_ignore(child)]
    return sorted(children, key=lambda child: (not child.is_dir(), child.name.lower()))


def build_tree(root: Path, max_depth: int) -> str:
    lines = ["."]

    def walk(directory: Path, prefix: str, depth: int) -> None:
        if depth >= max_depth:
            return

        children = sorted_children(directory)
        for index, child in enumerate(children):
            is_last = index == len(children) - 1
            connector = "`-- " if is_last else "|-- "
            suffix = "/" if child.is_dir() else ""
            lines.append(f"{prefix}{connector}{child.name}{suffix}")

            if child.is_dir():
                extension = "    " if is_last else "|   "
                walk(child, prefix + extension, depth + 1)

    walk(root, "", 0)
    return "\n".join(lines)


def replace_structure_block(content: str, tree: str) -> str:
    block = f"{START_MARKER}\n```text\n{tree}\n```\n{END_MARKER}"

    if START_MARKER not in content or END_MARKER not in content:
        return (
            "# Project Structure\n\n"
            "This file shows the repository structure that should be visible in Git. "
            "It is maintained by `scripts/update_project_structure.py`.\n\n"
            f"{block}\n"
        )

    before = content.split(START_MARKER, 1)[0].rstrip()
    after = content.split(END_MARKER, 1)[1].lstrip()
    return f"{before}\n\n{block}\n\n{after}".rstrip() + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description="Update or check PROJECT_STRUCTURE.md.")
    parser.add_argument("--check", action="store_true", help="Fail if PROJECT_STRUCTURE.md is out of date.")
    parser.add_argument("--max-depth", type=int, default=4, help="Maximum folder depth to include.")
    args = parser.parse_args()

    root = Path(__file__).resolve().parents[1]
    target = root / "PROJECT_STRUCTURE.md"
    existing = target.read_text(encoding="utf-8") if target.exists() else ""
    updated = replace_structure_block(existing, build_tree(root, args.max_depth))

    if args.check:
        if existing != updated:
            diff = difflib.unified_diff(
                existing.splitlines(),
                updated.splitlines(),
                fromfile="PROJECT_STRUCTURE.md",
                tofile="PROJECT_STRUCTURE.md (updated)",
                lineterm="",
            )
            print("\n".join(diff))
            print("\nPROJECT_STRUCTURE.md is out of date. Run: python scripts/update_project_structure.py")
            return 1
        print("PROJECT_STRUCTURE.md is current.")
        return 0

    target.write_text(updated, encoding="utf-8")
    print(f"Updated {target}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
