# Natural Earth 1:10m land -> Bay of Naples outline in 1920x1080 px (equirectangular, scaled by cos(lat))
import geopandas as gpd,json,math
from shapely.geometry import box,Point
g=gpd.read_file('geo/land.json');B=(13.75,40.45,14.95,41.05);c=g.clip(box(13.2,40.1,15.6,41.4)).union_all()
lat0=40.75;K=math.cos(math.radians(lat0));S=1920/((B[2]-B[0])*K);cx,cy=(B[0]+B[2])/2,(B[1]+B[3])/2
P=lambda lo,la:[round(960+(lo-cx)*K*S,1),round(540-(la-cy)*S,1)]
polys=[c] if c.geom_type=='Polygon' else list(c.geoms)
out=[]
for p in polys:
    q=p.simplify(.0025);out.append([P(*k) for k in q.exterior.coords])
    print(len(p.exterior.coords),'->',len(q.exterior.coords),[round(v,2) for v in p.bounds])
sites=dict(Vesuvius=P(14.426,40.821),Pompeii=P(14.487,40.749),Herculaneum=P(14.348,40.806),Naples=P(14.252,40.84),Stabiae=P(14.49,40.70),Misenum=P(14.085,40.785))
json.dump(dict(land=out,sites=sites,kmpx=S/111.2),open('geo/coast.json','w'));print(sites,'px/km',S/111.2)
