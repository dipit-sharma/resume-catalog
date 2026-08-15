import { useMemo, useState } from "react";
import icon1 from "./icons/1.png";
import icon2 from "./icons/2.png";
import icon3 from "./icons/3.png";
import icon4 from "./icons/4.png";
import icon5 from "./icons/5.png";
import icon6 from "./icons/6.png";
import icon7 from "./icons/7.png";
import icon8 from "./icons/8.png";
import icon9 from "./icons/9.png";
import icon10 from "./icons/10.png";
import icon11 from "./icons/11.png";
import icon12 from "./icons/12.png";
import icon13 from "./icons/13.png";
import icon14 from "./icons/14.png";
import icon15 from "./icons/15.png";
import icon16 from "./icons/16.png";
import icon17 from "./icons/17.png";
import icon18 from "./icons/18.png";
import icon19 from "./icons/19.png";
import icon20 from "./icons/20.png";
import "./styles.css";

const iconWidth = 80;
const MIN_RADIUS = 50;
const MAX_RADIUS = 300;
const MIN_ITEMS = 1;
const MAX_ITEMS = 100;

const iconSet = [
  icon1,
  icon2,
  icon3,
  icon4,
  icon5,
  icon6,
  icon7,
  icon8,
  icon9,
  icon10,
  icon11,
  icon12,
  icon13,
  icon14,
  icon15,
  icon16,
  icon17,
  icon18,
  icon19,
  icon20,
];

export const RoundNRound = () => {
  const [radius, setRadius] = useState(200);
  const [itemCount, setItemCount] = useState(4);
  const [isHovered, setIsHovered] = useState<boolean | number>(false);

  const iconArray = useMemo(
    () =>
      Array.from({ length: itemCount }, (_, index) => ({
        id: index + 1,
        src: iconSet[index % iconSet.length],
      })),
    [itemCount],
  );

  const calculateCoordinatesWithOffset = (theta: number) => {
    let x;
    let y;
    const offset = 50;
    x = Math.cos(theta) * radius;
    y = Math.sin(theta) * radius;
    return { x, y };
  };

  return (
    <main className="rnr-cnt">
      <section>
        <div
          className="circle"
          style={{
            width: 2 * (radius + iconWidth / 2 + 8),
            height: 2 * (radius + iconWidth / 2 + 8),
          }}
        >
          <div
            className="inner-circle"
            style={{
              width: 2 * (radius - iconWidth / 2 - 8),
              height: 2 * (radius - iconWidth / 2 - 8),
            }}
          ></div>
          {iconArray.map((item, idx) => {
            const theta = ((2 * Math.PI) / iconArray.length) * idx;
            let { x, y } = calculateCoordinatesWithOffset(theta);
            if (isHovered === item.id) {
              x *= 1.2;
              y *= 1.2;
            }
            console.log(x, y, item);
            return (
              <div
                key={item.id}
                style={{
                  width: iconWidth,
                  height: iconWidth,
                  transform: `translate(${x}px, ${y}px)`,
                }}
                className="rnr-icon"
                onMouseEnter={() => setIsHovered(item.id)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <img
                  src={item.src.src}
                  alt={`Icon ${item.id}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </div>
            );
          })}
        </div>
      </section>
      <section className="rnr-controls">
        <div className="rnr-control-group">
          <button
            type="button"
            onClick={() => setRadius((prev) => Math.max(MIN_RADIUS, prev - 10))}
          >
            -
          </button>
          <span>Radius: {radius}</span>
          <button
            type="button"
            onClick={() => setRadius((prev) => Math.min(MAX_RADIUS, prev + 10))}
          >
            +
          </button>
        </div>

        <div className="rnr-control-group">
          <button
            type="button"
            onClick={() =>
              setItemCount((prev) => Math.max(MIN_ITEMS, prev - 1))
            }
          >
            -
          </button>
          <span>Items: {itemCount}</span>
          <button
            type="button"
            onClick={() =>
              setItemCount((prev) => Math.min(MAX_ITEMS, prev + 1))
            }
          >
            +
          </button>
        </div>
      </section>
    </main>
  );
};
