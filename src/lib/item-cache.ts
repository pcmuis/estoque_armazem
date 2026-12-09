export function createTimedCache<T>(ttlMs: number) {
  let cached: { value: T; expiresAt: number } | undefined;
  let pending: Promise<T> | undefined;
  let generation = 0;

  return {
    get(loader: () => Promise<T>) {
      if (cached && cached.expiresAt > Date.now()) return Promise.resolve(cached.value);
      if (pending) return pending;
      const currentGeneration = generation;
      const loading = loader().then((value) => {
        if (generation === currentGeneration) cached = { value, expiresAt: Date.now() + ttlMs };
        return value;
      }).finally(() => {
        if (pending === loading) pending = undefined;
      });
      pending = loading;
      return loading;
    },
    invalidate() {
      generation++;
      cached = undefined;
      pending = undefined;
    }
  };
}
