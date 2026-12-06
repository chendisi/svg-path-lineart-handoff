from pathlib import Path
import bpy,json
from mathutils import Vector
OUT=Path(__file__).resolve().parents[1];p=json.loads((OUT/'uv_macro_target.json').read_text(encoding='utf-8'));q=json.loads((OUT/'parameters.json').read_text(encoding='utf-8'))
x,y=p['pixel_xy'];pw,ph=p['pixel_size'];w,d,h=q['B01']['closed_mm'];lh=q['B01']['lid_depth_mm']
lid=bpy.data.objects['GEO-B01_lid'];bpy.context.view_layer.update()
target=lid.matrix_world@Vector(((x/pw-.5)*w*.001,(.5-y/ph)*d*.001,lh*.001))
cam=bpy.data.objects['CAM-08-UV_paper'];cam.location=target+Vector((.061,-.195,.036));cam.data.lens=100;cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
hit,loc,norm,idx,obj,matrix=bpy.context.scene.ray_cast(bpy.context.evaluated_depsgraph_get(),cam.location,(target-cam.location).normalized())
assert hit and obj.name=='GEO-B01_lid',(obj.name if hit else 'no hit')
bpy.context.scene['UV_partition']='少量原图黑色几何区域，独立UV遮罩；其余黑图保持哑光。UV近景瞄准真实UV遮罩内像素。'
p['camera_ray_hit']=obj.name;p['world_target_m']=list(target)
(OUT/'uv_macro_target.json').write_text(json.dumps(p,indent=2),encoding='utf-8')
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'wanshou_set_preview.blend'))
print('UV_MACRO_CAMERA_TARGET_VERIFIED',obj.name,flush=True)

