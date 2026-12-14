/**
 * Sliding-window limiter kept in memory. On Vercel each server instance has its own,
 * so this is a best-effort brake on a single abuser, not a global quota.
 */
export const createRateLimiter = ({
    limit,
    windowMs,
    now = Date.now,
}: {
    limit: number;
    windowMs: number;
    now?: () => number;
}) => {
    const hits = new Map<string, number[]>();

    const prune = (cutoff: number) => {
        for (const [key, times] of hits) {
            const recent = times.filter((t) => t > cutoff);
            if (recent.length) hits.set(key, recent);
            else hits.delete(key);
        }
    };

    return {
        /** Records a hit; false when the key is over its limit for the window. */
        hit(key: string): boolean {
            const current = now();
            prune(current - windowMs);
            const times = hits.get(key) ?? [];
            if (times.length >= limit) return false;
            times.push(current);
            hits.set(key, times);
            return true;
        },
        /** Number of keys currently tracked. */
        size: () => hits.size,
    };
};
