import { useEffect, useRef, useState } from "react";
import "./Assessment.css";

const TOTAL = 9;

const D = 150;
const R = D / 2;

const INNER_OFFSET_X = 82;
const INNER_OFFSET_Y = 82;

const SIDE_OFFSET = 230;

const TOP_BOTTOM_OFFSET = 225;

const CX = 350;
const CY = 350;

const POSITIONS = [
  // top
  { x: CX, y: CY - TOP_BOTTOM_OFFSET },

  // upper left
  { x: CX - INNER_OFFSET_X, y: CY - INNER_OFFSET_Y },

  // upper right
  { x: CX + INNER_OFFSET_X, y: CY - INNER_OFFSET_Y },

  // left
  { x: CX - SIDE_OFFSET, y: CY },

  // center
  { x: CX, y: CY },

  // right
  { x: CX + SIDE_OFFSET, y: CY },

  // lower left
  { x: CX - INNER_OFFSET_X, y: CY + INNER_OFFSET_Y },

  // lower right
  { x: CX + INNER_OFFSET_X, y: CY + INNER_OFFSET_Y },

  // bottom
  { x: CX, y: CY + TOP_BOTTOM_OFFSET },
];

const WIDTH = 700;
const HEIGHT = 700;

export default function Assessment() {
  const [filled, setFilled] = useState(new Set());
  const [clickOrder, setClickOrder] = useState([]);
  const [reversing, setReversing] = useState(false);

  const timeoutsRef = useRef([]);

  function clearAllTimeouts() {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }

  function handleCircleClick(index) {
    if (reversing) return;

    if (filled.has(index)) return;

    const newOrder = [...clickOrder, index];

    const newFilled = new Set(filled);

    newFilled.add(index);

    setClickOrder(newOrder);
    setFilled(newFilled);

    if (newFilled.size === TOTAL) {
      startReverse(newOrder);
    }
  }

  function startReverse(order) {
    setReversing(true);

    clearAllTimeouts();

    const reverseOrder = [...order].reverse();

    reverseOrder.forEach((circleIndex, i) => {
      const timeout = setTimeout(
        () => {
          setFilled((prev) => {
            const next = new Set(prev);

            next.delete(circleIndex);

            return next;
          });

          if (i === reverseOrder.length - 1) {
            setReversing(false);
            setClickOrder([]);
          }
        },
        (i + 1) * 400,
      );

      timeoutsRef.current.push(timeout);
    });
  }

  useEffect(() => {
    return () => clearAllTimeouts();
  }, []);

  return (
    <div className="assessment-container">
      <div
        className="diamond-grid"
        style={{
          width: WIDTH,
          height: HEIGHT,
        }}
      >
        {POSITIONS.map((pos, index) => (
          <div
            key={index}
            className={`circle ${
              filled.has(index) ? "filled" : ""
            } ${reversing ? "reversing" : ""}`}
            style={{
              width: D,
              height: D,
              left: pos.x - R,
              top: pos.y - R,
            }}
            onClick={() => handleCircleClick(index)}
          />
        ))}
      </div>
    </div>
  );
}
