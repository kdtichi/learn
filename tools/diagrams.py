"""Inline SVG step diagrams for the guides.

Every diagram is drawn on a 480x270 canvas with CSS classes from
assets/styles.css ("Diagram palette"), so it follows light/dark theme.
Each entry in DIAGRAMS is (template, args, caption). Use render(key).
"""
from html import escape

W, H = 480, 270

# --------------------------------------------------------------------------
# Icons: drawn in a 32x32 box, stroked
# --------------------------------------------------------------------------
ICONS = {
    "coin": '<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="6.5"/>',
    "bank": '<path d="M4 13 16 5l12 8zM8 16v8M13 16v8M19 16v8M24 16v8M4 27.5h24"/>',
    "building": '<rect x="8" y="4" width="16" height="24" rx="2"/><path d="M12 10h8M12 15h8M12 20h8"/>',
    "phone": '<rect x="9" y="3" width="14" height="26" rx="3.5"/><path d="M14 25h4"/>',
    "lock": '<rect x="7" y="14" width="18" height="14" rx="3"/><path d="M11 14v-4a5 5 0 0 1 10 0v4M16 19v4"/>',
    "shield": '<path d="M16 3 27 7v8c0 7-5 12-11 14C10 27 5 22 5 15V7z"/><path d="m11 16 4 4 6.5-7.5"/>',
    "key": '<circle cx="10" cy="16" r="5.5"/><path d="M15.5 16H29M24 16v5M28.5 16v4"/>',
    "clock": '<circle cx="16" cy="16" r="12"/><path d="M16 9v7l5 3"/>',
    "calendar": '<rect x="5" y="7" width="22" height="21" rx="3"/><path d="M5 13h22M11 4v6M21 4v6"/>',
    "doc": '<path d="M8 3h11l6 6v20H8z"/><path d="M19 3v6h6M12 16h9M12 21h9"/>',
    "warn": '<path d="M16 4 29 27H3z"/><path d="M16 12v7M16 23v.5"/>',
    "check": '<circle cx="16" cy="16" r="12"/><path d="m10.5 16.5 3.8 3.8 7.5-8.3"/>',
    "cross": '<circle cx="16" cy="16" r="12"/><path d="m11.5 11.5 9 9M20.5 11.5l-9 9"/>',
    "person": '<circle cx="16" cy="10" r="5"/><path d="M6 28c0-6 4.5-9 10-9s10 3 10 9"/>',
    "chat": '<path d="M5 7h22v14H13l-6 5v-5H5z"/><path d="M10 12h12M10 16h8"/>',
    "chart": '<path d="M4 26l8-9 6 4 10-13M22 8h6v6"/>',
    "wallet": '<rect x="4" y="8" width="24" height="18" rx="3"/><path d="M20 14h8v6h-8a3 3 0 0 1 0-6zM7 8l14-4 2 4"/>',
    "card": '<rect x="3" y="8" width="26" height="17" rx="3"/><path d="M3 13h26M7 20h6"/>',
    "mail": '<rect x="4" y="8" width="24" height="17" rx="2.5"/><path d="m4.5 9.5 11.5 8.5 11.5-8.5"/>',
    "globe": '<circle cx="16" cy="16" r="12"/><ellipse cx="16" cy="16" rx="5" ry="12"/><path d="M4 16h24"/>',
    "search": '<circle cx="14" cy="14" r="8.5"/><path d="m20.5 20.5 7 7"/>',
    "gift": '<rect x="5" y="13" width="22" height="14" rx="1.5"/><path d="M4 9h24v4H4zM16 9v18M16 9c-3-6-9-3-5 0M16 9c3-6 9-3 5 0"/>',
    "plant": '<path d="M16 27V14M16 18c-7 0-9-6-9-9 6 0 9 3 9 9M16 14c0-6 4-9 9-9 0 5-3 9-9 9M10 27.5h12"/>',
    "chip": '<rect x="7" y="7" width="18" height="18" rx="3"/><rect x="12" y="12" width="8" height="8" rx="1"/><path d="M11 3v4M16 3v4M21 3v4M11 25v4M16 25v4M21 25v4"/>',
    "gear": '<circle cx="16" cy="16" r="5.5"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5M7 7l3.5 3.5M21.5 21.5 25 25M25 7l-3.5 3.5M10.5 21.5 7 25"/>',
    "chain": '<rect x="2.5" y="11" width="15" height="10" rx="5"/><rect x="14.5" y="11" width="15" height="10" rx="5"/>',
    "bell": '<path d="M8 22v-8a8 8 0 0 1 16 0v8l3 3H5zM13 28.5h6"/>',
    "id": '<rect x="3" y="7" width="26" height="18" rx="3"/><circle cx="11" cy="14.5" r="3"/><path d="M7 21c1-2.5 7-2.5 8 0M18 13h7M18 18h7"/>',
    "bolt": '<path d="M18 3 7 18h8l-2 11 11-15h-8z"/>',
    "hook": '<path d="M20 3v15a6 6 0 0 1-12 0v-3l3 3"/>',
    "blocks": '<rect x="3" y="11" width="8" height="10" rx="1.5"/><rect x="12" y="11" width="8" height="10" rx="1.5"/><rect x="21" y="11" width="8" height="10" rx="1.5"/>',
    "swap": '<path d="M5 11h20l-5-5M27 21H7l5 5"/>',
    "flag": '<path d="M7 29V4M7 5h17l-4 6 4 6H7"/>',
}


