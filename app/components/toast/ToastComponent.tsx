import { useMemo } from "react";
import { TToastItem } from "../../page";
import "./style.css";
export const ToastComponent = ({
  queue,
  setQueue,
}: {
  queue: TToastItem[];
  setQueue: React.Dispatch<React.SetStateAction<TToastItem[]>>;
}) => {
  const lastFive = useMemo(() => {
    return queue.slice(-5);
  }, [queue]);
  return (
    <div className="stack-wrapper">
      {lastFive.map((toast) => (
        <div className="toast-container" key={toast.id}>
          <div className="toast-message">{toast.message}</div>
          <button
            className="toast-button"
            onClick={() =>
              setQueue((prev) => {
                const newQueue = prev.filter((item) => item.id !== toast.id);
                return newQueue;
              })
            }
          >
            close
          </button>
        </div>
      ))}
    </div>
  );
};
