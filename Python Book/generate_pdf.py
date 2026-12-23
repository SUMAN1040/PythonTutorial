#!/usr/bin/env python3
"""Generate Python_100_Days_Handbook.pdf from the JS handbook datasets via PostScript + ps2pdf."""

import json
import subprocess
import textwrap
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
PS_PATH = BASE_DIR / "_handbook_tmp.ps"
PDF_PATH = BASE_DIR / "Python_100_Days_Handbook.pdf"

PAGE_W = 595   # A4 width in pt
PAGE_H = 842   # A4 height in pt
MARGIN_L = 48
MARGIN_R = 48
MARGIN_TOP = 54
MARGIN_BOT = 50
CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R


def load_handbook_data() -> dict:
    """Use Node.js to evaluate the JS data files and return parsed JSON."""
    js_script = """
    global.window = {};
    require('./data_modules.js');
    require('./data_links.js');
    require('./data_interviews.js');
    require('./data_coding_1.js');
    require('./data_coding_2.js');
    require('./data_coding_3.js');
    console.log(JSON.stringify({
      modules: global.window.HANDBOOK_MODULES,
      links: global.window.HANDBOOK_TOPIC_LINKS,
      interviews: global.window.HANDBOOK_INTERVIEWS,
      coding: global.window.HANDBOOK_CODING
    }));
    """
    res = subprocess.run(
        ["node", "-e", js_script],
        cwd=str(BASE_DIR),
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(res.stdout)


def ps_escape(text: str) -> str:
    """Escape characters for PostScript string literals and normalize non-ASCII."""
    replacements = {
        "\u2014": "--",
        "\u2013": "-",
        "\u2192": "->",
        "\u2190": "<-",
        "\u00b7": "|",
        "\u2018": "'",
        "\u2019": "'",
        "\u201c": '"',
        "\u201d": '"',
        "\u2264": "<=",
        "\u2265": ">=",
        "\u2022": "*",
    }
    for k, v in replacements.items():
        text = text.replace(k, v)
    ascii_text = text.encode("ascii", "replace").decode("ascii")
    return ascii_text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


class PDFBuilder:
    """Simple A4 PostScript book builder with pagination, headers, footers, and code boxes."""

    def __init__(self):
        self.lines = [
            "%!PS-Adobe-3.0",
            f"%%BoundingBox: 0 0 {PAGE_W} {PAGE_H}",
            "%%Pages: (atend)",
            "%%EndComments",
            "/FReg /Helvetica findfont def",
            "/FBold /Helvetica-Bold findfont def",
            "/FMono /Courier findfont def",
        ]
        self.page_num = 0
        self.y = PAGE_H - MARGIN_TOP

    def new_page(self, show_header: bool = True):
        if self.page_num > 0:
            self._draw_footer()
            self.lines.append("showpage")
        self.page_num += 1
        self.lines.append(f"%%Page: {self.page_num} {self.page_num}")
        self.y = PAGE_H - MARGIN_TOP
        if show_header:
            self.lines.append("0.45 0.50 0.58 setrgbcolor")
            self.lines.append("FReg 8 scalefont setfont")
            self.lines.append(f"{MARGIN_L} {PAGE_H - 30} moveto (100 Days of Python Handbook  |  Dec 23 - Dec 31 Sprint) show")
            self.lines.append("0.85 0.88 0.92 setrgbcolor")
            self.lines.append(f"0.6 setlinewidth {MARGIN_L} {PAGE_H - 36} moveto {PAGE_W - MARGIN_R} {PAGE_H - 36} lineto stroke")
            self.lines.append("0 0 0 setrgbcolor")
            self.y = PAGE_H - 56

    def _draw_footer(self):
        self.lines.append("0.45 0.50 0.58 setrgbcolor")
        self.lines.append("FReg 8 scalefont setfont")
        self.lines.append(f"{PAGE_W - MARGIN_R - 45} 26 moveto (Page {self.page_num}) show")
        self.lines.append("0 0 0 setrgbcolor")

    def ensure_space(self, needed: float):
        if self.y - needed < MARGIN_BOT:
            self.new_page(show_header=True)

    def add_space(self, pts: float):
        self.y -= pts

    def draw_heading(self, text: str, size: float = 15, color=(0.10, 0.25, 0.55)):
        wrapped = textwrap.wrap(text, width=int(CONTENT_W / (size * 0.52))) or [text]
        self.ensure_space(len(wrapped) * (size + 4) + 10)
        self.lines.append(f"{color[0]} {color[1]} {color[2]} setrgbcolor")
        self.lines.append(f"FBold {size} scalefont setfont")
        for line in wrapped:
            self.lines.append(f"{MARGIN_L} {self.y:.1f} moveto ({ps_escape(line)}) show")
            self.y -= size + 4
        self.lines.append("0 0 0 setrgbcolor")
        self.y -= 2

    def draw_text(self, text: str, size: float = 10.2, bold: bool = False, indent: float = 0, color=(0.12, 0.14, 0.18)):
        font = "FBold" if bold else "FReg"
        chars_per_line = max(30, int((CONTENT_W - indent) / (size * 0.49)))
        wrapped = textwrap.wrap(text, width=chars_per_line) or [""]
        line_h = size + 5.0
        self.lines.append(f"{color[0]} {color[1]} {color[2]} setrgbcolor")
        self.lines.append(f"{font} {size} scalefont setfont")
        for line in wrapped:
            self.ensure_space(line_h)
            self.lines.append(f"{MARGIN_L + indent} {self.y:.1f} moveto ({ps_escape(line)}) show")
            self.y -= line_h
        self.lines.append("0 0 0 setrgbcolor")

    def draw_code_block(self, code: str):
        raw_lines = code.splitlines() or [""]
        wrapped_lines = []
        for rl in raw_lines:
            parts = textwrap.wrap(rl, width=82, replace_whitespace=False, drop_whitespace=False) or [""]
            wrapped_lines.extend(parts)

        line_h = 12.2
        box_h = len(wrapped_lines) * line_h + 14
        if box_h > (PAGE_H - MARGIN_TOP - MARGIN_BOT - 20):
            # Fallback if huge code block: render line-by-line
            for wl in wrapped_lines:
                self.ensure_space(line_h)
                self.lines.append("FMono 9 scalefont setfont")
                self.lines.append(f"{MARGIN_L + 8} {self.y:.1f} moveto ({ps_escape(wl)}) show")
                self.y -= line_h
            self.y -= 8
            return

        self.ensure_space(box_h + 8)
        box_top = self.y + 4
        box_bot = box_top - box_h
        self.lines.append("0.94 0.96 0.98 setrgbcolor")
        self.lines.append(f"{MARGIN_L} {box_bot:.1f} {CONTENT_W} {box_h:.1f} rectfill")
        self.lines.append("0.80 0.84 0.90 setrgbcolor")
        self.lines.append(f"0.6 setlinewidth {MARGIN_L} {box_bot:.1f} {CONTENT_W} {box_h:.1f} rectstroke")
        self.lines.append("0.08 0.12 0.20 setrgbcolor")
        self.lines.append("FMono 9 scalefont setfont")

        cur_y = box_top - 13
        for wl in wrapped_lines:
            self.lines.append(f"{MARGIN_L + 8} {cur_y:.1f} moveto ({ps_escape(wl)}) show")
            cur_y -= line_h

        self.lines.append("0 0 0 setrgbcolor")
        self.y = box_bot - 10

    def finish(self):
        if self.page_num > 0:
            self._draw_footer()
            self.lines.append("showpage")
        self.lines.append("%%Trailer")
        self.lines.append(f"%%Pages: {self.page_num}")
        self.lines.append("%%EOF")
        return "\n".join(self.lines)


def build_pdf():
    data = load_handbook_data()
    modules = data["modules"]
    topic_links = data.get("links", {})
    interviews = data["interviews"]
    coding = data["coding"]

    pdf = PDFBuilder()

    # Cover Page
    pdf.new_page(show_header=False)
    pdf.add_space(120)
    pdf.draw_heading("100 DAYS OF PYTHON", size=28, color=(0.10, 0.28, 0.65))
    pdf.draw_heading("Complete Mastery & Interview Handbook", size=20, color=(0.15, 0.20, 0.30))
    pdf.add_space(14)
    pdf.draw_text("9-Day Intensive Sprint: December 23 - December 31, 2026", size=12, bold=True, color=(0.25, 0.35, 0.45))
    pdf.add_space(24)
    pdf.draw_text("What's Inside This Handbook:", size=12, bold=True)
    pdf.add_space(6)
    pdf.draw_text(f"- Part 1: 9-Day Study Roadmap & Complete Documentation (Playlist Days 1-100)", size=10.5, indent=10)
    pdf.draw_text(f"- Part 2: {len(interviews)} Company-Based Interview Questions & Detailed Answers", size=10.5, indent=10)
    pdf.draw_text(f"- Part 3: {len(coding)} Coding Challenges with Solutions (Beginner, Easy, Medium, Hard)", size=10.5, indent=10)
    pdf.add_space(30)
    pdf.draw_text("9-Day Schedule Overview:", size=11, bold=True)
    pdf.add_space(6)
    for m in modules:
        pdf.draw_text(f"{m['studyDay']} ({m['playlistRange']}): {m['title']}", size=9.5, indent=10)

    # Table of Contents Page
    pdf.new_page(show_header=True)
    pdf.draw_heading("TABLE OF CONTENTS", size=18, color=(0.10, 0.25, 0.55))
    pdf.add_space(6)
    pdf.draw_heading("Part 1: 9-Day Intensive Python Documentation (Days 1 - 100)", size=12)
    for m in modules:
        pdf.draw_text(f"* {m['studyDay']} ({m['playlistRange']}): {m['title']}", size=10.0, indent=10)
        pdf.add_space(2)
    pdf.add_space(8)
    pdf.draw_heading("Part 2: Company-Based Interview Questions (All 5 Types)", size=12)
    for qt in ["Conceptual", "Output Prediction", "Debugging", "System Design", "Scenario"]:
        cnt = sum(1 for q in interviews if q.get("qtype", "Conceptual") == qt)
        pdf.draw_text(f"* {qt} Questions ({cnt} Questions with Detailed Answers)", size=10.0, indent=10)
        pdf.add_space(2)
    pdf.add_space(8)
    pdf.draw_heading("Part 3: Coding Challenges with Solutions (40 Problems)", size=12)
    for lv in ["Beginner", "Easy", "Medium", "Hard"]:
        cnt = sum(1 for c in coding if c["level"] == lv)
        pdf.draw_text(f"* {lv} Level ({cnt} Problems with Approach, Complexity & Code)", size=10.0, indent=10)
        pdf.add_space(2)
    pdf.add_space(8)
    pdf.draw_heading("Part 4: Quick-Revision Cheat Sheets & Big-O Reference", size=12)
    pdf.draw_text("* Time Complexity, Built-in Functions, Concurrency, File Modes & 9-Day Checklist", size=10.0, indent=10)

    # Part 1: Modules
    for m in modules:
        pdf.new_page(show_header=True)
        pdf.draw_heading(f"{m['studyDay']} | Playlist {m['playlistRange']}", size=11, color=(0.15, 0.40, 0.75))
        pdf.draw_heading(m["title"], size=16, color=(0.08, 0.14, 0.25))
        pdf.draw_text(m["summary"], size=9.5, color=(0.30, 0.35, 0.42))
        pdf.add_space(10)

        for t in m["topics"]:
            pdf.draw_heading(f"[{t['day']}] {t['title']}", size=12.5, color=(0.10, 0.25, 0.55))
            links = topic_links.get(t["day"], {})
            if links.get("videos"):
                v_str = " | ".join(f"{v['label']}: {v['url']}" for v in links["videos"])
                pdf.draw_text(f"Video(s): {v_str}", size=8.6, indent=8, color=(0.65, 0.12, 0.12))
            if links.get("gfg"):
                g_str = " | ".join(f"{g['label']}: {g['url']}" for g in links["gfg"])
                pdf.draw_text(f"GFG Docs: {g_str}", size=8.6, indent=8, color=(0.08, 0.42, 0.20))
            if links.get("videos") or links.get("gfg"):
                pdf.add_space(3)
            for d in t["docs"]:
                pdf.draw_text(f"* {d}", size=10.0, indent=8)
                pdf.add_space(3)
            if t.get("syntax"):
                pdf.draw_text(f"Syntax: {t['syntax']}", size=9.6, bold=True, indent=8, color=(0.18, 0.25, 0.35))
                pdf.add_space(2)
            if t.get("reference"):
                pdf.draw_text(f"Quick Reference: {t['reference']}", size=9.6, bold=True, indent=8, color=(0.12, 0.32, 0.58))
                pdf.add_space(4)
            pdf.draw_code_block(t["code"])
            if t.get("output"):
                pdf.draw_text(f"Output: {' | '.join(t['output'].splitlines())}", size=9.2, indent=8, color=(0.10, 0.42, 0.20))
                pdf.add_space(3)
            pdf.draw_text(f"Interview Gotcha: {t['gotcha']}", size=9.6, bold=True, color=(0.55, 0.25, 0.05))
            pdf.add_space(20)

    # Part 2: Company Interview Questions (Grouped by Type)
    qtype_order = ["Conceptual", "Output Prediction", "Debugging", "System Design", "Scenario"]
    qtype_desc = {
        "Conceptual": "Deep-dive questions on CPython internals, memory, GIL, OOP, MRO, and core semantics.",
        "Output Prediction": "Tricky code snippets frequently asked in screening rounds at product and service companies.",
        "Debugging": "Real-world bug-hunting scenarios covering async blocking, closures, mutability, and precision.",
        "System Design": "Architecture, scaling, caching, rate limiting, and concurrency trade-off questions.",
        "Scenario": "Practical engineering decisions: dependency isolation, circular imports, testing, and memory leaks.",
    }
    q_counter = 1
    for qt in qtype_order:
        group = [q for q in interviews if q.get("qtype", "Conceptual") == qt]
        if not group:
            continue
        pdf.new_page(show_header=True)
        pdf.draw_heading(f"PART 2: INTERVIEW QUESTIONS -- {qt.upper()}", size=16, color=(0.10, 0.25, 0.55))
        pdf.draw_text(qtype_desc.get(qt, ""), size=10.2, color=(0.30, 0.35, 0.42))
        pdf.add_space(12)
        for q in group:
            pdf.ensure_space(80)
            pdf.draw_text(f"Q{q_counter}. [{q['company']} | {qt} | {q['topic']}]", size=9.8, bold=True, color=(0.15, 0.40, 0.75))
            pdf.draw_text(q["question"], size=10.5, bold=True, color=(0.08, 0.15, 0.30))
            pdf.add_space(2)
            pdf.draw_text(f"Answer: {q['answer']}", size=10.0, indent=8)
            pdf.add_space(12)
            q_counter += 1

    # Part 3: Coding Questions (Grouped Day-Wise: Days 1-10 through Days 96-100)
    day_modules = [m for m in modules if m["id"].startswith("day-")]
    c_counter = 1
    for m in day_modules:
        group = [c for c in coding if c.get("dayId") == m["id"]]
        if not group:
            continue
        pdf.new_page(show_header=True)
        pdf.draw_heading(f"PART 3: DAY-WISE PRACTICE -- {m['studyDay'].upper()} ({m['playlistRange']})", size=15, color=(0.10, 0.25, 0.55))
        pdf.draw_text(f"Topic Focus: {m['title']}", size=10.2, color=(0.30, 0.35, 0.42))
        pdf.add_space(12)
        for idx_in_day, c in enumerate(group, start=1):
            lv = c["level"]
            if idx_in_day <= 5:
                pdf.ensure_space(95)
                pdf.draw_heading(f"#{c_counter} [{lv.upper()}] {c['title']} ({c['topic']})", size=12, color=(0.10, 0.25, 0.55))
                pdf.draw_text(c["prompt"], size=10.0)
                pdf.draw_text(f"Example: {c['example']} | {c['complexity']}", size=9.2, color=(0.30, 0.35, 0.42))
                if c.get("intuition"):
                    pdf.draw_text(f"Approach: {c['intuition']}", size=9.4)
                pdf.add_space(4)
                pdf.draw_code_block(c["solution"])
                pdf.draw_text(f"Explanation: {c['explanation']}", size=9.4, color=(0.20, 0.24, 0.30))
                pdf.add_space(12)
            else:
                pdf.ensure_space(55)
                pdf.draw_text(f"#{c_counter} [{lv.upper()}] {c['title']} ({c['topic']}) -- {c['complexity']}", size=9.8, bold=True, color=(0.10, 0.25, 0.55))
                pdf.draw_text(f"Problem: {c['prompt']} (Ex: {c['example']})", size=9.2, indent=6)
                pdf.draw_code_block(c["solution"])
                pdf.add_space(6)
            c_counter += 1

    # Part 4: Appendix Cheat Sheets
    pdf.new_page(show_header=True)
    pdf.draw_heading("PART 4: QUICK-REVISION CHEAT SHEETS & BIG-O REFERENCE", size=16, color=(0.10, 0.25, 0.55))
    pdf.add_space(8)
    pdf.draw_heading("0. Core Collections Comparison (GeeksforGeeks Standard)", size=12.5)
    for line in [
        "* List []      : Ordered=Yes | Mutable=Yes | Duplicates=Yes | Indexing=Yes | Lookup=O(N)",
        "* Tuple ()     : Ordered=Yes | Mutable=No  | Duplicates=Yes | Indexing=Yes | Lookup=O(N)",
        "* Set {}       : Ordered=No  | Mutable=Yes | Duplicates=No  | Indexing=No  | Lookup=O(1) avg",
        "* Dict {K:V}   : Ordered=Yes | Mutable=Yes | Keys=Unique  | Indexing=Key | Lookup=O(1) avg",
    ]:
        pdf.draw_text(line, size=10.0, indent=8)
        pdf.add_space(3)
    pdf.add_space(10)
    pdf.draw_heading("1. Time Complexity of Core Python Operations", size=12.5)
    for line in [
        "* list: index O(1) | append O(1) | pop() O(1) | insert(0, x) O(N) | x in list O(N) | sort O(N log N)",
        "* dict: get/set/del O(1) avg, O(N) worst | k in dict O(1) avg | copy O(N)",
        "* set: add/remove/discard O(1) avg | x in set O(1) avg | union/intersection O(len(s)+len(t))",
        "* collections.deque: append/appendleft/pop/popleft O(1) | index access O(N)",
    ]:
        pdf.draw_text(line, size=10.0, indent=8)
        pdf.add_space(3)
    pdf.add_space(10)
    pdf.draw_heading("2. Essential Built-in Functions", size=12.5)
    for line in [
        "* len(), type(), isinstance(), id(), dir(), help(), repr(), str(), int(), float(), bool()",
        "* enumerate(seq, start=0), zip(a, b), sorted(seq, key=..., reverse=...), reversed(seq)",
        "* any(iter), all(iter), sum(iter, start=0), min(iter), max(iter), abs(), round(), divmod()",
        "* map(fn, iter), filter(fn, iter), open(path, mode, encoding='utf-8')",
    ]:
        pdf.draw_text(line, size=10.0, indent=8)
        pdf.add_space(3)
    pdf.add_space(10)
    pdf.draw_heading("3. Concurrency & File Modes Summary", size=12.5)
    for line in [
        "* File Modes: 'r' (read), 'w' (overwrite), 'a' (append), 'x' (exclusive create), 'b' (binary), '+' (r/w)",
        "* CPU-bound tasks -> ProcessPoolExecutor (bypasses GIL across CPU cores)",
        "* I/O-bound (sync libs like requests) -> ThreadPoolExecutor",
        "* High-concurrency I/O (1000+ connections) -> asyncio + aiohttp / httpx",
    ]:
        pdf.draw_text(line, size=10.0, indent=8)
        pdf.add_space(3)
    pdf.add_space(10)
    pdf.draw_heading("4. Essential Dunder / Magic Methods Reference", size=12.5)
    for line in [
        "* Lifecycle: __new__(cls) allocates | __init__(self) initializes | __del__(self) finalizer",
        "* Representation: __repr__(self) developer/debug | __str__(self) user-friendly print()",
        "* Containers: __len__(self) | __getitem__(self, k) | __setitem__(self, k, v) | __contains__(self, x)",
        "* Operators: __add__, __sub__, __mul__, __truediv__, __eq__, __lt__, __hash__, __call__",
        "* Context Managers: __enter__(self) | __exit__(self, exc_type, exc_val, exc_tb)",
    ]:
        pdf.draw_text(line, size=10.0, indent=8)
        pdf.add_space(3)
    pdf.add_space(10)
    pdf.draw_heading("5. Regular Expressions (re) Quick Reference", size=12.5)
    for line in [
        "* Anchors & Boundaries: ^ (start), $ (end), \\b (word boundary)",
        "* Character Classes: \\d (digit), \\w (word char), \\s (whitespace), . (any except newline), [a-zA-Z]",
        "* Quantifiers: * (0+), + (1+), ? (0 or 1), {m,n} (m to n), *? / +? (non-greedy)",
        "* Groups & Lookarounds: (...) capture, (?:...) non-capturing, (?=...) positive lookahead",
    ]:
        pdf.draw_text(line, size=10.0, indent=8)
        pdf.add_space(3)
    pdf.add_space(10)
    pdf.draw_heading("6. 9-Day Year-End Execution Checklist (Dec 23 - Dec 31, 2026)", size=12.5)
    for m in modules:
        pdf.draw_text(f"[ ] {m['studyDay']} ({m['playlistRange']}): {m['title']}", size=10.0, indent=8)
        pdf.add_space(3)

    PS_PATH.write_text(pdf.finish(), encoding="utf-8")
    subprocess.run(["ps2pdf", str(PS_PATH), str(PDF_PATH)], check=True)
    PS_PATH.unlink(missing_ok=True)
    print(f"Generated {PDF_PATH} ({PDF_PATH.stat().st_size} bytes, {pdf.page_num} pages)")


if __name__ == "__main__":
    build_pdf()

