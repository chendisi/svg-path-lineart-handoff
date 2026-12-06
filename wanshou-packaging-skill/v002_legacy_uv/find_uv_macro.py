from pathlib import Path
from PIL import Image
import numpy as np,json
OUT=Path(__file__).resolve().parents[1]
im=Image.open(OUT/'textures'/'B01_lid_top_uv.png').convert('L');a=np.asarray(im);ys,xs=np.where(a>200)
mx,my=xs.mean(),ys.mean();idx=np.argmin((xs-mx)**2+(ys-my)**2)
data={'face':'B01_lid_top','pixel_xy':[int(xs[idx]),int(ys[idx])],'pixel_size':list(im.size),'selected_pixel_is_UV':True}
(OUT/'uv_macro_target.json').write_text(json.dumps(data,indent=2),encoding='utf-8')
print(json.dumps(data))

