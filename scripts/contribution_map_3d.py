"""Render a repository-hosted isometric contribution map from GitHub's existing calendar snapshot."""
import datetime as dt
import math
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

NS = "{http://www.w3.org/2000/svg}"
SOURCE = Path("assets/contribution-city.svg")
DEST = Path("assets/contribution-map-3d.svg")

def read_days(xml):
    days = {}
    for title in ET.fromstring(xml).iter(NS + "title"):
        match = re.fullmatch(r"(\d{4}-\d{2}-\d{2}): (\d+) contributions?", title.text or "")
        if match:
            date, count = dt.date.fromisoformat(match[1]), int(match[2])
            if date in days:
                raise ValueError("Duplicate calendar date")
            days[date] = count
    if not days:
        raise ValueError("No calendar days found")
    ordered = sorted(days.items())
    if (ordered[-1][0] - ordered[0][0]).days + 1 != len(ordered):
        raise ValueError("Incomplete calendar snapshot")
    return ordered

def render(days):
    first, last = days[0][0], days[-1][0]
    sunday = first - dt.timedelta(days=(first.weekday()+1)%7)
    total = sum(n for _, n in days)
    active = sum(n > 0 for _, n in days)
    peak = max(n for _, n in days)
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="500" viewBox="0 0 1080 500" role="img" aria-labelledby="title desc"><title id="title">3D GitHub contribution map</title><desc id="desc">Isometric daily contribution bars from GitHub calendar data.</desc><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop stop-color="#0b1323"/><stop offset="1" stop-color="#1a2037"/></linearGradient></defs><rect x="1" y="1" width="1078" height="498" rx="18" fill="url(#bg)" stroke="#415477"/><g font-family="Arial,sans-serif">']
    def text(x, y, value, size=14, color="#b8c7da"):
        from html import escape
        parts.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}">{escape(str(value))}</text>')
    text(30,36,"GITHUB / CONTRIBUTION LANDSCAPE",15,"#80dfff")
    text(30,77,"Every day builds the next level.",30,"#f4f8ff")
    text(30,108,f"{total} contributions  ·  {active} active days  ·  peak {peak}/day",17)
    text(30,132,f"{first.isoformat()} to {last.isoformat()} · GitHub calendar snapshot",13)
    def poly(points, fill, stroke="#17263c"):
        coords = " ".join(f"{x:.1f},{y:.1f}" for x,y in points)
        parts.append(f'<polygon points="{coords}" fill="{fill}" stroke="{stroke}" stroke-width=".6"/>')
    tiles = []
    for date,n in days:
        week,day = divmod((date-sunday).days,7)
        x,y = 130+week*16.3-day*11.8, 205+week*2.6+day*10.5
        tiles.append((y,x,date,n))
    for y,x,date,n in sorted(tiles):
        # Four corners of a true axonometric tile; taller bars indicate more activity.
        a,b,c,d = (x,y),(x+14,y+2.3),(x+4,y+11.3),(x-10,y+9)
        h = 0 if n == 0 else min(95, 8+18*math.sqrt(n))
        top = [(px,py-h) for px,py in (a,b,c,d)]
        palette = ("#21334c","#17263c","#142238") if n==0 else ("#62d9d0","#268c9c","#226579") if n<4 else ("#9ebfff","#556caf","#3f527e") if n<8 else ("#ffc271","#ba7433","#8c4e29")
        parts.append(f'<g><title>{date}: {n} contributions</title>')
        if h:
            poly([top[1],top[2],c,b],palette[1])
            poly([top[2],top[3],d,c],palette[2])
        poly(top,palette[0])
        parts.append("</g>")
    for date,n in days:
        if date.day==1 or date==first:
            week=(date-sunday).days//7
            text(63+week*16.3, 320+week*2.6, date.strftime("%b"),11)
    for i,(label,color) in enumerate([("0","#21334c"),("1–3","#62d9d0"),("4–7","#9ebfff"),("8+","#ffc271")]):
        x=30+i*106
        parts.append(f'<rect x="{x}" y="465" width="15" height="15" rx="3" fill="{color}"/>')
        text(x+22,477,label,13)
    text(530,477,"Height is square-root scaled; hover for exact daily counts.",13)
    parts.append("</g></svg>")
    return "".join(parts)

def self_test():
    fixture = '<svg xmlns="http://www.w3.org/2000/svg"><title>2026-12-12: 0 contributions</title><title>2026-12-13: 4 contributions</title><title>2026-12-14: 2 contributions</title></svg>'
    days = read_days(fixture)
    output = render(days)
    assert len(days)==3 and "6 contributions" in output and "2 active days" in output
    root = ET.fromstring(output)
    assert any(t.text == "2026-12-13: 4 contributions" for t in root.iter(NS+"title"))
    try:
        read_days('<svg xmlns="http://www.w3.org/2000/svg"/>')
    except ValueError:
        pass
    else:
        raise AssertionError("Empty input accepted")

if __name__ == "__main__":
    self_test()
    if "--self-test" not in sys.argv:
        output = render(read_days(SOURCE.read_text(encoding="utf-8")))
        ET.fromstring(output)
        DEST.write_text(output, encoding="utf-8")
