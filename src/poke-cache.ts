export class Cache {
    #casheStorage = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(intervalMS: number) {
        this.#interval = intervalMS;
        this.#startReapLoop();
    }

    add<T>(key: string, value: T): void {
        const entry: CacheEntry<any> = { createdAt: Date.now(), val: value }
        this.#casheStorage.set(key, entry)
    }

    get<T>(key: string): T | undefined {
        const entry = this.#casheStorage.get(key);
        return entry ? entry.val : undefined;
    }

    #reap(): void {
        for (const [key, entry] of this.#casheStorage) {
            if (entry.createdAt <= (Date.now() - this.#interval)) {
                this.#casheStorage.delete(key);
            }
        }
    }

    #startReapLoop() {
        let id = setInterval(() => this.#reap(), this.#interval);
        this.#reapIntervalId = id;
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}

export type CacheEntry<T> = {
    createdAt: number,
    val: T,
}
