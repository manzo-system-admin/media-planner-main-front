"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./ServiceImageCarousel.module.css";

export default function ServiceImageCarousel({ images, title }: { images: string[]; title: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const imageList = images.filter(Boolean);

  useEffect(() => {
    if (imageList.length < 2 || isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveIndex((current) => (current + 1) % imageList.length);
      }
    }, 5000);

    return () => window.clearInterval(timer);
  }, [imageList.length, isPaused]);

  if (!imageList.length) return null;

  const select = (index: number) => setActiveIndex((index + imageList.length) % imageList.length);
  const finishTouch = (x: number, y: number) => {
    if (!touchStart.current || imageList.length < 2) return;
    const deltaX = x - touchStart.current.x;
    const deltaY = y - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(deltaX) < 44 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
    select(activeIndex + (deltaX < 0 ? 1 : -1));
  };

  return (
    <div
      className={styles.carousel}
      aria-roledescription="carousel"
      aria-label={`รูปภาพบริการ ${title}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false);
      }}
    >
      <div
        className={styles.stage}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          const touch = event.changedTouches[0];
          finishTouch(touch.clientX, touch.clientY);
        }}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <Image
          key={imageList[activeIndex]}
          src={imageList[activeIndex]}
          alt={`${title} — รูปที่ ${activeIndex + 1}`}
          fill
          sizes="(max-width: 780px) 100vw, 42vw"
          priority={activeIndex === 0}
          className={styles.image}
        />
        {imageList.length > 1 && (
          <>
            <button type="button" className={`${styles.arrow} ${styles.previous}`} onClick={() => select(activeIndex - 1)} aria-label="ดูรูปก่อนหน้า">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => select(activeIndex + 1)} aria-label="ดูรูปถัดไป">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
            <div className={styles.pagination} role="group" aria-label="เลือกภาพบริการ">
              {imageList.map((image, index) => (
                <button
                  key={`${image}-dot-${index}`}
                  type="button"
                  className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`}
                  onClick={() => select(index)}
                  aria-label={`แสดงรูปที่ ${index + 1} จาก ${imageList.length}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
