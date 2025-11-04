import React from "react";
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";

export default function DraggableCardDemo() {
  const items = [
    {
      title: "爱依",
      image: "/爱依.png",
      className: "absolute top-10 left-[20%] rotate-[-5deg]",
    },
    {
      title: "白香草",
      image: "/白香草.png",
      className: "absolute top-40 left-[25%] rotate-[-7deg]",
    },
    {
      title: "白香草2",
      image: "/白香草2.png",
      className: "absolute top-5 left-[40%] rotate-[8deg]",
    },
    {
      title: "麻花香2",
      image: "/麻花香2.png",
      className: "absolute top-32 left-[55%] rotate-[10deg]",
    },
    {
      title: "夏虫",
      image: "/夏虫.png",
      className: "absolute top-20 right-[35%] rotate-[2deg]",
    },
    {
      title: "学姐",
      image: "/学姐.png",
      className: "absolute top-24 left-[45%] rotate-[-7deg]",
    },
    {
      title: "芝麻香",
      image: "/芝麻香.png",
      className: "absolute top-8 left-[30%] rotate-[4deg]",
    },
  ];
  return (
    <DraggableCardContainer className="fixed inset-0 pointer-events-none">
      {items.map((item) => (
        <DraggableCardBody className={`${item.className} pointer-events-auto`}>
          <img
            src={item.image}
            alt={item.title}
            className="pointer-events-none relative z-10 h-80 w-80 object-cover"
          />
          <h3 className="mt-4 text-center text-2xl font-bold text-neutral-700 dark:text-neutral-300">
            {item.title}
          </h3>
        </DraggableCardBody>
      ))}
    </DraggableCardContainer>
  );
}
