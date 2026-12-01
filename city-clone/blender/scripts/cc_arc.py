"""Round 57: the ARCADE map's hand-made sites (plan/v10 concept D, WORLD=arcade). Exec'd at the end of cc_fill5.py; arc_sites() runs from fill_after instead of the
cc map's parks / gap_fill. Plain map coordinates (no squeeze). The school campus is the cc one, moved with shift()."""
RA = random.Random(57)
def arc_sites():
    S_ = LP["sites"]; g = TB(T43)
    # ---- Coconut Creek High: the round-51 courtyard campus, moved into its superblock; its drop-off loop is joined to Canal Pkwy
    dx, dy = S_["school"]
    with shift(dx, dy): hs_campus()
    for y in (66 + dy, 200 + dy):
        px_ = min(p[0] for p in [q for r in net if r.name == "Canal Pkwy" for q in r.d] if abs(p[1] - y) < 3)
        RB.box(ASPH, 437 + dx, px_ - 8.5, y - 4, y + 4, 0, .175); DRV_RECTS.append((430 + dx, y - 5, px_, y + 5))
    place(pylon("cchs_sign_arc", "cchs", 5.0, 8.0), 262 + dx - 4, 60 + dy + 6, "w")
    # ---- Cougar Stadium: a running track you can drive round (flat), turf, goal posts, light towers, a kicker ramp on the back straight
    sx, sy = S_["stadium"]; b = TB(T43, sx, sy)
    bring(b, flat("#b5533c"), 0, 0, 46, 27, 7.0, .05, 56); bdisc(b, TURF_A, 0, 0, 38.5, 19.5, .045, 40)
    for k in range(-3, 4): b.box(TURF_B if k % 2 else TURF_A, k * 9 - 4.5, k * 9 + 4.5, -15, 15, .045, .055)
    for k in range(-3, 5): b.box(CHALK, k * 9 - 4.6, k * 9 - 4.4, -15, 15, .055, .06)
    for sgn_ in (-1, 1):
        b.box(YEL3, sgn_ * 31 - .1, sgn_ * 31 + .1, -.1, .1, 0, 3.0); b.box(YEL3, sgn_ * 31 - .1, sgn_ * 31 + .1, -2.8, 2.8, 3.0, 3.15)
        for t_ in (-2.8, 2.8): b.box(YEL3, sgn_ * 31 - .1, sgn_ * 31 + .1, t_ - .1, t_ + .1, 3.0, 6.0)
        ccir(sx + sgn_ * 31, sy, .25)
    f = frame(sx, sy, 0)
    for (u, v) in ((-50, 30), (50, 30), (-50, -30), (50, -30)): light_tower(b, u, v, 20.0, math.degrees(math.atan2(-v, -u)) - 90); wcir(f, u, v, .4)
    FOOT.append((sx - 52, sy - 32, sx + 52, sy + 32)); ARC_RAMPS.append([sx - 20, sy + 23.5, 0.0, 6.0, 4.6])
    place(pylon("stadium_sign", "cchs", 4.0, 6.0), sx - 48, sy - 30, "s")
    # ---- Butterfly World: the glass dome, a garden lawn with flower beds, palms, the sign on Promenade side
    bx_, by_ = S_["butterfly"]; o = DK.dome("butterfly_dome"); place(o, bx_ - 30, by_, "s", 2.6, 2.6, 2.4); ccir(bx_ - 30, by_, 19)
    o = bldg("butterfly_shop", 34, 16, 6.0, wall="#f2ead6", key="butterfly", accent="#2f6a4a", roof="hip", roof_hex="#7a5a44", sign_h=1.8); place(o, bx_ + 40, by_ + 12, "s"); cbox(bx_ + 40, by_ + 12, 34, 16)
    FOOT.append((bx_ - 86, by_ - 30, bx_ + 86, by_ + 30)); g.box(PAVE, bx_ - 8, bx_ + 60, by_ - 24, by_ - 4, 0, .06)
    for k in range(7):
        fx_, fy_ = bx_ + 2 + k * 9, by_ - 14 + (4 if k % 2 else -4); bdisc(g, flat(RA.choice(["#e86aa0", "#f2c030", "#b86ae8", "#f28a3a"])), fx_, fy_, 2.2, 2.2, .09, 12); bdisc(g, flat("#3f8a3a"), fx_, fy_, 2.8, 2.8, .075, 12)
    for k in range(9): prop(RA.choice(["palm_tall", "palm_medium", "oak"]), bx_ - 80 + k * 19 + RA.uniform(-3, 3), by_ + (24 if k % 2 else -24))
    place(pylon("butterfly_sign", "butterfly", 5.0, 6.5), bx_ + 78, by_ - 24, "e")
    # ---- Wynmoor: the guard gate on its boulevard (booth, arms = breakables, monument walls), condo blocks north and south of the lake loop, palms round the lake
    gx_, gy_ = S_["gate"]; wx, wy = S_["wynmoor"]
    gatehouse(g, gx_, gy_ + 9.5); cbox(gx_, gy_ + 9.5, 3.4, 4.4)
    for side in (-1, 1):
        g.box(flat("#3a3c40"), gx_ - .3, gx_ + .3, gy_ + side * 5.6 - .3, gy_ + side * 5.6 + .3, 0, 1.1); BRK.append(["arm", gx_, round(gy_ + side * 2.9, 2), -90.0 * side])
        monument(g, gx_ + 2, gy_ + side * 16, 10.0, side); cbox(gx_ + 2, gy_ + side * 16, 12, 1.6)
    n = 0
    for (cx_, cy_, face) in ((wx - 34, wy + 86, "s"), (wx + 30, wy + 88, "s"), (wx - 34, wy - 84, "n"), (wx + 30, wy - 86, "n"), (wx - 40, wy + 124, "s"), (wx + 24, wy + 128, "s"), (wx - 2, wy + 166, "s")):
        if any(near_road(cx_ + o_, cy_, 13) for o_ in (-23, -11, 0, 11, 23)) or in_water(cx_, cy_, 8): continue
        o = linked(f"wyn_condo_{n % 3}", lambda nm, k=n: DK.condo(nm, 46, 14, 4 + k % 2, 120 + k % 3)); place(o, cx_, cy_, face); cbox(cx_, cy_, 46, 14)
        FOOT.append((cx_ - 23, cy_ - 7, cx_ + 23, cy_ + 7)); MAP.append([cx_ - 23, cy_ - 7, cx_ + 23, cy_ + 7, "#d8cdb6"]); hadd(cx_, cy_); n += 1
        for s_ in (-1, 1): prop("palm_tall", cx_ + s_ * 27, cy_)
    for k in range(14):
        a = 2 * math.pi * k / 14; px_, py_ = wx + 54 * math.cos(a), wy + 38 * math.sin(a)
        if not near_road(px_, py_, 5.5) and not in_water(px_, py_, 1): prop("palm_medium" if k % 2 else "palm_tall", px_, py_)
    place(pylon("wyn_sign_arc", "wynmoor", 3.2, 6.0), gx_ - 8, gy_ + 20, "w")
    # ---- City Hall Circle: the butterfly sculpture + palms on the island
    rb = LP["roundabouts"][0]; place(LMC.butterfly("circle_butterfly"), rb["x"], rb["y"], "s", 1.6, 1.6, 1.6); ccir(rb["x"], rb["y"], 2.2)
    for k in range(8): a = 2 * math.pi * k / 8; prop("palm_tall", rb["x"] + 14 * math.cos(a), rb["y"] + 14 * math.sin(a), 1.0)
    ramps(); print("arc sites: condos", n)
