import React, { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

import "./Carousel.css";

const MIN_CARD_COUNT = 3;
const MAX_CARD_COUNT = 99;
const SCALE_FACTOR = 0.75;
const APECT_RATIO = 1.6;
const WIDTH = 500;
const MARGIN_FACTOR = 2;

const COLORS = ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5"];

type TImageArray = {
  id: number;
  color: string;
};

const normalizeCardCount = (value: number) => {
  if (!Number.isFinite(value)) return MIN_CARD_COUNT;

  const bounded = Math.min(MAX_CARD_COUNT, Math.max(MIN_CARD_COUNT, value));
  return bounded % 2 === 0 ? bounded - 1 : bounded;
};

const buildImageArray = (count: number): TImageArray[] =>
  Array.from({ length: count }, (_, index) => ({
    id: index,
    color: COLORS[index % COLORS.length],
  }));

export const SlideshowCards = ({ style = {} }: { style?: CSSProperties }) => {
  const [cardCount, setCardCount] = useState<number>(() =>
    normalizeCardCount(7),
  );

  const [imageArray, setImageArray] = useState<TImageArray[]>(() =>
    buildImageArray(cardCount),
  );

  const idNumber = useRef(cardCount);

  useEffect(() => {
    setImageArray(buildImageArray(cardCount));
    idNumber.current = cardCount;
  }, [cardCount]);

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
      if (prev.length === 0) return prev;

      const next = [...prev];
      const item = next.shift();
      if (!item) return prev;

      const newId = ++idNumber.current;
      return [
        ...next,
        {
          color: item.color,
          id: newId,
        },
      ];
    });
  };

  const rightClickHandler = () => {
    setImageArray((prev) => {
      if (prev.length === 0) return prev;

      const next = [...prev];
      const item = next.pop();
      if (!item) return prev;

      const newId = ++idNumber.current;
      return [
        {
          color: item.color,
          id: newId,
        },
        ...next,
      ];
    });
  };

  const adjustCardCount = (delta: number) => {
    setCardCount((prev) => normalizeCardCount(prev + delta));
  };

  const handleCardCountInput = (value: string) => {
    const nextValue = Number(value);

    if (value === "") {
      return;
    }

    if (!Number.isFinite(nextValue)) {
      return;
    }

    setCardCount(normalizeCardCount(nextValue));
  };

  return (
    <div style={{ ...style }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          marginBottom: 12,
        }}
      >
        <button
          type="button"
          onClick={() => adjustCardCount(-2)}
          disabled={cardCount <= MIN_CARD_COUNT}
          aria-label="Decrease card count"
        >
          −
        </button>
        <input
          type="number"
          min={MIN_CARD_COUNT}
          max={MAX_CARD_COUNT}
          step={2}
          value={cardCount}
          onChange={(event) => handleCardCountInput(event.target.value)}
          style={{
            width: 64,
            textAlign: "center",
            padding: "4px 6px",
          }}
          aria-label="Card count"
        />
        <button
          type="button"
          onClick={() => adjustCardCount(2)}
          disabled={cardCount >= MAX_CARD_COUNT}
          aria-label="Increase card count"
        >
          +
        </button>
      </div>

      <div className="slideshow-cards__container" style={{}}>
        <button
          className="slideshow-cards__arrow-btn slideshow-cards__arrow-btn--left"
          style={{}}
          onClick={leftClickHandler}
          type="button"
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
            </div>
          );
        })}
        <button
          className="slideshow-cards__arrow-btn slideshow-cards__arrow-btn--right"
          style={{}}
          onClick={rightClickHandler}
          type="button"
        >
          {"›"}
        </button>
      </div>
    </div>
  );
};

export const PreviewCarousal = () => {
  return <SlideshowCards style={{ scale: 0.5 }} />;
};
