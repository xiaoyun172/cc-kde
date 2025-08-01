from PIL import Image, ImageDraw, ImageFont
import os

# 创建128x128的图像
size = 128
img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# 定义颜色
bg_color = (0, 153, 204)  # 蓝色背景
accent_color = (255, 215, 0)  # 金色强调
white = (255, 255, 255)
shadow = (0, 0, 0, 80)

# 绘制主背景圆形
center = size // 2
radius = 58
draw.ellipse([center-radius, center-radius, center+radius, center+radius], 
             fill=bg_color, outline=white, width=2)

# 绘制阴影
draw.ellipse([center-radius+2, center-radius+2, center+radius+2, center+radius+2], 
             fill=shadow)

# 绘制中央处理器核心
core_size = 40
core_x = center - core_size//2
core_y = center - core_size//2
draw.rounded_rectangle([core_x, core_y, core_x+core_size, core_y+core_size], 
                      radius=8, fill=accent_color, outline=white, width=2)

# 绘制电路连接线
line_width = 2

# 水平连接线
for y_offset in [-10, 0, 10]:
    y = center + y_offset
    # 左侧
    draw.line([center-50, y, core_x, y], fill=white, width=line_width)
    # 右侧
    draw.line([core_x+core_size, y, center+50, y], fill=white, width=line_width)

# 垂直连接线
for x_offset in [-10, 0, 10]:
    x = center + x_offset
    # 上侧
    draw.line([x, center-50, x, core_y], fill=white, width=line_width)
    # 下侧
    draw.line([x, core_y+core_size, x, center+50], fill=white, width=line_width)

# 绘制连接点
point_radius = 3
for y_offset in [-10, 0, 10]:
    y = center + y_offset
    # 左侧点
    draw.ellipse([center-50-point_radius, y-point_radius, 
                 center-50+point_radius, y+point_radius], fill=white)
    # 右侧点
    draw.ellipse([center+50-point_radius, y-point_radius, 
                 center+50+point_radius, y+point_radius], fill=white)

for x_offset in [-10, 0, 10]:
    x = center + x_offset
    # 上侧点
    draw.ellipse([x-point_radius, center-50-point_radius, 
                 x+point_radius, center-50+point_radius], fill=white)
    # 下侧点
    draw.ellipse([x-point_radius, center+50-point_radius, 
                 x+point_radius, center+50+point_radius], fill=white)

# 尝试添加文字 (如果没有字体，会使用默认字体)
try:
    # 尝试使用系统字体
    font_large = ImageFont.truetype("arial.ttf", 16)
    font_small = ImageFont.truetype("arial.ttf", 10)
except:
    # 如果没有找到字体，使用默认字体
    font_large = ImageFont.load_default()
    font_small = ImageFont.load_default()

# 绘制 "AI" 文字
ai_text = "AI"
bbox = draw.textbbox((0, 0), ai_text, font=font_large)
text_width = bbox[2] - bbox[0]
text_height = bbox[3] - bbox[1]
text_x = center - text_width // 2
text_y = center - text_height // 2 + 5
draw.text((text_x, text_y), ai_text, fill=white, font=font_large)

# 绘制 "No.1" 文字
no1_text = "No.1"
bbox = draw.textbbox((0, 0), no1_text, font=font_small)
text_width = bbox[2] - bbox[0]
text_x = center - text_width // 2
text_y = center - 25
draw.text((text_x, text_y), no1_text, fill=white, font=font_small)

# 绘制外围装饰环
draw.ellipse([center-55, center-55, center+55, center+55], 
             fill=None, outline=accent_color, width=1)

# 绘制发光点
glow_points = [(20, center), (108, center), (center, 20), (center, 108)]
for x, y in glow_points:
    draw.ellipse([x-2, y-2, x+2, y+2], fill=accent_color)

# 保存图像
img.save('icon.png')
print("Icon created successfully: icon.png")

# 创建不同尺寸的图标
sizes = [16, 32, 64, 128]
for s in sizes:
    resized = img.resize((s, s), Image.Resampling.LANCZOS)
    resized.save(f'icon-{s}.png')
    print(f"Created icon-{s}.png")
