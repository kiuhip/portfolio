"use client";

import { Media } from "@once-ui-system/core";
import { gallery } from "@/resources";
import styles from "./GalleryView.module.scss";

// Each photo goes to the shorter column, so the page reads left to right in date order.
const columns: number[][] = [[], []];
const heights = [0, 0];
gallery.images.forEach((image, index) => {
  const [width, height] = image.orientation.split("/").map(Number);
  const target = heights[0] <= heights[1] ? 0 : 1;
  columns[target].push(index);
  heights[target] += height / width;
});

export default function GalleryView() {
  return (
    <div className={styles.grid}>
      {columns.map((indexes, column) => (
        <div key={column} className={styles.column}>
          {indexes.map((index) => {
            const image = gallery.images[index];
            return (
              <div key={image.src} className={styles.item} style={{ order: index }}>
                <Media
                  enlarge
                  priority={index < 10}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  radius="m"
                  src={image.src}
                  alt={image.alt}
                  aspectRatio={image.orientation}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
