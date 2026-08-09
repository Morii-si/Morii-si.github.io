"use client";

import { motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

export type StackPhoto = { src: string; alt: string };

function StackCard({
  photo,
  photoNumber,
  index,
  total,
  onSendToBack,
}: {
  photo: StackPhoto;
  photoNumber: number;
  index: number;
  total: number;
  onSendToBack: () => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-110, 110], [7, -7]);
  const rotateY = useTransform(x, [-110, 110], [-7, 7]);
  const isTop = index === 0;
  const dragged = useRef(false);

  return (
    <motion.button
      type="button"
      className="life-photo-stack__card"
      style={{ x, y, rotateX, rotateY, zIndex: total - index }}
      animate={{
        rotateZ: (index % 2 ? 1 : -1) * Math.min(5, index * 2.1),
        scale: 1 - index * .035,
        translateY: index * 5,
      }}
      transition={{ type: "spring", stiffness: 270, damping: 22 }}
      drag={isTop}
      dragElastic={.58}
      dragConstraints={{ top: 0, right: 0, bottom: 0, left: 0 }}
      onDragStart={() => { dragged.current = true; }}
      onDragEnd={(_, info) => {
        if (Math.hypot(info.offset.x, info.offset.y) > 80) onSendToBack();
        window.setTimeout(() => { dragged.current = false; }, 0);
      }}
      onClick={() => { if (isTop && !dragged.current) onSendToBack(); }}
      aria-label={isTop ? `下一张照片：${photo.alt}` : photo.alt}
      tabIndex={isTop ? 0 : -1}
    >
      <img src={photo.src} alt={photo.alt} draggable={false} />
      <span aria-hidden="true">{String(photoNumber).padStart(2, "0")}</span>
    </motion.button>
  );
}

export function PhotoStack({ photos }: { photos: StackPhoto[] }) {
  const [ordered, setOrdered] = useState(photos);

  useEffect(() => setOrdered(photos), [photos]);

  const sendToBack = () => setOrdered((current) => current.length > 1 ? [...current.slice(1), current[0]] : current);

  return (
    <div className="life-photo-stack" aria-label="照片堆叠；拖走或点击最上方照片查看下一张">
      {ordered.map((photo, index) => (
        <StackCard
          key={photo.src}
          photo={photo}
          photoNumber={photos.findIndex((candidate) => candidate.src === photo.src) + 1}
          index={index}
          total={ordered.length}
          onSendToBack={sendToBack}
        />
      ))}
    </div>
  );
}
