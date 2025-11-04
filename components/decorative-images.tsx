"use client";
import React from "react";
import { DraggableCardBody } from "@/components/ui/draggable-card";

// 定义装饰图片数组
const decorativeImages = [
  { id: 1, src: "/芝麻香.png", alt: "芝麻香", position: "top-20 left-10" },
  { id: 2, src: "/学姐.png", alt: "学姐", position: "top-40 right-20" },
  { id: 3, src: "/夏虫.png", alt: "夏虫", position: "bottom-20 left-20" },
  {
    id: 4,
    src: "/麻花香2.png",
    alt: "麻花香2",
    position: "bottom-40 right-10",
  },
  { id: 5, src: "/白香草2.png", alt: "白香草2", position: "top-1/3 left-5" },
  { id: 6, src: "/白香草.png", alt: "白香草", position: "top-1/4 right-5" },
  { id: 7, src: "/爱依.png", alt: "爱依", position: "bottom-1/3 right-1/4" },
];

export function DecorativeImages() {
  return (
    <>
      {decorativeImages.map((image) => (
        <div
          key={image.id}
          className={`absolute ${image.position} hidden md:block`}
        >
          {/* 直接使用 DraggableCardBody 作为交互容器，去掉外层的 DraggableCardContainer */}
          <DraggableCardBody>
            <img
              src={image.src}
              alt={image.alt}
              className="w-48 h-48 object-cover rounded-xl shadow-lg"
            />
          </DraggableCardBody>
        </div>
      ))}
    </>
  );
}
