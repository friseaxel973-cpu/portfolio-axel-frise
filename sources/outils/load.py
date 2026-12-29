import zipfile, pickle, numpy as np, collections
def load_pth(path):
    z=zipfile.ZipFile(path); root=z.namelist()[0].split('/')[0]
    class Storage:
        def __init__(s,dtype,key): s.dtype=dtype; s.key=key
    dt={'FloatStorage':np.float32,'HalfStorage':np.float16,'LongStorage':np.int64}
    def rebuild(storage, offset, size, stride, *a):
        buf=np.frombuffer(z.read(f'{root}/data/{storage.key}'),dtype=storage.dtype)
        n=int(np.prod(size)) if size else 1
        arr=np.lib.stride_tricks.as_strided(buf[offset:], shape=size, strides=[s*buf.itemsize for s in stride]) if size else buf[offset:offset+1].reshape(())
        return np.array(arr,dtype=np.float32)
    class U(pickle.Unpickler):
        def find_class(s,mod,name):
            if name=='_rebuild_tensor_v2': return rebuild
            if name.endswith('Storage'): return name
            if name=='OrderedDict': return collections.OrderedDict
            raise pickle.UnpicklingError(f'blocked {mod}.{name}')
        def persistent_load(s,pid):
            _,stype,key,loc,n=pid
            return Storage(dt[stype],key)
    return U(z.open(f'{root}/data.pkl')).load()
