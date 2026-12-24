#!/usr/bin/env python3
"""Generate web/data/study.json for subscription-zombie-leak-compound-tax."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "zombie-sub-v1",
  "bundles": [
    {
      "id": "one",
      "label": "1 forgotten app ($15/mo)",
      "mo": 15
    },
    {
      "id": "two",
      "label": "2 streaming/cloud ($30/mo)",
      "mo": 30
    },
    {
      "id": "four",
      "label": "4 zombie subs ($60/mo)",
      "mo": 60
    },
    {
      "id": "gym_plus",
      "label": "Gym + SaaS + bundle ($120/mo)",
      "mo": 120
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
