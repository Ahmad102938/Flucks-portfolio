import { afterEach, describe, expect, it, vi } from "vitest";
import { trackConversion } from "./analytics";

type W = Record<string, unknown>;
const g = globalThis as unknown as { window?: W };

afterEach(() => {
    delete g.window;
});

describe("trackConversion", () => {
    it("does nothing on the server", () => {
        expect(() => trackConversion("booking_completed")).not.toThrow();
    });

    it("sends to every analytics tool that is on the page", () => {
        const gtag = vi.fn();
        const plausible = vi.fn();
        const dataLayer: unknown[] = [];
        const dispatchEvent = vi.fn();
        g.window = { gtag, plausible, dataLayer, dispatchEvent };
        trackConversion("booking_completed", { source: "header" });
        expect(gtag).toHaveBeenCalledWith("event", "booking_completed", { source: "header" });
        expect(plausible).toHaveBeenCalledWith("booking_completed", { props: { source: "header" } });
        expect(dataLayer).toEqual([]); // gtag already feeds the data layer; avoid counting twice
        expect(dispatchEvent).toHaveBeenCalledTimes(1);
        const evt = dispatchEvent.mock.calls[0][0] as CustomEvent;
        expect(evt.type).toBe("flucks:conversion");
        expect(evt.detail).toEqual({ name: "booking_completed", props: { source: "header" } });
    });

    it("pushes to a GTM data layer when there is no gtag", () => {
        const dataLayer: unknown[] = [];
        g.window = { dataLayer, dispatchEvent: vi.fn() };
        trackConversion("booking_completed", { source: "header" });
        expect(dataLayer).toEqual([{ event: "booking_completed", source: "header" }]);
    });

    it("never throws when an analytics tool throws", () => {
        g.window = {
            gtag: () => {
                throw new Error("blocked");
            },
            dispatchEvent: vi.fn(),
        };
        expect(() => trackConversion("booking_completed")).not.toThrow();
    });
});