def icon(name, cx, cy, s=1.0, cls="d-brand-s"):
    return (f'<g class="{cls}" transform="translate({cx - 16 * s:.1f} {cy - 16 * s:.1f}) scale({s})">'
            f'{ICONS[name]}</g>')


def t(x, y, s, cls="d-t", anchor="start"):
    a = "" if anchor == "start" else f' text-anchor="{anchor}"'
    return f'<text x="{x:.0f}" y="{y:.0f}" class="{cls}"{a}>{escape(str(s))}</text>'


def lines(x, y, s, cls="d-t", anchor="start", step=17):
    return "".join(t(x, y + i * step, ln, cls, anchor) for i, ln in enumerate(str(s).split("\n")))


def rect(x, y, w, h, r=10, cls="d-card"):
    return f'<rect x="{x:.0f}" y="{y:.0f}" width="{w:.0f}" height="{h:.0f}" rx="{r}" class="{cls}"/>'


def circ(cx, cy, r, cls):
    return f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="{r}" class="{cls}"/>'


def arrow(x1, y1, x2, y2, cls="d-brand-s", dashed=True):
    d = f'<path d="M{x1:.0f} {y1:.0f}L{x2:.0f} {y2:.0f}" class="{"d-dash" if dashed else cls}"/>'
    # arrowhead
    import math
    a = math.atan2(y2 - y1, x2 - x1)
    p1 = (x2 - 9 * math.cos(a - .5), y2 - 9 * math.sin(a - .5))
    p2 = (x2 - 9 * math.cos(a + .5), y2 - 9 * math.sin(a + .5))
    return d + f'<path d="M{p1[0]:.1f} {p1[1]:.1f}L{x2:.0f} {y2:.0f}L{p2[0]:.1f} {p2[1]:.1f}" class="{cls}"/>'


def marker(kind, cx, cy, r=10):
    if kind == "+":
        return circ(cx, cy, r, "d-brand") + f'<path d="M{cx-4} {cy}l3 3 5.5-6" class="d-brand-s" style="stroke:var(--brand-ink);stroke-width:2.4"/>'
    if kind == "-":
        return circ(cx, cy, r, "d-accent") + f'<path d="M{cx-3.5} {cy-3.5}l7 7M{cx+3.5} {cy-3.5}l-7 7" class="d-brand-s" style="stroke:var(--brand-ink);stroke-width:2.4"/>'
    if kind == "!":
        return circ(cx, cy, r, "d-warnink") + f'<path d="M{cx} {cy-5}v5M{cx} {cy+4}v.5" class="d-brand-s" style="stroke:var(--warn-bg);stroke-width:2.6"/>'
    if kind.isdigit():
        return circ(cx, cy, r + 1, "d-brand") + t(cx, cy + 4.5, kind, "d-tw", "middle")
    return circ(cx, cy, 4, "d-muted")


def badge(cx, cy, r, name, hi=False):
    return circ(cx, cy, r, "d-asoft" if hi else "d-soft") + icon(name, cx, cy, r / 24, "d-accent-s" if hi else "d-brand-s")


# --------------------------------------------------------------------------
# Templates
# --------------------------------------------------------------------------

def T_phone(title, rows, button=None, side=None, hi=None):
    x, y, w, h = 30, 9, 214, 252
    o = rect(x, y, w, h, 30) + rect(x + w / 2 - 22, y + 10, 44, 6, 3, "d-line")
    o += t(x + 20, y + 50, title, "d-th")
    for i, (label, value) in enumerate(rows):
        ry = y + 80 + i * 31
        if hi == i:
            o += rect(x + 10, ry - 21, w - 20, 31, 9, "d-asoft") + rect(x + 10, ry - 21, w - 20, 31, 9, "d-accent-s")
        o += t(x + 20, ry, label, "d-ts") + t(x + w - 20, ry, value, "d-t", "end")
        if i < len(rows) - 1 and hi not in (i, i + 1):
            o += rect(x + 20, ry + 11, w - 40, 1, 0, "d-line")
    if button:
        by = y + h - 50
        if hi == "button":
            o += rect(x + 12, by - 6, w - 24, 50, 25, "d-accent-s")
        o += rect(x + 18, by, w - 36, 38, 19, "d-brand") + t(x + w / 2, by + 24, button, "d-tw", "middle")
    if side:
        ic, head, body = side
        sx = 270
        o += badge(sx + 26, 62, 24, ic, True)
        o += lines(sx, 118, head, "d-th", step=21)
        o += lines(sx, 118 + 22 * (head.count("\n") + 1), body, "d-tm", step=19)
        if hi is not None:
            ty = y + h - 31 if hi == "button" else y + 80 + hi * 31 - 6
            o += arrow(sx - 6, 86, x + w + 6, ty, "d-accent-s")
    return o


