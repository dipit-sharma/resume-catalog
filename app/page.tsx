"use client";

import type { ComponentType } from "react";
import { useState } from "react";
import {
  PreviewCarousal,
  SlideshowCards,
} from "./components/carousel/Carousel";
import { PitchMap, PitchMapPreview } from "./components/formation/PitchMap";
import KnockoutTable from "./components/knockout-table/KnockoutTable";
import CarousalV2 from "./components/carousal-v2/CarousalV2";
import { RoundNRound } from "./components/round-n-round/RoundNRound";
import { ToastComponent } from "./components/toast/ToastComponent";
import { ToastContoller } from "./components/toast/ToastController";

type CatalogItem = {
  id: string;
  title: string;
  summary: string;
  Preview: ComponentType;
  Full: ComponentType;
};

export type TToastItem = {
  id: string;
  message: string;
  duration: number;
};

export const toastData = {
  id: "toast-1",
  message: "This is a toast message",
  duration: 3000,
};

export const MAX_TOAST_STACK = 5;

export default function Page() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [taostQ, setToastQ] = useState<TToastItem[]>([]);

  const items: CatalogItem[] = [
    {
      id: "round-n-round",
      title: "Round N Round",
      summary: "A circular icons UX",
      Preview: RoundNRound,
      Full: RoundNRound,
    },
    {
      id: "pitch-map",
      title: "Pitch Map",
      summary: "Visual representation of team formations",
      Preview: PitchMapPreview,
      Full: PitchMap,
    },
    {
      id: "carousel",
      title: "Carousel",
      summary: "Horizontal card scroller",
      Preview: PreviewCarousal,
      Full: SlideshowCards,
    },
    {
      id: "knockout-table",
      title: "Knockout Table",
      summary: "Tournament bracket visualization",
      Preview: KnockoutTable,
      Full: KnockoutTable,
    },
    {
      id: "carousal-2",
      title: "Carousal V2",
      summary: "Horizontal card scroller with stack effect",
      Preview: CarousalV2,
      Full: CarousalV2,
    },
    {
      id: "toast-component",
      title: "Stacked Toasts",
      summary: "Stack toast mechanism using a queue",
      Preview: ToastContoller,
      Full: () => <ToastContoller setQueue={setToastQ} />,
    },
  ];

  const activeItem = items.find((item) => item.id === activeId) ?? null;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-12 md:px-10">
      <header className="space-y-3 border-b border-[var(--line)] pb-6">
        <p className="text-xs uppercase tracking-[0.3em]">
          React Component Catalog
        </p>
        <h1 className="text-3xl font-bold tracking-tight">
          Selected UI Blocks
        </h1>
        <p className="max-w-2xl text-sm leading-7">
          Below are some of the UI components that I have built and used in my 3
          years of experience{" "}
          <b>(no AI was used while building these components)</b>. You can click
          on any of the cards to see a live preview of the component.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          return (
            <article
              key={item.id}
              className="overflow-hidden border border-[var(--line)] bg-[var(--surface)]"
            >
              <button
                type="button"
                onClick={() => setActiveId(item.id)}
                className="w-full text-left"
                aria-haspopup="dialog"
              >
                <div className="h-52 w-full p-3" style={{ overflow: "hidden" }}>
                  <item.Preview />
                </div>
                <div className="flex items-center justify-between border-t border-[var(--line)] px-3 py-2">
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="text-xs uppercase tracking-[0.12em]">
                      {item.summary}
                    </p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em]">
                    Open
                  </span>
                </div>
              </button>
            </article>
          );
        })}
      </section>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActiveId(null)}
          role="presentation"
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="h-[80vh] w-[80vw] overflow-auto border border-[var(--line)] bg-[var(--surface)] p-5 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em]">
                  Component Preview
                </p>
                <h2 className="text-lg font-semibold">{activeItem.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="border border-[var(--line)] px-3 py-1 text-xs uppercase tracking-[0.16em] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)]"
              >
                Close
              </button>
            </div>
            <activeItem.Full />
          </section>
        </div>
      )}

      <ToastComponent queue={taostQ} setQueue={setToastQ} />
    </main>
  );
}
