#!/usr/bin/env python3
"""
앱 배포에 필요한 모든 자산 생성
- 스플래시 스크린
- Adaptive Icon
- Favicon
"""

from PIL import Image, ImageDraw
import os

ASSETS_DIR = 'assets'

def create_splash_screen():
    """스플래시 스크린 생성 (1242x2436)"""
    width, height = 1242, 2436
    img = Image.new('RGB', (width, height), '#1e90ff')
    
    # 중앙에 물방울 아이콘
    draw = ImageDraw.Draw(img)
    center_x, center_y = width // 2, height // 2
    
    # 물방울 그리기
    drop_size = 200
    drop_x = center_x - drop_size // 2
    drop_y = center_y - drop_size // 2
    
    # 물방울 본체
    draw.ellipse([drop_x, drop_y, drop_x + drop_size, drop_y + drop_size * 1.2], 
                 fill='#87ceeb', outline='#1e90ff', width=5)
    
    # 물방울 꼭지
    tip_size = drop_size // 4
    tip_x = center_x - tip_size // 2
    tip_y = drop_y - tip_size // 2
    draw.ellipse([tip_x, tip_y, tip_x + tip_size, tip_y + tip_size],
                 fill='#87ceeb', outline='#1e90ff', width=5)
    
    # 하이라이트
    highlight_size = drop_size // 4
    highlight_x = center_x - drop_size * 0.2
    highlight_y = center_y - drop_size * 0.15
    draw.ellipse([highlight_x - highlight_size // 2, highlight_y - highlight_size // 2,
                  highlight_x + highlight_size // 2, highlight_y + highlight_size // 2],
                 fill='white')
    
    return img

def create_adaptive_icon():
    """Android Adaptive Icon 생성 (1024x1024)"""
    size = 1024
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # 배경 원형
    draw.ellipse([0, 0, size, size], fill='#1e90ff')
    
    # 물방울 (중앙)
    drop_size = int(size * 0.6)
    drop_x = (size - drop_size) // 2
    drop_y = (size - drop_size) // 2
    
    # 물방울 본체
    draw.ellipse([drop_x, drop_y, drop_x + drop_size, drop_y + drop_size * 1.2],
                 fill='#87ceeb', outline='white', width=10)
    
    # 물방울 꼭지
    tip_size = drop_size // 4
    tip_x = size // 2 - tip_size // 2
    tip_y = drop_y - tip_size // 2
    draw.ellipse([tip_x, tip_y, tip_x + tip_size, tip_y + tip_size],
                 fill='#87ceeb', outline='white', width=10)
    
    # 하이라이트
    highlight_size = drop_size // 4
    highlight_x = size // 2 - drop_size * 0.2
    highlight_y = size // 2 - drop_size * 0.15
    draw.ellipse([highlight_x - highlight_size // 2, highlight_y - highlight_size // 2,
                  highlight_x + highlight_size // 2, highlight_y + highlight_size // 2],
                 fill='white')
    
    return img

def create_favicon():
    """Favicon 생성 (32x32)"""
    size = 32
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # 배경 원형
    draw.ellipse([0, 0, size, size], fill='#1e90ff')
    
    # 작은 물방울
    drop_size = int(size * 0.6)
    drop_x = (size - drop_size) // 2
    drop_y = (size - drop_size) // 2
    
    draw.ellipse([drop_x, drop_y, drop_x + drop_size, drop_y + drop_size * 1.2],
                 fill='#87ceeb')
    
    return img

def main():
    """메인 함수"""
    if not os.path.exists(ASSETS_DIR):
        os.makedirs(ASSETS_DIR)
        print(f"'{ASSETS_DIR}' 디렉토리 생성")
    
    print("앱 배포 자산 생성 중...")
    
    # 스플래시 스크린
    splash = create_splash_screen()
    splash.save(f'{ASSETS_DIR}/splash.png', 'PNG')
    print(f'✓ {ASSETS_DIR}/splash.png 생성 완료')
    
    # Adaptive Icon
    adaptive = create_adaptive_icon()
    adaptive.save(f'{ASSETS_DIR}/adaptive-icon.png', 'PNG')
    print(f'✓ {ASSETS_DIR}/adaptive-icon.png 생성 완료')
    
    # Favicon
    favicon = create_favicon()
    favicon.save(f'{ASSETS_DIR}/favicon.png', 'PNG')
    print(f'✓ {ASSETS_DIR}/favicon.png 생성 완료')
    
    print('\n모든 자산이 생성되었습니다!')

if __name__ == '__main__':
    main()