def T_flow(nodes, labels=(), hi=None):
    n = len(nodes)
    xs = {2: [130, 350], 3: [80, 240, 400], 4: [64, 181, 299, 416]}[n]
    cy, r = 100, 36 if n < 4 else 32
    o = ""
    for i in range(n - 1):
        o += arrow(xs[i] + r + 8, cy, xs[i + 1] - r - 8, cy, "d-brand-s")
        if i < len(labels) and labels[i]:
            o += t((xs[i] + xs[i + 1]) / 2, cy - 14, labels[i], "d-ta", "middle")
    for i, nd in enumerate(nodes):
        ic, title = nd[0], nd[1]
        sub = nd[2] if len(nd) > 2 else ""
        h_ = hi == i or (isinstance(hi, (list, tuple)) and i in hi)
        o += badge(xs[i], cy, r, ic, h_)
        o += lines(xs[i], cy + r + 32, title, "d-t", "middle")
        if sub:
            o += lines(xs[i], cy + r + 32 + 18 * (title.count("\n") + 1) + 2, sub, "d-ts", "middle", 16)
    return o


def T_compare(left, right):
    o = ""
    for k, (title, ic, items) in enumerate((left, right)):
        x = 18 + k * 230
        o += rect(x, 18, 214, 234, 18)
        o += badge(x + 36, 56, 20, ic, ic in ("cross", "warn"))
        o += lines(x + 66, 62, title, "d-th")
        yy = 112
        for sym, text in items:
            o += marker(sym, x + 30, yy - 5, 9)
            o += lines(x + 48, yy, text, "d-ti", step=17)
            yy += 36 + 17 * text.count("\n")
    o += circ(240, 135, 17, "d-brand") + t(240, 140, "vs", "d-tw", "middle")
    return o


def T_list(title, items, ic=None):
    o = rect(18, 18, 444, 234, 18) + t(42, 58, title, "d-th")
    if ic:
        o += badge(420, 56, 24, ic)
    step = 34 if len(items) <= 4 else 31
    for i, (sym, text) in enumerate(items):
        yy = 100 + i * step
        o += marker(sym, 52, yy - 5, 10) + t(74, yy, text, "d-t")
    return o


def T_tiles(items, title=None):
    n = len(items)
    top = 46 if title else 22
    o = t(240, 30, title, "d-tm", "middle") if title else ""
    gap = 12
    w = (448 - (n - 1) * gap) / n
    for i, it in enumerate(items):
        ic, head, sub = it[0], it[1], it[2]
        hi = len(it) > 3 and it[3]
        x = 16 + i * (w + gap)
        o += rect(x, top, w, 248 - top, 16, "d-card")
        o += badge(x + w / 2, top + 54, 28, ic, hi)
        o += lines(x + w / 2, top + 120, head, "d-t", "middle")
        o += lines(x + w / 2, top + 142 + 17 * head.count("\n"), sub, "d-ts", "middle", 16)
    return o


def T_stack(title, rows):
    o = rect(18, 18, 444, 234, 18) + t(42, 56, title, "d-th")
    for i, (label, frac, tag) in enumerate(rows):
        yy = 98 + i * 52
        o += t(42, yy, label, "d-t") + t(438, yy, tag, "d-ta" if frac < .5 else "d-tbr", "end")
        o += rect(42, yy + 10, 396, 12, 6, "d-line")
        o += rect(42, yy + 10, 396 * frac, 12, 6, "d-brand" if frac >= .5 else "d-accent")
    return o


def T_bars(title, rows, note=None):
    o = t(24, 36, title, "d-th")
    mx = max(r[1] for r in rows) or 1
    for i, row in enumerate(rows):
        label, val, shown = row[0], row[1], row[2]
        hi = len(row) > 3 and row[3]
        yy = 86 + i * 50
        o += t(24, yy + 5, label, "d-t")
        bw = max(8, 196 * val / mx)
        o += rect(150, yy - 11, 196, 22, 11, "d-line") + rect(150, yy - 11, bw, 22, 11, "d-accent" if hi else "d-brand")
        o += t(356, yy + 5, shown, "d-ta" if hi else "d-tbr")
    if note:
        o += t(24, 254, note, "d-ts")
    return o


def T_timeline(points, hi=None, title=None):
    n = len(points)
    x0, x1, y = 60, 420, 140
    o = t(240, 34, title, "d-tm", "middle") if title else ""
    o += rect(x0, y - 2, x1 - x0, 4, 2, "d-line")
    for i, (label, sub) in enumerate(points):
        x = x0 + (x1 - x0) * i / (n - 1)
        h_ = hi == i
        o += circ(x, y, 13, "d-asoft" if h_ else "d-soft") + circ(x, y, 7, "d-accent" if h_ else "d-brand")
        o += lines(x, y - 32, label, "d-ta" if h_ else "d-tbr", "middle")
        o += lines(x, y + 40, sub, "d-t" if h_ else "d-ts", "middle", 17)
    return o


def T_chart(values, marks=(), title=None, band=None):
    x0, x1, y0, y1 = 36, 448, 50, 222
    n = len(values)
    pts = [(x0 + (x1 - x0) * i / (n - 1), y1 - (y1 - y0) * v) for i, v in enumerate(values)]
    o = t(36, 32, title, "d-th") if title else ""
    o += rect(x0, y1, x1 - x0, 2, 1, "d-line")
    area = "M" + " L".join(f"{x:.0f} {y:.0f}" for x, y in pts) + f" L{x1} {y1} L{x0} {y1}Z"
    o += f'<path d="{area}" class="d-soft"/>'
    o += '<path d="M' + " L".join(f"{x:.0f} {y:.0f}" for x, y in pts) + '" class="d-brand-s"/>'
    for idx, label, hi in marks:
        x, y = pts[idx]
        o += circ(x, y, 7, "d-accent" if hi else "d-brand")
        right = x > 300
        o += t(x - 14 if right else x + 14, y + 5, label, "d-ta" if hi else "d-tbr", "end" if right else "start")
    return o


