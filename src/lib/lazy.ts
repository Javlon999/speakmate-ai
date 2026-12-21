// Haqiqiy obyekt birinchi property'ga murojaatda yaratiladi. instanceof saqlanmaydi.
export function lazy<T extends object>(make: () => T): T {
  let inst: T | undefined;
  return new Proxy({} as T, {
    get(_, p) {
      inst ??= make();
      const v = Reflect.get(inst, p);
      return typeof v === "function" ? v.bind(inst) : v;
    },
  });
}
