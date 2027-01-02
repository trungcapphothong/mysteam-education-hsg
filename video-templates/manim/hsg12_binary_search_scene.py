#!/usr/bin/env python3
"""
Manim Community 0.22+ (3Blue1Brown x MySTEAM Education Style)
Trực quan hóa Thuật toán HSG Tin học 12 TP.HCM:
  CHẶT NHỊ PHÂN TRÊN KẾT QUẢ — BÀI TOÁN CẮT GỖ ĐỘ CAO H (O(N log maxA))

Chạy render Full HD 1080p:
  manim -qh hsg12_binary_search_scene.py BinarySearchWoodHSG12
"""

from manim import *

BG_CHALK = "#0D2B2C"
C_TEAL = "#14B8A6"
C_GOLD = "#F5C542"
C_EMERALD = "#16A34A"
C_RED = "#EF4444"
C_WOOD = "#38BDF8"
C_WHITE = "#F8FAFC"
C_MUTED = "#94A3B8"
FONT_VI = "Noto Sans"
FONT_CODE = "Noto Sans Mono"


class BinarySearchWoodHSG12(Scene):
    def construct(self):
        self.camera.background_color = BG_CHALK

        # Subtle watermark
        wm = Text(
            "mysteam.education · XMasterAI TMĐ",
            font=FONT_VI,
            font_size=18,
            color=C_MUTED,
        ).to_corner(UR, buff=0.35)
        self.add(wm)

        # 1. Title & Problem Intro (0s - 5s)
        kicker = Text(
            "BỒI DƯỠNG HSG TIN HỌC 12 TP.HCM · ĐỀ 04 · BÀI 2",
            font=FONT_VI,
            font_size=20,
            color=C_TEAL,
            weight=BOLD,
        )
        title = Text(
            "CHẶT NHỊ PHÂN TRÊN KẾT QUẢ",
            font=FONT_VI,
            font_size=46,
            color=C_WHITE,
            weight=BOLD,
        )
        sub = Text(
            "Bài toán Cắt Gỗ: A = [20, 15, 10, 17], cần K = 7 mét · Tìm H lớn nhất",
            font=FONT_VI,
            font_size=24,
            color=C_GOLD,
        )
        intro = VGroup(kicker, title, sub).arrange(DOWN, buff=0.28)
        self.play(FadeIn(kicker, shift=DOWN * 0.2), Write(title), FadeIn(sub, shift=UP * 0.2), run_time=1.8)
        self.wait(1.6)

        # Move compact header to top-left
        header = VGroup(
            Text("CHẶT NHỊ PHÂN TRÊN KẾT QUẢ — CẮT GỖ", font=FONT_VI, font_size=26, color=C_GOLD, weight=BOLD),
            Text("A = [20, 15, 10, 17]   |   Mục tiêu: tổng gỗ thu được >= K = 7   |   O(N log maxA)", font=FONT_VI, font_size=18, color=C_WHITE),
        ).arrange(DOWN, aligned_edge=LEFT, buff=0.1).to_corner(UL, buff=0.38)
        self.play(ReplacementTransform(intro, header), run_time=0.9)

        # 2. Draw 4 wood bars on the left half (clean margin from right panel)
        heights = [20, 15, 10, 17]
        K = 7
        scale_y = 0.21  # 20 -> 4.2 units tall
        base_y = -2.60
        xs = [-5.55, -4.30, -3.05, -1.80]

        ground = Line([-6.25, base_y, 0], [-1.05, base_y, 0], color=C_MUTED, stroke_width=3)
        bars = VGroup()
        bar_labels = VGroup()
        for idx, (h, x) in enumerate(zip(heights, xs), 1):
            bh = h * scale_y
            rect = Rectangle(
                width=0.84,
                height=bh,
                fill_color=C_WOOD,
                fill_opacity=0.84,
                stroke_color=C_WHITE,
                stroke_width=2,
            )
            rect.move_to([x, base_y + bh / 2, 0])
            lbl = Text(str(h), font=FONT_CODE, font_size=21, color=C_WHITE, weight=BOLD).next_to(rect, UP, buff=0.12)
            idx_lbl = Text(f"a[{idx}]", font=FONT_CODE, font_size=16, color=C_MUTED).next_to(rect, DOWN, buff=0.15)
            bars.add(rect)
            bar_labels.add(VGroup(lbl, idx_lbl))

        self.play(Create(ground), LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.15), FadeIn(bar_labels), run_time=1.4)

        # 3. Right info panel (x in [0.55, 6.75], generous gap from saw_lbl)
        panel_cx = 3.65
        panel_box = RoundedRectangle(
            corner_radius=0.18,
            width=6.2,
            height=5.0,
            fill_color="#0F1E24",
            fill_opacity=0.94,
            stroke_color=C_TEAL,
            stroke_width=2,
        ).move_to([panel_cx, -0.25, 0])
        panel_hdr = Text("TRẠNG THÁI CHẶT NHỊ PHÂN", font=FONT_VI, font_size=21, color=C_GOLD, weight=BOLD).move_to([panel_cx, 1.85, 0])
        self.play(FadeIn(panel_box), FadeIn(panel_hdr), run_time=0.6)

        # Saw blade line
        saw_line = DashedLine([-6.20, base_y, 0], [-1.05, base_y, 0], color=C_GOLD, stroke_width=4, dash_length=0.18)
        saw_lbl = Text("H = 0", font=FONT_CODE, font_size=19, color=C_GOLD, weight=BOLD).next_to(saw_line, RIGHT, buff=0.12)
        self.play(Create(saw_line), FadeIn(saw_lbl), run_time=0.5)

        # Exact binary search trace steps for [20, 15, 10, 17], K=7
        trace = [
            (0, 20, 10, 0),
            (11, 20, 15, 10),
            (16, 20, 18, 15),
            (16, 17, 16, 15),
        ]

        cur_info = VGroup()
        cur_cuts = VGroup()

        for step_idx, (lo, hi, mid, ans_before) in enumerate(trace, 1):
            wood = sum(max(0, h - mid) for h in heights)
            ok = wood >= K
            ans_after = mid if ok else ans_before
            next_range = f"[{mid + 1}, {hi}]" if ok else f"[{lo}, {mid - 1}]"
            status_color = C_EMERALD if ok else C_RED
            status_text = f"ĐỦ GỖ ({wood} >= {K}) -> Lưu ans={mid}, nâng H" if ok else f"THIẾU GỖ ({wood} < {K}) -> Hạ H xuống"

            y_saw = base_y + mid * scale_y
            new_saw = DashedLine([-6.20, y_saw, 0], [-1.05, y_saw, 0], color=status_color, stroke_width=4.5, dash_length=0.18)
            new_saw_lbl = Text(f"mid={mid}", font=FONT_CODE, font_size=19, color=status_color, weight=BOLD).next_to(new_saw, RIGHT, buff=0.10)

            # Build cut-off gold/red pieces above saw blade
            new_cuts = VGroup()
            pieces = []
            for h, x in zip(heights, xs):
                cut = max(0, h - mid)
                pieces.append(str(cut))
                if cut > 0:
                    ch = cut * scale_y
                    cr = Rectangle(
                        width=0.84,
                        height=ch,
                        fill_color=C_GOLD if ok else C_RED,
                        fill_opacity=0.88,
                        stroke_color=C_WHITE,
                        stroke_width=1.5,
                    )
                    cr.move_to([x, y_saw + ch / 2, 0])
                    fs = 14 if cut <= 2 else 17
                    cl = Text(f"+{cut}", font=FONT_CODE, font_size=fs, color="#0F172A" if ok else C_WHITE, weight=BOLD).move_to(cr.get_center())
                    new_cuts.add(VGroup(cr, cl))

            new_info = VGroup(
                Text(f"Bước {step_idx}: Khoảng [{lo}, {hi}]", font=FONT_VI, font_size=21, color=C_WHITE, weight=BOLD),
                Text(f"mid = ({lo} + {hi}) // 2 = {mid}", font=FONT_CODE, font_size=20, color=C_GOLD),
                Text(f"wood = {' + '.join(pieces)} = {wood}", font=FONT_CODE, font_size=19, color=C_WHITE),
                Text(status_text, font=FONT_VI, font_size=18, color=status_color, weight=BOLD),
                Text(f"Khoảng tiếp: {next_range}  |  ans = {ans_after}", font=FONT_CODE, font_size=18, color=C_TEAL),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.28)
            if new_info.width > 5.75:
                new_info.scale_to_fit_width(5.75)
            new_info.move_to([panel_cx, -0.35, 0])

            anims = [
                Transform(saw_line, new_saw),
                Transform(saw_lbl, new_saw_lbl),
                FadeOut(cur_cuts),
                FadeOut(cur_info),
                FadeIn(new_cuts),
                FadeIn(new_info),
            ]
            self.play(*anims, run_time=0.95)
            cur_cuts = new_cuts
            cur_info = new_info
            self.wait(2.9)

        # 4. Final Answer Highlight (H = 15)
        y_opt = base_y + 15 * scale_y
        opt_saw = Line([-6.20, y_opt, 0], [-1.05, y_opt, 0], color=C_EMERALD, stroke_width=5)
        opt_lbl = Text("H=15", font=FONT_CODE, font_size=20, color=C_EMERALD, weight=BOLD).next_to(opt_saw, RIGHT, buff=0.10)

        opt_cuts = VGroup()
        for h, x in zip(heights, xs):
            cut = max(0, h - 15)
            if cut > 0:
                ch = cut * scale_y
                cr = Rectangle(width=0.84, height=ch, fill_color=C_EMERALD, fill_opacity=0.92, stroke_color=C_WHITE, stroke_width=2)
                cr.move_to([x, y_opt + ch / 2, 0])
                fs = 14 if cut <= 2 else 17
                cl = Text(f"+{cut}", font=FONT_CODE, font_size=fs, color=C_WHITE, weight=BOLD).move_to(cr.get_center())
                opt_cuts.add(VGroup(cr, cl))

        final_box = VGroup(
            Text("KẾT QUẢ TỐI ƯU: H = 15", font=FONT_VI, font_size=28, color=C_EMERALD, weight=BOLD),
            Text("Thu đúng 5 + 0 + 0 + 2 = 7 >= K!", font=FONT_VI, font_size=20, color=C_GOLD),
            Text("Chỉ cần ~30 bước cho N = 10^5!", font=FONT_VI, font_size=19, color=C_WHITE),
            Text("while lo <= hi: mid = (lo+hi)//2", font=FONT_CODE, font_size=17, color=C_TEAL),
        ).arrange(DOWN, aligned_edge=LEFT, buff=0.30)
        if final_box.width > 5.75:
            final_box.scale_to_fit_width(5.75)
        final_box.move_to([panel_cx, -0.35, 0])

        self.play(
            Transform(saw_line, opt_saw),
            Transform(saw_lbl, opt_lbl),
            FadeOut(cur_cuts),
            FadeOut(cur_info),
            FadeIn(opt_cuts),
            FadeIn(final_box),
            run_time=1.0,
        )
        self.play(Circumscribe(final_box[0], color=C_GOLD, run_time=1.2))
        self.wait(3.2)
