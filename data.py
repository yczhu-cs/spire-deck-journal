"""Import the pinned EA snapshot. Use the raw template, not doubled preview deltas."""
import json
import re
import sys
import zipfile
from pathlib import Path

VERSION = "0.107.1"
KEYWORDS = {"Innate": "固有", "Exhaust": "消耗", "Unplayable": "不能被打出",
            "Retain": "保留", "Ethereal": "虚无", "Sly": "奇巧", "Eternal": "永恒"}
# Calculated damage in the library has no combat modifiers.
ALIASES = {
    "CalculatedDamage": "CalculationBase",
    "CalculatedBlock": "CalculationBase",
    "CalculatedForge": "CalculationBase",
}
TOKEN = re.compile(r"\{([^{}]*)\}")


def strip_conditional(text, name):
    marker = "{" + name + ":"
    while marker in text:
        start = text.index(marker)
        depth = 0
        end = start
        for i in range(start, len(text)):
            if text[i] == "{":
                depth += 1
            elif text[i] == "}":
                depth -= 1
                if depth == 0:
                    end = i + 1
                    break
        if depth != 0:
            break
        text = text[:start] + text[end:]
    return text


def render(card, upgraded):
    variables = card["variables"] or {}
    changes = (card["upgrades"] or {}) if upgraded else {}
    deltas = changes.get("varChange", {})
    words = list(variables.get("keywords", []))
    words.extend(changes.get("addKeywords", []))
    prefix = [KEYWORDS.get(k, k) for k in words if k not in changes.get("removedKeywords", [])]
    if card["key"] == "MadScience":
        return " · ".join(prefix + ["根据事件选择的卡型与附魔效果生成（攻击/技能/能力）。"])
    raw = card["text_raw_chs"] or ""
    if not raw.strip():
        return " · ".join(prefix) if prefix else "无额外效果"
    text = re.sub(r"\[/?[\w.]+\]", "", raw)
    # Static views do not include in-combat previews or dynamic targeting/enchant states.
    for cond in ("InCombat", "IsTargeting", "IsInHand", "IsInCombat", "GainsBlock"):
        text = strip_conditional(text, cond)
    text = re.sub(r"\{TargetType:choose\(AllEnemies\):[^|]*\|\}", "", text)
    text = re.sub(r"\{(\w+):choose\(1\):([^|]*)\|([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}", lambda m: (
        m.group(2) if str(variables.get(m.group(1), "")).rstrip("m") == "1"
        and int(deltas.get(m.group(1), 0)) == 0
        else m.group(3).replace("{:diff()}", "{" + m.group(1) + ":diff()}").replace("{}", "{" + m.group(1) + ":diff()}")
    ), text)
    uncertain = set()

    def fill(match):
        expr = match[1]
        name, _, fmt = expr.partition(":")
        if name in ("InCombat", "IsTargeting", "IsInHand", "IsInCombat"):
            return ""
        if name == "singleStarIcon":
            return "☆"
        if name == "IfUpgraded" and fmt.startswith("show:") and "|" not in fmt:
            return fmt[5:] if upgraded else ""
        if name == "IfUpgraded" and "|" in fmt:
            options = fmt.partition(":")[2].split("|")
            return options[0 if upgraded else -1]
        if fmt.startswith("plural:"):
            return ""
        if name == "ExtraCost" and card["key"] == "BorrowedTime":
            return "1能量"
        var = name if name in variables else ALIASES.get(name, name)
        if re.fullmatch(r"energyIcons\(\d+\)", fmt):
            return "能量"
        value = str(variables.get(var, "")).rstrip("m")
        if not re.fullmatch(r"-?\d+", value):
            uncertain.add(name)
            return "〔待核〕"
        delta = deltas.get(var, deltas.get(var.removesuffix("Power"), 0))
        value = int(value) + delta
        if fmt.startswith("energyIcons"):
            return f"{value}能量"
        if fmt.startswith("starIcons") and "一点{Stars" in text:
            return "☆"
        if fmt.startswith("starIcons"):
            return f"{value}☆"
        if fmt == "starIcons()" and name == "Stars" and text.find("一点{Stars") >= 0:
            return "☆"
        if fmt in ("diff()", "inverseDiff()", ""):
            return str(value)
        uncertain.add(expr)
        return "〔待核〕"

    while TOKEN.search(text):
        text = TOKEN.sub(fill, text)
    if "{" in text or not text.strip():
        uncertain.add("template")
        text = "效果待核"
    if upgraded and deltas:
        for key in deltas:
            if key not in raw and card["key"] not in ("Loop", "Knockdown") and not (
                key == "CalculationBase" and "Calculated" in raw
            ):
                uncertain.add(key)
    if uncertain:
        text += "（动态字段待核）"
    return " · ".join(prefix + [text.strip()])


def snapshot(archive):
    result = {}
    for path in sorted(archive.namelist()):
        if "/cards/" not in path or not path.endswith(".json"):
            continue
        record = json.loads(archive.read(path))
        if record["game_version"] != VERSION:
            raise ValueError("Wrong game version")
        c = record["card"]
        key = c["key"]
        if key in result:
            raise ValueError("Duplicate " + key)
        result[key] = dict(id=key, pool=c["category"], cn=c["name_chs"], en=c["name_eng"],
                           cost=c["cost"], delta=(c["upgrades"] or {}).get("costChange", 0),
                           type=c["type"], rarity=c["rarity"], base=render(c, False), plus=render(c, True))
    if len(result) != 580:
        raise ValueError("Incomplete snapshot")
    return result


if __name__ == "__main__":
    with zipfile.ZipFile(sys.argv[1]) as source:
        cards = snapshot(source)
    target = Path("two.json")
    temporary = target.with_suffix(".json.next")
    temporary.write_text(json.dumps(cards, ensure_ascii=False, indent=1), encoding="utf8")
    temporary.replace(target)
