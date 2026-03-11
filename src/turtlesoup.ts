/**
 * turtlesoup.ts
 * 6.102 PS0 — Turtle Graphics
 *
 * Your job: implement each function below according to its spec comment.
 * Do NOT change any function signatures.
 * You MAY add helper functions.
 */

import { exec } from "child_process";
import { platform } from "process";
import { Turtle, SimpleTurtle, Point, drawToHTML, Color } from "./turtle.js";

// -------------------------------------------------------------------------
// Problem 1: drawSquare
// -------------------------------------------------------------------------

/**
 * Draw a square using the given turtle.
 *
 * The turtle starts and ends at the same position and heading.
 * Which direction to turn is up to you as the implementer.
 *
 * @param turtle the turtle to use
 * @param sideLength length of each side, in pixels (must be >= 0)
 */
export function drawSquare(turtle: Turtle, sideLength: number): void {
  for (let i = 0; i < 4; i ++){
    turtle.forward(sideLength);
    turtle.turn(90);
  }

}

// -------------------------------------------------------------------------
// Problem 2: chordLength
// -------------------------------------------------------------------------

/**
 * Calculate the length of a chord of a circle.
 *
 * A chord connects two points on the circumference of a circle.
 * The chord's length depends on the circle's radius and the central
 * angle (in degrees) that the chord subtends.
 *
 * @param radius radius of the circle (must be > 0)
 * @param angleInDegrees central angle of the chord in degrees (must be in (0, 360))
 * @returns length of the chord
 */
export function chordLength(radius: number, angleInDegrees: number): number {
  return 2 * radius * Math.sin((angleInDegrees * (Math.PI / 180)) / 2);
}

// -------------------------------------------------------------------------
// Problem 3: drawApproximateCircle
// -------------------------------------------------------------------------

/**
 * Draw an approximate circle using the turtle, by drawing a regular polygon
 * with many sides.
 *
 * The turtle starts and ends at the same position and heading.
 *
 * @param turtle the turtle to use
 * @param radius approximate radius of the circle, in pixels (must be > 0)
 * @param numSides number of sides of the polygon (must be >= 3)
 */
export function drawApproximateCircle(
  turtle: Turtle,
  radius: number,
  numSides: number
): void {
  let angle = 360 / numSides;
  let length = chordLength(radius, angle);
  for (let i = 0; i < numSides; i ++){
    turtle.turn(angle);
    turtle.forward(length);
  }
}

// -------------------------------------------------------------------------
// Problem 4: distance
// -------------------------------------------------------------------------

/**
 * Calculate the Euclidean distance between two points.
 *
 * @param p1 first point
 * @param p2 second point
 * @returns distance between p1 and p2
 */
export function distance(p1: Point, p2: Point): number {
  return Math.sqrt((p2.x - p1.x)**2 + (p2.y - p1.y)**2);
}

// -------------------------------------------------------------------------
// Problem 5: findPath
// -------------------------------------------------------------------------

/**
 * Given a starting position and a list of points to visit (in order),
 * move the turtle through each point by turning and moving forward.
 *
 * The turtle starts at startPos, facing up (heading = 0).
 * After visiting all points, the turtle ends at the last point.
 *
 * Hint: use distance() and Math.atan2() to compute angles.
 *
 * @param turtle the turtle to use
 * @param startPos the starting position of the turtle
 * @param points list of points to visit, in order (length >= 1)
 */
export function findPath(
  turtle: Turtle,
  startPos: Point,
  points: Array<Point>
): void {
    for (const point of points){
      let length = distance(startPos, point);
      let angle = Math.atan2(point.y - startPos.y, point.x - startPos.x);
      angle = (angle * (180 / Math.PI))
      turtle.turn((angle - turtle.getHeading()) + 90);
      turtle.forward(length);
      startPos = point;
    }
}

// -------------------------------------------------------------------------
// Problem 6: drawPersonalArt
// -------------------------------------------------------------------------

/**
 * Draw a piece of personal art using the turtle.
 *
 * Requirements:
 *  - At least 20 lines of non-repetitive code (use loops, helper functions, etc.)
 *  - Has visual complexity and aesthetic appeal
 *  - May use turtle.color() to change the pen color
 *
 * @param turtle the turtle to use
 */
export function drawPersonalArt(turtle: Turtle): void {
  const colors: Color[] = ["red", "orange", "yellow", "green", "blue", "cyan", "magenta", "pink"];
  for(let i = 0; i < 20; i ++){
    turtle.color(colors[i % 8]);
    drawApproximateCircle(turtle, 100 - i, i);
    turtle.forward(5);
    for (let j = 10; j < 30; j ++){
      turtle.color(colors[j % 8]);
      turtle.turn(-30);
      turtle.forward(5);
      drawApproximateCircle(turtle, 70 + j * 2, j);
      for (let k = 10; k < 15; k ++){
      turtle.color(colors[k % 8]);
      turtle.turn(30);
      drawApproximateCircle(turtle, 70 + k * 2, k);
  }
  }
}
for (let i = 0; i < 200; i ++){
  turtle.color(colors[i % 8]);
  turtle.forward(i);
  turtle.turn(90);
  drawApproximateCircle(turtle, 60, 100);
  turtle.turn(180);
}

}


// -------------------------------------------------------------------------
// Main — change this to test your implementations visually
// -------------------------------------------------------------------------

async function main(): Promise<void> {
  const turtle = new SimpleTurtle();

  // Uncomment one function at a time to test it visually:
  //drawSquare(turtle, 100);
  //drawApproximateCircle(turtle, 100, 30);
  drawPersonalArt(turtle);

  drawToHTML(turtle, "output.html");

  const open =
    platform === "darwin" ? "open" :
      platform === "win32" ? "start" : "xdg-open";
  exec(`${open} output.html`);
}

main().catch(console.error);