import { describe, expect, it, vi } from "vitest";
import { lazy } from "./lazy.js";

class Counter {
  n = 0;
  label = "counter";
  inc() {
    this.n += 1;
    return this.n;
  }
}

describe("lazy", () => {
  it("does not call the factory until first access", () => {
    const make = vi.fn(() => new Counter());
    lazy(make);
    expect(make).not.toHaveBeenCalled();
  });

  it("calls the factory once across many accesses", () => {
    const make = vi.fn(() => new Counter());
    const c = lazy(make);
    c.inc();
    c.inc();
    void c.label;
    expect(make).toHaveBeenCalledTimes(1);
  });

  it("binds methods to the real instance", () => {
    const c = lazy(() => new Counter());
    const { inc } = c; // detached call would lose `this` without bind
    expect(inc()).toBe(1);
    expect(inc()).toBe(2);
    expect(c.n).toBe(2);
  });

  it("delegates non-function properties", () => {
    const c = lazy(() => new Counter());
    expect(c.label).toBe("counter");
  });
});
