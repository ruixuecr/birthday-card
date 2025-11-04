import React from "react";

interface DraggableCardBodyProps {
  className?: string;
  children?: React.ReactNode;
}

interface DraggableCardContainerProps {
  className?: string;
  children?: React.ReactNode;
}

export const DraggableCardBody: React.FC<DraggableCardBodyProps>;
export const DraggableCardContainer: React.FC<DraggableCardContainerProps>;