def T_stats(stats):
    n = len(stats)
    w = (448 - (n - 1) * 12) / n
    o = ""
    for i, (big, sub, hi) in enumerate(stats):
        x = 16 + i * (w + 12)
        o += rect(x, 26, w, 218, 18, "d-asoft" if hi else "d-card")
        o += t(x + w / 2, 122, big, "d-big", "middle")
        o += lines(x + w / 2, 160, sub, "d-ts", "middle", 17)
    return o


def T_chat(msgs):
    o = ""
    y = 22
    for who, text, flag in msgs:
        ls = text.split("\n")
        bw = max(len(l) for l in ls) * 7.3 + 30
        bh = 18 * len(ls) + 18
        if who == "them":
            o += badge(40, y + bh / 2, 18, "person")
            o += rect(68, y, bw, bh, 14, "d-card") + lines(83, y + 23, text, "d-ti", step=18)
            if flag:
                o += marker("!", 68 + bw + 18, y + bh / 2, 10)
        else:
            x = 456 - bw
            o += rect(x, y, bw, bh, 14, "d-brand") + lines(x + 15, y + 23, text, "d-tw", step=18)
        y += bh + 14
    return o


def T_hub(center, spokes, label=None):
    ic, title = center
    o = ""
    pos = [(92, 62), (388, 62), (92, 208), (388, 208)]
    for (px, py), (sic, stitle) in zip(pos, spokes):
        o += f'<path d="M240 135L{px} {py}" class="d-dash"/>'
    o += circ(240, 135, 46, "d-asoft") + icon(ic, 240, 128, 1.3, "d-accent-s") + t(240, 166, title, "d-ta", "middle")
    for (px, py), (sic, stitle) in zip(pos, spokes):
        o += rect(px - 74, py - 24, 148, 48, 14, "d-card") + icon(sic, px - 50, py, .8) + t(px - 28, py + 5, stitle, "d-t")
    if label:
        o += t(240, 258, label, "d-ts", "middle")
    return o


def T_ledger(headers, rows, widths, hi=None):
    o = rect(14, 22, 452, 226, 16) + f'<path d="M14 38a16 16 0 0 1 16-16h420a16 16 0 0 1 16 16v26H14z" class="d-bg"/>'
    xs = [30]
    for w_ in widths[:-1]:
        xs.append(xs[-1] + w_)
    for x, hd in zip(xs, headers):
        o += t(x, 50, hd, "d-ts")
    for i, row in enumerate(rows):
        yy = 92 + i * 38
        if hi == i:
            o += rect(22, yy - 24, 436, 34, 9, "d-asoft")
        for j, (x, cell) in enumerate(zip(xs, row)):
            o += t(x, yy, cell, "d-t" if j else "d-ts")
        if i < len(rows) - 1:
            o += rect(30, yy + 13, 420, 1, 0, "d-line")
    return o


def T_gap():
    o = t(240, 40, "Where the spread hides", "d-th", "middle")
    o += rect(50, 160, 380, 6, 3, "d-line")
    o += rect(190, 156, 110, 14, 7, "d-asoft")
    for x, lab, sub, cls in ((190, "Market price", "$96,000", "d-brand"), (300, "Price you pay", "$96,600", "d-accent")):
        o += circ(x, 163, 11, cls) + t(x, 120, lab, "d-t", "middle") + t(x, 140, sub, "d-tbr" if cls == "d-brand" else "d-ta", "middle")
    o += '<path d="M192 196 q0 10 10 10 h33 q10 0 10 10 q0 -10 10 -10 h33 q10 0 10 -10" class="d-accent-s"/>'
    o += t(245, 244, "Spread ≈ 0.6% (example)", "d-ta", "middle")
    return o


def T_dca(prices, amount=200):
    o = t(24, 34, f"${amount} every month (example prices)", "d-th")
    n = len(prices)
    mx = max(prices)
    bw = 52
    gap = (432 - n * bw) / (n - 1)
    for i, p in enumerate(prices):
        x = 24 + i * (bw + gap)
        h = 120 * p / mx
        low = p == min(prices)
        o += rect(x, 206 - h, bw, h, 8, "d-asoft" if low else "d-soft")
        o += t(x + bw / 2, 226, f"${p}", "d-ts", "middle")
        o += t(x + bw / 2, 198 - h, f"{amount / p:.1f}", "d-ta" if low else "d-tbr", "middle")
    o += t(24, 254, "Numbers above bars = shares bought. Low price, more shares.", "d-ts")
    return o


def T_ticket(hi, side):
    rows = [("Symbol", "VTI"), ("Action", "Buy"), ("Order type", "Limit $281.40"), ("Timing", "Day")]
    return T_phone("Trade", rows, "Review order", side, hi)


