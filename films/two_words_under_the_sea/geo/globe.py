# Natural Earth land -> simplified lon/lat rings for the orthographic globe
import geopandas as gpd,json,sys
g=gpd.read_file(sys.argv[1]).geometry.union_all().simplify(.9);R=[]
for p in g.geoms:
    if p.area<14:continue
    c=[(round(x,1),round(y,1)) for x,y in p.exterior.segmentize(6).coords];R.append(c)
json.dump(R,open('geo/globe.json','w'));print(len(R),'rings',sum(map(len,R)),'points')
