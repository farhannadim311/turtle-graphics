/**
 * turtle.ts
 * Turtle graphics interface for 6.102 PS0.
 */

import { writeFileSync } from "fs";

/** Represents a 2D point. */
export type Point = {
    x: number;
    y: number;
};

/** Available pen colors. */
export type Color =
    | "black"
    | "red"
    | "orange"
    | "yellow"
    | "green"
    | "cyan"
    | "blue"
    | "magenta"
    | "pink"
    | "gray"
    | "white";

/** Turtle interface. */
export interface Turtle {
    /**
     * Move the turtle forward by the given number of pixels,
     * drawing a line as it moves.
     * @param units number of pixels to move forward (must be >= 0)
     */
    forward(units: number): void;

    /**
     * Rotate the turtle clockwise by the given angle.
     * @param degrees angle to turn in degrees
     */
    turn(degrees: number): void;

    /**
     * Change the pen color.
     * @param color one of the allowed Color values
     */
    color(color: Color): void;

    /**
     * Get the current position of the turtle.
     * @returns current Point position
     */
    getPosition(): Point;

    /**
     * Get the current heading of the turtle in degrees.
     * 0 = up, 90 = right, 180 = down, 270 = left.
     * @returns current heading
     */
    getHeading(): number;
}

/** A simple line segment drawn by the turtle. */
type LineSegment = {
    start: Point;
    end: Point;
    color: Color;
};

/**
 * SimpleTurtle: a concrete implementation of Turtle that records
 * all drawn line segments so they can be rendered to HTML/SVG.
 */
export class SimpleTurtle implements Turtle {
    private position: Point;
    private heading: number; // degrees, 0=up, clockwise
    private penColor: Color;
    public readonly lines: LineSegment[] = [];

    constructor(x = 250, y = 250) {
        this.position = { x, y };
        this.heading = 0; // start facing up
        this.penColor = "black";
    }

    forward(units: number): void {
        if (units < 0) throw new Error("units must be >= 0");
        const radians = ((this.heading - 90) * Math.PI) / 180;
        const newX = this.position.x + units * Math.cos(radians);
        const newY = this.position.y + units * Math.sin(radians);
        const newPos: Point = { x: newX, y: newY };
        this.lines.push({ start: { ...this.position }, end: newPos, color: this.penColor });
        this.position = newPos;
    }

    turn(degrees: number): void {
        this.heading = (this.heading + degrees) % 360;
        if (this.heading < 0) this.heading += 360;
    }

    color(c: Color): void {
        this.penColor = c;
    }

    getPosition(): Point {
        return { ...this.position };
    }

    getHeading(): number {
        return this.heading;
    }
}

/**
 * Render the turtle's drawn lines to an HTML file with an SVG canvas.
 * @param turtle the SimpleTurtle whose lines to render
 * @param filename output HTML filename
 */
export function drawToHTML(turtle: SimpleTurtle, filename: string): void {
    const width = 500;
    const height = 500;

    const svgLines = turtle.lines
        .map(
            (seg) =>
                `<line x1="${seg.start.x.toFixed(2)}" y1="${seg.start.y.toFixed(2)}" ` +
                `x2="${seg.end.x.toFixed(2)}" y2="${seg.end.y.toFixed(2)}" ` +
                `stroke="${seg.color}" stroke-width="1.5" />`
        )
        .join("\n    ");

    const html = `<!DOCTYPE html>
<html>
<head><title>Turtle Drawing</title></head>
<body style="background:#f8f8f8; display:flex; justify-content:center; padding:40px;">
  <svg width="${width}" height="${height}" style="background:white; border:1px solid #ccc;">
    ${svgLines}
  </svg>
</body>
</html>`;

    writeFileSync(filename, html);
    console.log(`Drawing written to ${filename}`);
}