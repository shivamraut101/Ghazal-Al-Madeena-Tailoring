import os
from PIL import Image, ImageDraw

def make_circle_transparent(input_path, output_path, resize_dim=None):
    img = Image.open(input_path).convert("RGBA")
    width, height = img.size
    
    # 1. Turn white/near-white pixels transparent (R > 235, G > 235, B > 235)
    datas = img.getdata()
    new_data = []
    for item in datas:
        # Check if the pixel is near white
        if item[0] > 230 and item[1] > 230 and item[2] > 230:
            new_data.append((255, 255, 255, 0)) # transparent
        else:
            new_data.append(item)
    img.putdata(new_data)
    
    # 2. Find bounding box of remaining non-transparent content
    bbox = img.getbbox()
    if bbox:
        # Crop tightly to the yellow circle
        img = img.crop(bbox)
    
    # 3. Apply smooth circular mask to ensure zero stray white pixels on corners
    w, h = img.size
    size = min(w, h)
    
    # Crop to square centered
    left = (w - size) // 2
    top = (h - size) // 2
    img = img.crop((left, top, left + size, top + size))
    
    # Create high-res circular mask for smooth anti-aliased edge
    mask = Image.new('L', (size * 4, size * 4), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, size * 4, size * 4), fill=255)
    mask = mask.resize((size, size), Image.Resampling.LANCZOS)
    
    # Put alpha mask
    final_img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    final_img.paste(img, (0, 0), mask=img)
    
    # Combine alpha from mask
    alpha = img.split()[3]
    combined_alpha = Image.eval(alpha, lambda p: p)
    
    # Apply combined mask
    final_img.putalpha(mask)
    
    if resize_dim:
        final_img = final_img.resize((resize_dim, resize_dim), Image.Resampling.LANCZOS)
        
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    final_img.save(output_path, "PNG")
    print(f"Saved transparent logo: {output_path} ({final_img.size})")

src_img = r"C:\Users\shiva\Downloads\ChatGPT Image Aug 11, 2026, 09_55_39 PM.png"

# Save transparent images at all necessary paths and dimensions
make_circle_transparent(src_img, r"d:\Primexmeta\Ghazal\public\images\logo.png", 512)
make_circle_transparent(src_img, r"d:\Primexmeta\Ghazal\public\icon.png", 512)
make_circle_transparent(src_img, r"d:\Primexmeta\Ghazal\public\apple-touch-icon.png", 180)
make_circle_transparent(src_img, r"d:\Primexmeta\Ghazal\public\android-chrome-192x192.png", 192)
make_circle_transparent(src_img, r"d:\Primexmeta\Ghazal\public\android-chrome-512x512.png", 512)
make_circle_transparent(src_img, r"d:\Primexmeta\Ghazal\public\favicon-32x32.png", 32)
make_circle_transparent(src_img, r"d:\Primexmeta\Ghazal\public\favicon-16x16.png", 16)
make_circle_transparent(src_img, r"d:\Primexmeta\Ghazal\app\icon.png", 512)
make_circle_transparent(src_img, r"d:\Primexmeta\Ghazal\app\apple-icon.png", 180)

# Save ICO file
ico_img = Image.open(r"d:\Primexmeta\Ghazal\public\favicon-32x32.png")
ico_img.save(r"d:\Primexmeta\Ghazal\public\favicon.ico", format="ICO", sizes=[(32, 32)])
ico_img.save(r"d:\Primexmeta\Ghazal\app\favicon.ico", format="ICO", sizes=[(32, 32)])
print("Saved transparent ICO favicons!")
