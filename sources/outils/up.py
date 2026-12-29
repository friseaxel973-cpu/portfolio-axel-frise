import sys, time, numpy as np, onnx, onnxruntime as ort
from onnx import helper as h, TensorProto as T, numpy_helper as nh
sys.path.insert(0,'/tmp/upwork'); from load import load_pth
W=load_pth('/tmp/up/x2.pth')['params_ema']
nodes=[]; inits=[]; cnt=[0]
def nm(p='t'): cnt[0]+=1; return f'{p}{cnt[0]}'
def conv(x,name):
    w=name+'.weight'; b=name+'.bias'
    if w not in [i.name for i in inits[-4:]]:
        inits.append(nh.from_array(W[w],w)); inits.append(nh.from_array(W[b],b))
    o=nm(); nodes.append(h.make_node('Conv',[x,w,b],[o],pads=[1,1,1,1],kernel_shape=[3,3])); return o
def lr(x): o=nm(); nodes.append(h.make_node('LeakyRelu',[x],[o],alpha=0.2)); return o
def cat(xs): o=nm(); nodes.append(h.make_node('Concat',xs,[o],axis=1)); return o
c02=nh.from_array(np.array(0.2,np.float32),'c02'); inits.append(c02)
def res(x,y): # x*0.2+y
    m=nm(); nodes.append(h.make_node('Mul',[x,'c02'],[m])); o=nm(); nodes.append(h.make_node('Add',[m,y],[o])); return o
def add(a,b): o=nm(); nodes.append(h.make_node('Add',[a,b],[o])); return o
sc=nh.from_array(np.array([1,1,2,2],np.float32),'sc'); inits.append(sc)
def up(x): o=nm(); nodes.append(h.make_node('Resize',[x,'','sc'],[o],mode='nearest',coordinate_transformation_mode='asymmetric',nearest_mode='floor')); return o
def rdb(x,p):
    x1=lr(conv(x,p+'.conv1')); x2=lr(conv(cat([x,x1]),p+'.conv2')); x3=lr(conv(cat([x,x1,x2]),p+'.conv3'))
    x4=lr(conv(cat([x,x1,x2,x3]),p+'.conv4')); x5=conv(cat([x,x1,x2,x3,x4]),p+'.conv5'); return res(x5,x)
f=conv('inp','conv_first'); b=f
for i in range(23):
    o=rdb(rdb(rdb(b,f'body.{i}.rdb1'),f'body.{i}.rdb2'),f'body.{i}.rdb3'); b=res(o,b)
f=add(f,conv(b,'conv_body'))
f=lr(conv(up(f),'conv_up1')); f=lr(conv(up(f),'conv_up2'))
out=conv(lr(conv(f,'conv_hr')),'conv_last')
nodes[-1].output[0]='out'
g=h.make_graph(nodes,'rrdb',[h.make_tensor_value_info('inp',T.FLOAT,[1,12,None,None])],[h.make_tensor_value_info('out',T.FLOAT,[1,3,None,None])],inits)
m=h.make_model(g,opset_imports=[h.make_opsetid('',13)],ir_version=8); onnx.save(m,'/tmp/upwork/x2.onnx')
from PIL import Image
src=sys.argv[1]; dst=sys.argv[2]
img=np.asarray(Image.open(src).convert('RGB'),np.float32)/255.
H,Wd,_=img.shape
so=ort.SessionOptions(); so.intra_op_num_threads=2
s=ort.InferenceSession('/tmp/upwork/x2.onnx',so,providers=['CPUExecutionProvider'])
def run(tile):  # tile HxWx3, even dims
    t=tile.transpose(2,0,1)[None]; c,hh,ww=3,t.shape[2],t.shape[3]
    u=t.reshape(1,c,hh//2,2,ww//2,2).transpose(0,1,3,5,2,4).reshape(1,c*4,hh//2,ww//2)
    return s.run(None,{'inp':np.ascontiguousarray(u)})[0][0].transpose(1,2,0)
T_,P=400,24; outimg=np.zeros((H*2,Wd*2,3),np.float32); t0=time.time()
for y in range(0,H,T_):
    for x in range(0,Wd,T_):
        y0,x0=max(0,y-P),max(0,x-P); y1,x1=min(H,y+T_+P),min(Wd,x+T_+P)
        y0-= (y1-y0)%2; x0-=(x1-x0)%2; y0=max(0,y0); x0=max(0,x0)
        r=run(img[y0:y1,x0:x1])
        ty1,tx1=min(H,y+T_),min(Wd,x+T_)
        outimg[2*y:2*ty1,2*x:2*tx1]=r[2*(y-y0):2*(ty1-y0),2*(x-x0):2*(tx1-x0)]
        print('tile',y,x,round(time.time()-t0),flush=True)
Image.fromarray((np.clip(outimg,0,1)*255+.5).astype(np.uint8)).save(dst)
print('done',time.time()-t0)
