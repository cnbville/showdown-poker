# soften.py in.jpg out.jpg radius: the wall stands two metres behind her, a lens that looks at her would not show it sharp
import sys; from PIL import Image, ImageFilter
a=Image.open(sys.argv[1]).convert('RGB'); a.filter(ImageFilter.GaussianBlur(float(sys.argv[3]))).save(sys.argv[2],quality=90,subsampling=0); print(a.size)
