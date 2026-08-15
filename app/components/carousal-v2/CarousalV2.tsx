import "./styles.css";
import React from "react";

const data = [
  "#0EA5E9",
  "#14B8A6",
  "#F97316",
  "#8B5CF6",
  "#06B6D4",
  "#22C55E",
  "#F43F5E",
  "#F59E0B",
];
export default function CarousalV2() {
  const [currentIndex, setCurIndex] = React.useState(0);
  const [prevIndex, setPrevIndex] = React.useState(null);
  const maxIndex = data.length - 1;

  const handlePrev = () => {
    setCurIndex((prev) => {
      if (prev <= 0) {
        return prev;
      }
      setPrevIndex(prev);
      return prev - 1;
    });
  };

  const handleNext = () => {
    setCurIndex((prev) => {
      if (prev >= maxIndex) {
        return prev;
      }
      setPrevIndex(prev);
      return prev + 1;
    });
  };

  return (
    <div
      className="carousal-app"
      style={{ backgroundColor: data[currentIndex] }}
    >
      <div className="meta-data">
        <p className="meta-title">Title and meta data for a movie</p>
        <div className="meta-actions">
          <button
            type="button"
            className="nav-btn"
            onClick={handlePrev}
            disabled={currentIndex <= 0}
          >
            Prev
          </button>
          <button
            type="button"
            className="nav-btn"
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
          >
            Next
          </button>
        </div>
      </div>
      <div className="carousal">
        <Stack
          index={currentIndex}
          prevIndex={prevIndex}
          length={data.length}
        />
        {/* <Thumbnail item={data[currentIndex]} /> */}
      </div>
    </div>
  );
}

const Stack = ({ index, prevIndex, length }) => {
  return (
    <div className="carousal-cnt">
      {data.map((item, idx) => {
        return (
          <div
            key={idx}
            className="item"
            style={{
              background: item,
              scale: idx < index ? 0 : idx > index ? 0.5 : 1,
              transform:
                idx > index
                  ? `translateX(${typeof window !== "undefined" ? (window.innerWidth / 2) * 0.8 : 0}px)`
                  : "",
              zIndex: idx === index ? length : length - idx,
              opacity: idx > index ? 0.5 : 1,
            }}
          >
            Slide {idx}
          </div>
        );
      })}
    </div>
  );
};
