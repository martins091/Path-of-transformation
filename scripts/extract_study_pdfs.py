from __future__ import annotations

import json
import re
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Iterable

from pypdf import PdfReader


PDFS = [
    {
        "plan_year": 1,
        "title": "The Path of Transformation - Year One",
        "path": Path("/Users/theoneglobal/Downloads/The Path of Transformation (1).pdf"),
    },
    {
        "plan_year": 2,
        "title": "The Path of Transformation - Year Two",
        "path": Path("/Users/theoneglobal/Downloads/The Path of Transformation (2).pdf"),
    },
]

BOOKS = [
    "Song of Songs",
    "Song of Solomon",
    "1 Thessalonians",
    "2 Thessalonians",
    "1 Corinthians",
    "2 Corinthians",
    "1 Chronicles",
    "2 Chronicles",
    "1 Samuel",
    "2 Samuel",
    "1 Timothy",
    "2 Timothy",
    "1 Peter",
    "2 Peter",
    "1 Kings",
    "2 Kings",
    "1 John",
    "2 John",
    "3 John",
    "Genesis",
    "Exodus",
    "Leviticus",
    "Numbers",
    "Deuteronomy",
    "Joshua",
    "Judges",
    "Ruth",
    "Ezra",
    "Nehemiah",
    "Esther",
    "Job",
    "Psalm",
    "Psalms",
    "Proverbs",
    "Ecclesiastes",
    "Isaiah",
    "Jeremiah",
    "Lamentations",
    "Ezekiel",
    "Daniel",
    "Hosea",
    "Joel",
    "Amos",
    "Obadiah",
    "Jonah",
    "Micah",
    "Nahum",
    "Habakkuk",
    "Zephaniah",
    "Haggai",
    "Zechariah",
    "Malachi",
    "Matthew",
    "Mark",
    "Luke",
    "John",
    "Acts",
    "Romans",
    "Galatians",
    "Ephesians",
    "Philippians",
    "Colossians",
    "Titus",
    "Philemon",
    "Hebrews",
    "James",
    "Jude",
    "Revelation",
]

BOOK_PATTERN = "|".join(re.escape(book) for book in BOOKS)
REFERENCE_PATTERN = re.compile(
    rf"\b(?:{BOOK_PATTERN})\s+\d+:\d+(?:[-–]\d+)?(?:,\s*\d+[-–]?\d*)?",
    re.IGNORECASE,
)


@dataclass
class Verse:
    sort_order: int
    reference: str
    text: str


@dataclass
class StudyDay:
    plan_year: int
    day_number: int
    week_number: int
    section_name: str
    principle_name: str
    teaching: str
    narrative_reference: str
    narrative_passage: str
    anchor_verses: list[Verse]
    reflection_questions: list[str]


def normalize_text(text: str) -> str:
    text = text.replace("\u2013", "-").replace("\u2014", "-")
    text = text.replace("\u2018", "'").replace("\u2019", "'")
    text = text.replace("\u201c", '"').replace("\u201d", '"')
    return re.sub(r"\s+", " ", text).strip()


def extract_pdf_text(path: Path) -> str:
    reader = PdfReader(str(path))
    return normalize_text("\n".join(page.extract_text() or "" for page in reader.pages))


def clean_label(text: str) -> str:
    return normalize_text(text).strip(" :-")


def split_day_blocks(text: str) -> Iterable[tuple[int, str, str]]:
    starts = list(re.finditer(r"\bDAY\s+(\d{1,3})\b", text, flags=re.IGNORECASE))
    for index, match in enumerate(starts):
        day_number = int(match.group(1))
        if day_number < 1 or day_number > 365:
            continue
        end = starts[index + 1].start() if index + 1 < len(starts) else len(text)
        block = text[match.start() : end].strip()
        if re.search(r"\b(anchor verses|anchor verses for meditation)\b", block, re.IGNORECASE) and re.search(
            r"\breflection", block, re.IGNORECASE
        ):
            yield day_number, block, text[: match.start()]


def nearest_context(prefix: str, pattern: str, fallback: str) -> str:
    matches = list(re.finditer(pattern, prefix, flags=re.IGNORECASE))
    if not matches:
        return fallback
    return clean_label(matches[-1].group(1))


def extract_title_and_teaching(block: str) -> tuple[str, str]:
    title_match = re.match(
        r"DAY\s+\d+\s+(.*?)(?=\s+(?:Teaching|Personal research assignment|NARRATIVE PASSAGE|Narrative passage)\b)",
        block,
        flags=re.IGNORECASE,
    )
    title = clean_label(title_match.group(1)) if title_match else ""

    teaching_match = re.search(
        r"\b(?:Teaching|Personal research assignment)\b\s+(.*?)(?=\s+(?:NARRATIVE PASSAGE|Narrative passage|Anchor verses|ANCHOR VERSES))",
        block,
        flags=re.IGNORECASE,
    )
    teaching = clean_label(teaching_match.group(1)) if teaching_match else ""

    return title, teaching


