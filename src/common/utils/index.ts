
type TimeUnit = 's' | 'm' | 'h' | 'd';

export function toSeconds(time: number, unit: TimeUnit): number {
    switch (unit) {
        case 's':
            return time;
        case 'm':
            return time * 60;
        case 'h':
            return time * 60 * 60;
        case 'd':
            return time * 24 * 60 * 60;
        default:
            return 0;
    }
}