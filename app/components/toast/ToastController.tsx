import { MAX_TOAST_STACK, TToastItem } from "../../page";
import "./style.css";

export const ToastContoller = ({
  setQueue,
}: {
  setQueue: React.Dispatch<React.SetStateAction<TToastItem[]>>;
}) => {
  return (
    <section className="toast-controller">
      <button
        className="toast-button"
        onClick={() => {
          setQueue((prev) => {
            const newToast: TToastItem = {
              id: `toast-${prev.length + 1}`,
              message: `This is toast message ${prev.length + 1}`,
              duration: 3000,
            };
            return [...prev, newToast];
          });
        }}
      >
        Show Stacked Toast
      </button>
    </section>
  );
};
