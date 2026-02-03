#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
얼굴 이미지 처리
- 남자: 투명 배경 기준 bbox로 얼굴만 잘라 정사각형 캔버스에 중앙 배치
- 여자: 전신 사진에서 상단 중앙(얼굴 영역)만 잘라 남자와 동일한 크기(343px)로 리사이즈
"""
from PIL import Image
import os

# 남·여 얼굴 에셋 공통 크기 (px). 앱에서는 동일 pt로 표시됨.
FACE_CANVAS_SIZE = 343
# 남자 얼굴을 여자와 비슷한 비율로: 캔버스 안에서 얼굴이 차지하는 비율 (0~1)
MALE_FACE_SCALE = 0.65

def center_face_in_image(input_path, output_path, canvas_size=FACE_CANVAS_SIZE, face_scale=MALE_FACE_SCALE):
    """남자: bbox 기준 얼굴만 잘라, 여자 얼굴 크기와 비슷하게 축소해 정사각형 캔버스에 중앙 배치"""
    img = Image.open(input_path)
    if img.mode != 'RGBA':
        img = img.convert("RGBA")
    
    bbox = img.getbbox()
    if not bbox:
        print(f"❌ {input_path}: 투명 이미지")
        return
    
    face = img.crop(bbox)
    face_w, face_h = face.size
    # 얼굴을 캔버스 안에서 여자와 비슷한 크기로 (축소 비율 적용)
    inner_size = int(canvas_size * face_scale)
    scale = inner_size / max(face_w, face_h) if max(face_w, face_h) > 0 else 1
    fw = int(face_w * scale)
    fh = int(face_h * scale)
    face_resized = face.resize((fw, fh), Image.Resampling.LANCZOS)
    new_img = Image.new('RGBA', (canvas_size, canvas_size), (255, 255, 255, 0))
    x_offset = (canvas_size - fw) // 2
    y_offset = (canvas_size - fh) // 2
    new_img.paste(face_resized, (x_offset, y_offset))
    new_img.save(output_path, "PNG")
    print(f"✅ {output_path} (크기: {new_img.size}, 얼굴 비율 {face_scale}로 여자와 동일하게)")

def crop_face_like_male(input_path, output_path, target_size=FACE_CANVAS_SIZE):
    """
    여자: 전신/반신 사진에서 얼굴 영역(상단 중앙)만 잘라 남자와 동일한 크기로 저장.
    얼굴은 보통 상단 1/3 안에 있으므로, 정사각형을 상단 중앙에서 잘라 리사이즈.
    """
    img = Image.open(input_path)
    if img.mode != 'RGBA':
        img = img.convert("RGBA")
    w, h = img.size
    # 정사각형 크롭: 짧은 쪽 기준, 상단 중앙 (얼굴이 위쪽에 있음)
    crop_side = min(w, h)
    left = (w - crop_side) // 2
    top = 0  # 상단부터 크롭 → 얼굴 포함
    box = (left, top, left + crop_side, top + crop_side)
    face = img.crop(box)
    # 남자 얼굴과 동일한 크기로 리사이즈
    out = face.resize((target_size, target_size), Image.Resampling.LANCZOS)
    out.save(output_path, "PNG")
    print(f"✅ {output_path} (크기: {out.size}, 얼굴 영역 크롭 → {target_size}px, 남자와 동일)")

assets_dir = "assets"
# 남자: 기존 처리
for name in ["man_best.png", "man_good.png", "man_bad.png", "man_worst.png"]:
    path = os.path.join(assets_dir, name)
    if os.path.exists(path):
        center_face_in_image(path, path)
# 여자: 얼굴만 크롭 후 남자와 동일 크기(343px)
for name in ["woman_best.png", "woman_good.png", "woman_bad.png", "woman_worst.png"]:
    path = os.path.join(assets_dir, name)
    if os.path.exists(path):
        crop_face_like_male(path, path)

print("\n✨ 얼굴 처리 완료.")
print(f"   (남·여 얼굴 에셋 크기: {FACE_CANVAS_SIZE}px 동일)")
