import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rate-limit";

const setup = () => {
    let t = 0;
    const limiter = createRateLimiter({ limit: 5, windowMs: 1000, now: () => t });
    return { limiter, advance: (ms: number) => (t += ms) };
};

describe("createRateLimiter", () => {
    it("allows five hits and blocks the sixth", () => {
        const { limiter } = setup();
        const results = Array.from({ length: 6 }, () => limiter.hit("a"));
        expect(results).toEqual([true, true, true, true, true, false]);
    });

    it("counts each key separately", () => {
        const { limiter } = setup();
        for (let i = 0; i < 6; i++) limiter.hit("a");
        expect(limiter.hit("b")).toBe(true);
    });

    it("allows the key again once the window has passed", () => {
        const { limiter, advance } = setup();
        for (let i = 0; i < 6; i++) limiter.hit("a");
        advance(1001);
        expect(limiter.hit("a")).toBe(true);
    });

    it("forgets keys whose hits have all expired", () => {
        const { limiter, advance } = setup();
        for (let i = 0; i < 1000; i++) limiter.hit(`ip-${i}`);
        advance(1001);
        limiter.hit("fresh");
        expect(limiter.size()).toBe(1);
    });
});
