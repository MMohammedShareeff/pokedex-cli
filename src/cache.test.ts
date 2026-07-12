import { Cache } from "./poke-cache.js";
import { test, expect } from "vitest";

test.concurrent.each([
    {
        key: "https://pokeapi.co/api/v2/location-area",
        val: "testdata",
        interval: 500,
    },
    {
        key: "https://pokeapi.co/api/v2/location-area",
        val: "testdata",
        interval: 1000,
    },
    {
        key: "https://pokeapi.co/api/v2/location-area",
        val: "testdata",
        interval: 2000,
    },
    {
        key: "just for testing",
        val: "yes it is tested",
        interval: 500,
    },
    {
        key: "do not know what to write for testing cache",
        val: "really ?",
        interval: 800,
    }
])("Test Caching $interval ms", async ({ key, val, interval }) => {
    const cache = new Cache(interval);

    cache.add(key, val);
    const cached = cache.get(key);
    expect(cached).toBe(val);

    await new Promise((resolve) => setTimeout(resolve, interval * 2));
    const reaped = cache.get(key);
    expect(reaped).toBe(undefined);

    cache.stopReapLoop();
});