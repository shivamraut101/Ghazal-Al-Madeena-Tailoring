import os
from PIL import Image

img_dir = r"d:\Primexmeta\Ghazal\public\images"

print("Optimizing all images in public/images...")
for file in os.listdir(img_dir):
    if file.endswith(".png"):
        path = os.path.join(img_dir, file)
        orig_size = os.path.getsize(path)
        img = Image.open(path)
        
        # 1. Save ultra-fast WebP version
        webp_path = os.path.join(img_dir, file.replace(".png", ".webp"))
        
        # Resize oversized images (max dimension 1200px)
        w, h = img.size
        if max(w, h) > 1200:
            ratio = 1200.0 / max(w, h)
            new_size = (int(w * ratio), int(h * ratio))
            resized_img = img.resize(new_size, Image.Resampling.LANCZOS)
        else:
            resized_img = img
            
        resized_img.save(webp_path, "WEBP", quality=82, method=6)
        webp_size = os.path.getsize(webp_path)
        
        # 2. Re-save compressed PNG version
        resized_img.save(path, "PNG", optimize=True)
        new_png_size = os.path.getsize(path)
        
        print(f"DONE {file}: Orig {orig_size//1024}KB -> WebP {webp_size//1024}KB ({(1 - webp_size/orig_size)*100:.0f}% smaller)")
