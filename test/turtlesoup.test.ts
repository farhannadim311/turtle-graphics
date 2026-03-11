/**
 * turtlesoup.test.ts
 * Public Mocha tests for 6.102 PS0.
 *
 * Run with: npm test
 */

import assert from "assert";
import { chordLength, distance, findPath, drawSquare, drawApproximateCircle } from "../src/turtlesoup.js";
import { SimpleTurtle, Point } from "../src/turtle.js";

// -------------------------------------------------------------------------
// Helper
// -------------------------------------------------------------------------

function assertAlmostEqual(
    actual: number,
    expected: number,
    delta = 0.001,
    message?: string
): void {
    assert(
        Math.abs(actual - expected) <= delta,
        `${message ?? ""} expected ${expected} ± ${delta}, got ${actual}`
    );
}

// -------------------------------------------------------------------------
// chordLength
// -------------------------------------------------------------------------

describe("chordLength", () => {
    it("acute angle, integer result", () => {
        // radius=1, angle=60° → chord = 1  (equilateral triangle)
        assertAlmostEqual(chordLength(1, 60), 1.0);
    });

    it("right angle, decimal result", () => {
        // radius=1, angle=90° → chord = √2 ≈ 1.414
        assertAlmostEqual(chordLength(1, 90), Math.SQRT2);
    });

    it("obtuse angle, decimal result", () => {
        // radius=1, angle=120° → chord = √3 ≈ 1.732
        assertAlmostEqual(chordLength(1, 120), Math.sqrt(3));
    });
});

// -------------------------------------------------------------------------
// distance
// -------------------------------------------------------------------------

describe("distance", () => {
    it("for p1.x = p2.x, p1.y != p2.y", () => {
        const p1: Point = { x: 0, y: 0 };
        const p2: Point = { x: 0, y: 5 };
        assertAlmostEqual(distance(p1, p2), 5);
    });

    it("for p1.x != p2.x, p1.y != p2.y", () => {
        const p1: Point = { x: 0, y: 0 };
        const p2: Point = { x: 3, y: 4 };
        assertAlmostEqual(distance(p1, p2), 5);
    });

    it("for p1.x = p2.x, p1.y = p2.y", () => {
        const p1: Point = { x: 3, y: 3 };
        const p2: Point = { x: 3, y: 3 };
        assertAlmostEqual(distance(p1, p2), 0);
    });
});

// -------------------------------------------------------------------------
// drawSquare — smoke test (just check it doesn't throw and draws 4 lines)
// -------------------------------------------------------------------------

describe("drawSquare", () => {
    it("draws exactly 4 line segments for a square", () => {
        const turtle = new SimpleTurtle();
        drawSquare(turtle, 100);
        assert.strictEqual(turtle.lines.length, 4, "expected 4 sides");
    });

    it("turtle returns to starting position after drawing a square", () => {
        const turtle = new SimpleTurtle(0, 0);
        drawSquare(turtle, 100);
        const pos = turtle.getPosition();
        assertAlmostEqual(pos.x, 0, 0.01, "x");
        assertAlmostEqual(pos.y, 0, 0.01, "y");
    });
});

// -------------------------------------------------------------------------
// drawApproximateCircle — smoke test
// -------------------------------------------------------------------------

describe("drawApproximateCircle", () => {
    it("draws the correct number of line segments", () => {
        const turtle = new SimpleTurtle();
        const n = 12;
        drawApproximateCircle(turtle, 50, n);
        assert.strictEqual(turtle.lines.length, n);
    });
});

// -------------------------------------------------------------------------
// findPath
// -------------------------------------------------------------------------

describe("findPath", () => {
    it("visits a single point from the start", () => {
        const turtle = new SimpleTurtle(0, 0);
        const target: Point = { x: 0, y: -100 };
        findPath(turtle, { x: 0, y: 0 }, [target]);
        const pos = turtle.getPosition();
        assertAlmostEqual(pos.x, target.x, 0.5);
        assertAlmostEqual(pos.y, target.y, 0.5);
    });

    it("visits multiple points in order", () => {
        const turtle = new SimpleTurtle(0, 0);
        const points: Point[] = [
            { x: 50, y: 0 },
            { x: 50, y: 50 },
            { x: 0, y: 50 },
        ];
        findPath(turtle, { x: 0, y: 0 }, points);
        const pos = turtle.getPosition();
        assertAlmostEqual(pos.x, 0, 0.5);
        assertAlmostEqual(pos.y, 50, 0.5);
    });
});
