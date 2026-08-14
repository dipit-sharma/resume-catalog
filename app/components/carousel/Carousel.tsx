import React, { CSSProperties } from "react";
import { useRef, useState } from "react";

import "./Carousel.css";

const N = 99;
const SCALE_FACTOR = 0.75;
const APECT_RATIO = 1.6;
const WIDTH = 500;
const MARGIN_FACTOR = 2;

const COLORS = ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5"];

type TImageArray = {
  id: number;
  color: string;
};

export const SlideshowCards = ({ style = {} }: { style?: CSSProperties }) => {
  const clampedNumber = Math.min(N, 7);

  const [imageArray, setImageArray] = useState<TImageArray[]>(() => {
    const arr: TImageArray[] = [];
    for (let i = 0; i < clampedNumber; i++) {
      arr.push({
        id: i,
        color: COLORS[i % COLORS.length],
      });
    }
    return arr;
  });

  const idNumber = useRef(clampedNumber);

  const getCircularIndex = (i: number, total: number) => {
    const mid = parseInt(String(total / 2));
    const circularIndex = mid - i;
    return circularIndex < 0
      ? circularIndex * -1
      : circularIndex === 0
        ? 1
        : circularIndex;
  };

  const getCircularScale = (i: number, total: number) => {
    const mid = parseInt(String(total / 2));
    const circularIndex = mid - i;
    return circularIndex < 0 ? circularIndex * -1 : circularIndex;
  };

  const getCircularIndexReverse = (i: number, total: number) => {
    const mid = parseInt(String(total / 2));
    if (i <= mid) return i;

    const circularIndex = mid - (i - mid);
    return circularIndex;
  };

  const leftClickHandler = () => {
    setImageArray((prev) => {
      prev.shift();
      const newId = ++idNumber.current;
      //   const clampedIndex = newId % items.length;
      return [
        ...prev,
        {
          //   ...items[clampedIndex],
          id: newId,
          //   image: getImageURL({
          //     item: items[clampedIndex],
          //     isRequestedByBot: false,
          //     deviceWidth: window.innerWidth,
          //     tagName: TAG_NAME.BANNER,
          //   }),
        },
      ];
    });
  };

  const rightClickHandler = () => {
    setImageArray((prev) => {
      prev.pop();
      const newId = ++idNumber.current;
      //   const clampedIndex = newId % items.length;
      return [
        {
          //   ...items[clampedIndex],
          id: newId,
          //   image: getImageURL({
          //     item: items[clampedIndex],
          //     isRequestedByBot: false,
          //     deviceWidth: window.innerWidth,
          //     tagName: TAG_NAME.BANNER,
          //   }),
        },
        ...prev,
      ];
    });
  };

  return (
    <div style={{ ...style }}>
      <div className="slideshow-cards__container" style={{}}>
        <button
          className="slideshow-cards__arrow-btn slideshow-cards__arrow-btn--left"
          style={{}}
          onClick={rightClickHandler}
        >
          {"‹"}
        </button>
        {imageArray.map((item, i) => {
          const numberOfCards = imageArray.length;
          const itemWidth =
            Math.pow(SCALE_FACTOR, getCircularScale(i, numberOfCards)) *
            parseInt(WIDTH.toString());
          const itemHeight = itemWidth / parseFloat(APECT_RATIO.toString());
          const itemMargin =
            itemWidth -
            itemWidth /
              Math.pow(MARGIN_FACTOR, getCircularIndex(i, numberOfCards));

          const scaleDownContent = Math.pow(
            SCALE_FACTOR,
            getCircularScale(i, numberOfCards),
          );

          return (
            <div
              key={item.id}
              className="slideshow-cards__item"
              style={{
                width: itemWidth,
                height: itemHeight,
                backgroundColor: item.color,
                margin:
                  i < numberOfCards / 2 - 1
                    ? `0px -${itemMargin}px 0px 0px`
                    : i === parseInt(String(numberOfCards / 2))
                      ? "0px"
                      : `0px 0px 0px -${itemMargin}px`,
                zIndex: getCircularIndexReverse(i, numberOfCards),
                opacity: 1 - getCircularScale(i, numberOfCards) * 0.15,
              }}
            >
              <div
                className="slideshow-cards__overlay"
                style={{
                  borderRadius: "8px",
                }}
              ></div>
              {/* {getCircularScale(i, numberOfCards) === 0 && (
                <div
                  className="slideshow-cards__meta"
                  style={{
                    transform: `scale(${scaleDownContent})`,
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "16px" }}>
                    {resolveSlotValue(
                      item,
                      titleSlot,
                      item.title || "Untitled",
                    )}
                  </div>
                  <div style={{ ...descStyle }}>
                    {resolveSlotValue(item, titleSlot, item.description || "")}
                  </div>

                  <div>
                    <button style={{ ...playCtaStyle }}>{"▶ Play"}</button>
                    <button style={{ ...moreCtaStyle }}>{"ⓘ More Info"}</button>
                  </div>
                </div>
              )} */}
            </div>
          );
        })}
        <button
          className="slideshow-cards__arrow-btn slideshow-cards__arrow-btn--right"
          style={{}}
          onClick={leftClickHandler}
        >
          {"›"}
        </button>
      </div>
    </div>
  );
};

export const PreviewCarousal = () => {
  return <SlideshowCards style={{ scale: 0.5}} />;
};