def T_seed():
    o = rect(18, 18, 444, 234, 18) + t(42, 56, "Recovery phrase", "d-th") + t(438, 56, "Keep offline", "d-ta", "end")
    for i in range(12):
        c, r_ = i % 3, i // 3
        x, y = 42 + c * 136, 82 + r_ * 40
        o += rect(x, y, 124, 30, 9, "d-bg") + t(x + 12, y + 20, f"{i + 1}.", "d-ts") + rect(x + 36, y + 13, 70 - (i * 7) % 30, 6, 3, "d-line")
    return o


TEMPLATES = {k[2:].lower(): v for k, v in globals().items() if k.startswith("T_")}

# --------------------------------------------------------------------------
# Diagram content: key -> (template, kwargs, caption)
# --------------------------------------------------------------------------

DIAGRAMS = {
    # ---- Crypto: what you're buying
    "basics/what-is-crypto": ("flow", dict(nodes=[("key", "Private key", "proves it's yours"), ("blocks", "Blockchain", "shared record"), ("coin", "Coins move", "to the new owner")], labels=["signs", "updates"], hi=0),
                              "Whoever controls the private key can move the coins recorded on the blockchain."),
    "basics/bitcoin": ("stats", dict(stats=[("21M", "maximum bitcoin\nthat can ever exist", False), ("100M", "satoshis in\none bitcoin", False), ("$20", "is enough to buy\na slice", True)]),
                       "Bitcoin's supply is capped, and it can be bought in tiny fractions."),
    "basics/ether": ("flow", dict(nodes=[("phone", "You use an app", "lending, trading…"), ("gear", "Smart contract", "runs automatically"), ("coin", "Gas paid in ETH", "to the network")], hi=2),
                     "Ether pays the network fees (gas) for running smart-contract programs."),
    "basics/stablecoins": ("flow", dict(nodes=[("coin", "1 stablecoin", "aims to equal $1"), ("bank", "Reserves", "cash + T-bills"), ("swap", "Redeem for $1", "if issuer honors it")], labels=["backed by", ""], hi=1),
                           "A stablecoin is only as stable as the reserves behind it."),
    "basics/altcoins": ("chart", dict(values=[.08, .1, .12, .2, .45, .95, .7, .3, .12, .06], marks=[(5, "Hype peak", False), (9, "−90%", True)], title="Example: a hype-driven coin"),
                        "Illustration only. Small coins can rise fast and fall even faster."),
    # ---- First purchase
    "first-purchase/before": ("list", dict(title="Decide before you sign up", items=[("1", "A maximum you could afford to lose"), ("2", "Keep coins on the app or move them?"), ("3", "Emergency fund already in place"), ("4", "Which platforms serve your state")], ic="flag"),
                              "Two minutes of planning makes every later choice easier."),
    "first-purchase/signup": ("phone", dict(title="Verify identity", rows=[("Legal name", "✓"), ("Date of birth", "✓"), ("SSN", "•••• 1234"), ("Photo ID", "Uploaded")], button="Turn on 2FA", side=("shield", "Do this first", "Turn on two-factor\nbefore you deposit\nany money."), hi="button"),
                              "Identity checks are required by law. Secure the account before funding it."),
    "first-purchase/funding": ("tiles", dict(items=[("bank", "Bank (ACH)", "Usually free\n1–5 days"), ("card", "Debit card", "Instant\nfee of a few %"), ("globe", "Wire", "Fast\nbank may charge"), ("cross", "Credit card", "Often blocked\navoid", True)]),
                               "Bank transfers are usually the cheapest way to fund an account."),
    "first-purchase/order": ("phone", dict(title="Review order", rows=[("Buy", "$25.00 of BTC"), ("Price", "$96,450"), ("Fee", "$0.99"), ("You get", "0.000258 BTC")], button="Confirm", side=("search", "Read this line", "\"You get\" shows the\nreal cost after\nspread and fees."), hi=3),
                             "Example only. Compare the amount you receive across platforms."),
    "first-purchase/recurring": ("dca", dict(prices=[50, 40, 25, 40, 55, 50], amount=25),
                                 "Dollar-cost averaging: the same amount buys more when prices are low."),
    "first-purchase/after": ("list", dict(title="After you buy", items=[("+", "Save the date, amount and price"), ("+", "Decide where the coins will live"), ("+", "Download a statement each year"), ("!", "Expect big day-to-day swings")], ic="doc"),
                             "Good records now save headaches at tax time."),
    # ---- Fees
    "fees/spread": ("gap", {}, "The spread is built into the price quote rather than shown as a separate fee."),
    "fees/trading-fee": ("compare", dict(left=("Taker", "bolt", [("·", "Fills instantly"), ("·", "Market order"), ("-", "Higher fee")]), right=("Maker", "clock", [("·", "Waits on the order\nbook"), ("·", "Limit order"), ("+", "Lower fee")])),
                         "Pro screens charge makers less because their orders add liquidity."),
    "fees/funding-fees": ("bars", dict(title="Typical cost to deposit $100", rows=[("Bank (ACH)", .3, "Usually free"), ("Wire transfer", 1.2, "Bank fee"), ("Debit card", 2.5, "A few %", True)], note="Illustrative. Check each platform's fee page."),
                          "How you fund the account can matter as much as the trading fee."),
    "fees/network": ("flow", dict(nodes=[("building", "Platform", "sends coins"), ("blocks", "Network", "charges gas"), ("wallet", "Your wallet", "receives coins")], labels=["fee", ""], hi=1),
                     "The blockchain charges its own fee whenever coins move off a platform."),
    "fees/conversion": ("tiles", dict(items=[("swap", "Coin swaps", "conversion\nspread"), ("card", "Crypto card", "foreign\ntransaction fees"), ("plant", "Staking", "provider keeps\na % of rewards")]),
                        "Smaller fees that are easy to miss."),
    "fees/compare": ("bars", dict(title="$100 in, how much bitcoin out?", rows=[("Platform A", 1021, "0.001021 BTC", True), ("Platform B", 1008, "0.001008 BTC"), ("Platform C", 990, "0.000990 BTC")], note="Illustrative. Most crypto for the same dollars = cheapest."),
                     "Compare the final amount received, not the advertised fee."),
    # ---- Wallets
    "wallets/what": ("flow", dict(nodes=[("doc", "Recovery phrase", "12 or 24 words"), ("key", "Private keys", "generated from it"), ("blocks", "Your coins", "on the blockchain")], labels=["creates", "control"], hi=0),
                     "Your recovery phrase is the master key to everything in the wallet."),
    "wallets/hot-cold": ("compare", dict(left=("Hot wallet", "phone", [("+", "Convenient"), ("+", "Fine for small\namounts"), ("-", "Online, so exposed")]), right=("Cold wallet", "chip", [("+", "Keys stay offline"), ("+", "For long-term\nholdings"), ("-", "Less convenient")])),
                         "Many people use both: hot for spending, cold for savings."),
    "wallets/phrase": ("seed", {}, "Write the words on paper or metal. Never photograph or type them online."),
    "wallets/sending": ("list", dict(title="Before every transfer", items=[("1", "Paste the address, check first & last characters"), ("2", "Confirm both sides use the same network"), ("3", "Send a small test amount first"), ("!", "Transfers are final: no undo button")], ic="wallet"),
                        "A ten-second check prevents permanent mistakes."),
    # ---- Security
    "security/2fa": ("stack", dict(title="Two-factor methods, strongest first", rows=[("Passkey or security key", .95, "Strongest"), ("Authenticator app", .7, "Strong"), ("SMS text code", .32, "Weakest")]),
                     "Phishing-resistant passkeys and security keys offer the best protection."),
    "security/sim": ("flow", dict(nodes=[("person", "Scammer calls\nyour carrier"), ("phone", "Your number\nmoves to them"), ("lock", "Your text codes\nare intercepted")], hi=2),
                     "Fix: ask your carrier for a port-out PIN or number lock."),
    "security/email": ("hub", dict(center=("mail", "Your email"), spokes=[("coin", "Crypto app"), ("bank", "Bank"), ("chart", "Brokerage"), ("wallet", "Wallet app")], label="Email can reset every other password. Protect it first."),
                       "Your email is the master key to your other accounts."),
    "security/settings": ("phone", dict(title="Security", rows=[("Withdrawal allow-list", "On"), ("Login alerts", "On"), ("Active devices", "Review"), ("API keys", "None")], button="Save settings", side=("shield", "Allow-list", "Coins can only go to\naddresses you approved\nin advance."), hi=0),
                          "Four settings that block most account-draining attacks."),
    "security/hacked": ("list", dict(title="If you think you've been hacked", items=[("1", "Lock the account via the official app"), ("2", "Secure email; sign out all sessions"), ("3", "Report at ic3.gov and reportfraud.ftc.gov"), ("!", "Ignore anyone offering paid \"recovery\"")], ic="warn"),
                        "Act fast: speed sometimes lets funds be frozen."),
    # ---- Scams
    "scams/rule": ("flow", dict(nodes=[("chat", "They contact\nyou first"), ("coin", "They steer you\nto send crypto"), ("warn", "Almost certainly\na scam")], hi=2),
                   "Unsolicited contact plus a request for crypto is the classic pattern."),
    "scams/investment": ("timeline", dict(points=[("Week 1", "\"Wrong number\"\ntext"), ("Week 3", "\"Try my\ntrading app\""), ("Week 5", "Fake profits\non screen"), ("Week 7", "Withdrawals\nblocked")], hi=3, title="How a fake-platform scam unfolds"),
                         "These scams build trust for weeks before asking for money."),
    "scams/impersonation": ("chat", dict(msgs=[("them", "Support here: your account\nhas been compromised.", True), ("them", "Move your funds to this\nsafe wallet right away.", True), ("you", "I'll contact support via\nthe official app myself.", False)]),
                            "Real support never asks you to move funds or share your phrase."),
    "scams/giveaway": ("flow", dict(nodes=[("coin", "You send 1 coin"), ("gift", "\"We send 2 back\""), ("cross", "Nothing returns")], hi=2),
                       "No one doubles your crypto. Celebrity videos are often deepfakes."),
    "scams/pump": ("chart", dict(values=[.1, .11, .13, .3, .65, .92, .4, .12, .08], marks=[(5, "Insiders sell", True), (8, "Latecomers lose", False)], title="Pump and dump (illustration)"),
                   "Hype pushes the price up so organizers can sell to latecomers."),
    "scams/recovery": ("chat", dict(msgs=[("them", "We recover stolen crypto.\n98% success rate!", True), ("them", "Just pay a $500\nupfront fee to start.", True), ("you", "Law enforcement never\ncharges recovery fees.", False)]),
                       "Victims of one scam are often targeted again by fake recovery services."),
    "scams/red-flags": ("list", dict(title="Red flags", items=[("!", "Guaranteed or very high returns"), ("!", "Pressure to act fast or keep it secret"), ("!", "Pay with crypto, gift cards or wires"), ("!", "A site you only reached via a stranger's link"), ("!", "Anyone asking for your recovery phrase")], ic="warn"),
                        "Any one of these is reason enough to stop."),
    "scams/report": ("tiles", dict(items=[("shield", "ic3.gov", "FBI Internet\nCrime Complaint\nCenter"), ("doc", "FTC", "reportfraud\n.ftc.gov"), ("building", "The platform", "may freeze funds\nif told quickly", True)]),
                     "Include transaction IDs and wallet addresses in every report."),
    # ---- Taxes
    "taxes/property": ("flow", dict(nodes=[("coin", "Buy", "not taxed"), ("clock", "Hold", "not taxed"), ("doc", "Sell, swap\nor spend", "taxable event")], hi=2),
                       "Tax generally applies when you dispose of crypto, not while you hold it."),
    "taxes/gains": ("compare", dict(left=("1 year or less", "clock", [("·", "Short-term gain"), ("-", "Taxed at ordinary\nincome rates")]), right=("Over 1 year", "calendar", [("·", "Long-term gain"), ("+", "0%, 15% or 20%\nrates")])),
                    "Holding period changes the tax rate on the same gain."),
    "taxes/forms": ("tiles", dict(items=[("doc", "Form 1040", "digital asset\nyes/no question"), ("doc", "Form 1099-DA", "sent by U.S.\nplatforms"), ("doc", "Form 8949", "lists each sale,\nthen Schedule D")]),
                    "The forms you're likely to see. Confirm current rules at irs.gov."),
    "taxes/records": ("ledger", dict(headers=["Date", "Action", "Amount", "USD value"], rows=[("Mar 3", "Buy", "0.010 BTC", "$900"), ("Jun 9", "Transfer", "0.010 BTC", "own wallet"), ("Oct 2", "Swap → ETH", "0.004 BTC", "$410"), ("Dec 1", "Staking reward", "0.02 SOL", "$4")], widths=[78, 136, 112, 110], hi=2),
                      "Example records. Transfers between your own wallets are not sales."),
    "taxes/help": ("tiles", dict(items=[("globe", "irs.gov", "/digital-assets\ncurrent guidance"), ("person", "Tax professional", "for staking, DeFi\nor business use")]),
                   "When things get complicated, check the source or get help."),
    # ---- Investing guides (rendered by assets/app.js)
    "roth-contribution/0": ("phone", dict(title="Accounts", rows=[("Individual", "$1,240"), ("Roth IRA", "Open one"), ("Traditional IRA", "—")], button="Open Roth IRA", side=("building", "Separate account", "Retirement accounts\nlive in their own\nsection of the app."), hi=1),
                            "Look for a Retirement or Accounts section."),
    "roth-contribution/1": ("phone", dict(title="Contribution", rows=[("Amount", "$500"), ("This tax year", "●"), ("Last tax year", "○")], button="Deposit", side=("calendar", "Jan 1 to deadline", "Both years can be\noffered until the April\ntax deadline."), hi=2),
                            "Choose the tax year carefully; it's hard to change later."),
    "roth-contribution/2": ("flow", dict(nodes=[("bank", "Deposit", "from your bank"), ("coin", "Cash in IRA", "not invested yet"), ("chart", "Place a buy", "now it's invested")], hi=1),
                            "Money sits as cash until you buy something inside the IRA."),
    "roth-contribution/3": ("stats", dict(stats=[("Limit", "yearly maximum\nset by the IRS", False), ("6%", "penalty each year\non the excess", True), ("Fix", "withdraw the excess\nbefore the deadline", False)]),
                            "Check this year's limit at irs.gov before contributing."),
    "limit-order-ticket/0": ("ticket", dict(hi=0, side=("search", "Symbol", "Check the ticker and\ncompany name match\nwhat you meant.")), "Similar tickers can be very different companies."),
    "limit-order-ticket/1": ("ticket", dict(hi=1, side=("swap", "Action", "Buy or Sell. Options\nuse other wording,\nlike Buy to Open.")), "Double-check the direction of the trade."),
    "limit-order-ticket/2": ("ticket", dict(hi=2, side=("flag", "Limit price", "The most you'll pay\n(or least you'll take\nwhen selling).")), "Example ticket for teaching only."),
    "limit-order-ticket/3": ("ticket", dict(hi=3, side=("clock", "Timing", "Day cancels at the\nclose. GTC stays open\nfor longer.")), "Pick how long the order should wait."),
    "limit-order-ticket/4": ("ticket", dict(hi="button", side=("check", "Review screen", "Read the estimated\ncost before you\nsubmit.")), "Your last chance to catch a typo."),
    "ach-transfers/0": ("compare", dict(left=("Instant link", "lock", [("·", "Sign in to your bank"), ("·", "Secure verification\nscreen"), ("+", "Done in minutes")]), right=("Test deposits", "coin", [("·", "Two tiny deposits\narrive"), ("·", "Confirm the amounts"), ("-", "Takes 1–3 days")])),
                        "Two common ways to link a bank account."),
    "ach-transfers/1": ("timeline", dict(points=[("Day 0", "You start\nthe transfer"), ("Day 1", "Pending"), ("Day 2", "Still in transit"), ("Day 3", "Money arrives")], hi=3, title="A typical bank (ACH) transfer"),
                        "Bank transfers usually take 1 to 3 business days."),
    "ach-transfers/2": ("phone", dict(title="Balance", rows=[("Available to invest", "$1,000"), ("Available to withdraw", "$0"), ("Deposit status", "Pending")], button="Invest", side=("clock", "Pending money", "You may invest it\nearly, but can't\nwithdraw it yet."), hi=1),
                        "Example. Policies differ between brokers."),
    "ach-transfers/3": ("ledger", dict(headers=["Date", "Type", "Amount", "Status"], rows=[("Nov 28", "Deposit", "$1,000", "Pending"), ("Nov 14", "Deposit", "$500", "Completed"), ("Nov 2", "Withdrawal", "$200", "Completed")], widths=[90, 130, 110, 110], hi=0),
                        "The activity page shows where each transfer is."),
    "acats-explained/0": ("flow", dict(nodes=[("building", "Old broker", "you're leaving"), ("building", "New broker", "start the transfer here")], labels=["ACATS"], hi=1),
                          "The new broker requests the assets from the old one."),
    "acats-explained/1": ("compare", dict(left=("Will work", "check", [("+", "IRA → IRA"), ("+", "Same owner name"), ("+", "Taxable → taxable")]), right=("Won't work", "cross", [("-", "IRA → taxable"), ("-", "Different owner"), ("-", "Mismatched details")])),
                          "Account types and names must match on both sides."),
    "acats-explained/2": ("tiles", dict(items=[("check", "Stocks & ETFs", "usually move\nas they are"), ("warn", "Broker's own\nfunds", "may need to\nbe sold first", True), ("cross", "Some crypto", "may not\ntransfer")]),
                          "Check which holdings can come with you before starting."),
    "acats-explained/3": ("timeline", dict(points=[("Day 1", "Request\nsubmitted"), ("Day 2–3", "Details\nvalidated"), ("Day 5–7", "Assets\narrive")], hi=2, title="Typical ACATS timeline"),
                          "Your old broker may charge a fee for leaving."),
    "automatic-investing/0": ("phone", dict(title="Automatic investing", rows=[("Fund", "Index fund"), ("Amount", "$200"), ("Frequency", "Monthly"), ("Day", "1st")], button="Start plan", side=("calendar", "Set and forget", "The same amount buys\nthe same fund on\na schedule."), hi=None),
                              "Example plan for teaching only."),
    "automatic-investing/1": ("dca", dict(prices=[50, 40, 25, 40, 50, 60], amount=200),
                              "Dollar-cost averaging buys more shares when prices are low."),
    "automatic-investing/2": ("flow", dict(nodes=[("bank", "Bank account", "enough for the 1st?"), ("calendar", "Purchase day", "money is pulled"), ("warn", "Too little cash", "returned-payment fee")], hi=2),
                              "Keep enough in your linked account on purchase day."),
    "automatic-investing/3": ("phone", dict(title="Your plan", rows=[("Status", "Active"), ("Next purchase", "Jan 1"), ("Amount", "$200")], button="Pause plan", side=("gear", "Your call", "Pause, change or stop\nthe schedule whenever\nyou like."), hi="button"),
                              "Plans are flexible; nothing is locked in."),
    "paper-trading/0": ("phone", dict(title="Paper account", rows=[("Pretend balance", "$100,000"), ("Real money at risk", "$0"), ("Mode", "Practice")], button="Place practice trade", side=("shield", "No real risk", "Trades use pretend\nmoney, so mistakes\ncost nothing."), hi=1),
                        "A practice account is a safe place to learn."),
    "paper-trading/1": ("tiles", dict(items=[("doc", "Order types", "market, limit,\nstop"), ("phone", "The app", "where things\nare"), ("chart", "Charts", "reading price\nmoves")], title="Great for learning"),
                        "Practice the mechanics before using real money."),
    "paper-trading/2": ("compare", dict(left=("Paper trade", "check", [("+", "Always fills"), ("+", "At the price shown"), ("+", "Any size")]), right=("Real trade", "warn", [("-", "May not fill"), ("-", "Price can slip"), ("-", "Big orders move\nthe market")])),
                        "Practice results can look better than real ones."),
    "paper-trading/3": ("compare", dict(left=("Pretend loss", "chart", [("·", "Easy to shrug off"), ("·", "No sleepless nights")]), right=("Real loss", "person", [("-", "Feels very different"), ("-", "Tests your decisions")])),
                        "No simulator can recreate the feeling of losing real money."),
}


def render(key):
    name, kw, caption = DIAGRAMS[key]
    body = TEMPLATES[name](**kw)
    return (f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="{escape(caption, quote=True)}">'
            f'<rect width="{W}" height="{H}" class="d-bg"/>{body}</svg>')


def figure(key):
    caption = DIAGRAMS[key][2]
    return f'<figure class="fig">{render(key)}<figcaption>{escape(caption)}</figcaption></figure>'
