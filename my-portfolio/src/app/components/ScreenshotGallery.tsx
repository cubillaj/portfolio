"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { ProjectImage } from "../data/projects";
import { cloudinarySrcSet, cloudinaryUrl } from "@/src/lib/portfolio-events";
import styles from "../page.module.css";

type Props = {
  images: ProjectImage[];
  title: string;
  host?: string;
  sizes: string;
  eager?: boolean;
};

export default function ScreenshotGallery({ images, title, host, sizes, eager = false }: Props) {
  const [index, setIndex] = useState(0);
  const viewerRef = useRef<HTMLDialogElement>(null);
  const image = images[index];
  const multiple = images.length > 1;
  const step = (direction: -1 | 1) => setIndex((current) => (current + direction + images.length) % images.length);

  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) viewerRef.current?.close();
  };

  const stepWithArrowKeys = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (!multiple) return;
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  if (!image) return null;

  return (
    <div className={styles.browser}>
      <div className={styles.browserBar} aria-hidden="true">
        <i /><i /><i />
        <span>{host ?? "private deployment"}</span>
      </div>
      <div className={styles.media}>
        <button type="button" className={styles.mediaOpen} onClick={() => viewerRef.current?.showModal()}
          aria-label={`View ${image.alt} full size`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cloudinaryUrl(image.src, 1200)} srcSet={cloudinarySrcSet(image.src, [640, 960, 1400, 1920])}
            sizes={sizes} alt={image.alt} width={1920} height={900}
            loading={eager ? "eager" : "lazy"} decoding="async" />
        </button>
        {multiple && (
          <div className={styles.mediaControls}>
            <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot">‹</button>
            <span>{index + 1} / {images.length}</span>
            <button type="button" onClick={() => step(1)} aria-label="Next screenshot">›</button>
          </div>
        )}
      </div>

      <dialog ref={viewerRef} className={styles.viewer} aria-label={`${title} screenshots`}
        onClick={closeOnBackdrop} onKeyDown={stepWithArrowKeys}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cloudinaryUrl(image.src, 2400)} alt={image.alt} />
        <div className={styles.viewerBar}>
          <span>{title}{multiple && ` · ${index + 1} / ${images.length}`} · {image.alt}</span>
          <div>
            {multiple && <>
              <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot">‹</button>
              <button type="button" onClick={() => step(1)} aria-label="Next screenshot">›</button>
            </>}
            <button type="button" onClick={() => viewerRef.current?.close()} aria-label="Close">✕</button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