def split_reference_and_text(text: str) -> tuple[str, str]:
    match = REFERENCE_PATTERN.search(text)
    if not match:
        return "", clean_label(text)
    reference = clean_label(match.group(0))
    verse_text = clean_label(text[match.end() :])
    if verse_text.startswith("-"):
        verse_text = clean_label(verse_text[1:])
    return reference, verse_text


def extract_narrative(block: str) -> tuple[str, str]:
    match = re.search(
        r"\b(?:NARRATIVE PASSAGE|Narrative passage)\b\s+(.*?)(?=\s+(?:ANCHOR VERSES FOR MEDITATION|Anchor verses|ANCHOR VERSES))",
        block,
        flags=re.IGNORECASE,
    )
    if not match:
        return "", ""
    return split_reference_and_text(match.group(1))


def extract_anchor_area(block: str) -> str:
    match = re.search(
        r"\b(?:ANCHOR VERSES FOR MEDITATION:|ANCHOR VERSES FOR MEDITATION|Anchor verses|ANCHOR VERSES)\b\s+(.*?)(?=\s+(?:REFLECTION QUESTIONS:|Reflection)\b)",
        block,
        flags=re.IGNORECASE,
    )
    return clean_label(match.group(1)) if match else ""


def extract_numbered_anchors(anchor_area: str) -> list[Verse]:
    matches = list(re.finditer(r"(?:^|\s)([1-5])\.\s+", anchor_area))
    verses: list[Verse] = []
    for index, match in enumerate(matches):
        start = match.end()
        end = matches[index + 1].start() if index + 1 < len(matches) else len(anchor_area)
        reference, text = split_reference_and_text(anchor_area[start:end])
        if reference:
            verses.append(Verse(sort_order=int(match.group(1)), reference=reference, text=text))
    return verses


def extract_reference_anchors(anchor_area: str) -> list[Verse]:
    refs = list(REFERENCE_PATTERN.finditer(anchor_area))
    verses: list[Verse] = []
    for index, ref in enumerate(refs[:5]):
        start = ref.end()
        end = refs[index + 1].start() if index + 1 < len(refs) else len(anchor_area)
        text = clean_label(anchor_area[start:end])
        if text.startswith("-"):
            text = clean_label(text[1:])
        verses.append(Verse(sort_order=index + 1, reference=clean_label(ref.group(0)), text=text))
    return verses


def extract_anchors(block: str) -> list[Verse]:
    anchor_area = extract_anchor_area(block)
    numbered = extract_numbered_anchors(anchor_area)
    if len(numbered) >= 5:
        return numbered[:5]
    return extract_reference_anchors(anchor_area)


def extract_reflections(block: str) -> list[str]:
    match = re.search(r"\b(?:REFLECTION QUESTIONS:|Reflection)\b\s+(.*)$", block, flags=re.IGNORECASE)
    if not match:
        return []
    area = clean_label(match.group(1))
    questions = []
    for question_match in re.finditer(r"(?:^|\s)([1-3])\.\s+(.*?)(?=\s+[1-3]\.\s+|$)", area):
        questions.append(clean_label(question_match.group(2)))
    return questions[:3]


def parse_pdf(plan_year: int, path: Path) -> list[StudyDay]:
    text = extract_pdf_text(path)
    days = []
    for day_number, block, prefix in split_day_blocks(text):
        principle_name, teaching = extract_title_and_teaching(block)
        narrative_reference, narrative_passage = extract_narrative(block)
        week_number = int(nearest_context(prefix, r"\bWEEK\s+(\d{1,2})\b", str((day_number - 1) // 7 + 1)))
        section_name = nearest_context(
            prefix,
            r"\bSECTION\s+\d+\s*[:\-]?\s*(.*?)(?=\s+(?:Weeks?|WEEK|DAY|SECTION)\b)",
            f"Year {plan_year}",
        )
        days.append(
            StudyDay(
                plan_year=plan_year,
                day_number=day_number,
                week_number=week_number,
                section_name=section_name,
                principle_name=principle_name,
                teaching=teaching,
                narrative_reference=narrative_reference,
                narrative_passage=narrative_passage,
                anchor_verses=extract_anchors(block),
                reflection_questions=extract_reflections(block),
            )
        )
    return days


def main() -> None:
    output_dir = Path("data")
    output_dir.mkdir(exist_ok=True)

    all_days = []
    summaries = []
    for source in PDFS:
        days = parse_pdf(source["plan_year"], source["path"])
        all_days.extend(days)
        summaries.append(
            {
                "plan_year": source["plan_year"],
                "source": str(source["path"]),
                "days_found": len(days),
                "days_missing": [day for day in range(1, 366) if day not in {item.day_number for item in days}],
                "days_with_not_5_anchors": [
                    item.day_number for item in days if len(item.anchor_verses) != 5
                ],
                "days_with_not_3_reflections": [
                    item.day_number for item in days if len(item.reflection_questions) != 3
                ],
                "days_without_narrative": [
                    item.day_number for item in days if not item.narrative_reference and not item.narrative_passage
                ],
            }
        )

    (output_dir / "study-days.json").write_text(
        json.dumps([asdict(day) for day in all_days], indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    (output_dir / "study-days-summary.json").write_text(
        json.dumps(summaries, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    print(json.dumps(summaries, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
