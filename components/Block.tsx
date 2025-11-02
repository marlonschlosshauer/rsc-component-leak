"use client";

import dynamic from "next/dynamic";
import React from "react";

const Foo = dynamic(() => import("./Foo").then((mod) => mod.Foo));
const Bar = dynamic(() => import("./Bar").then((mod) => mod.Bar));

export interface BlockProps {
  block: string;
}

export const Block: React.FC<BlockProps> = ({ block }) => {
  switch (block) {
    case "foo":
      return <Foo />;
    case "bar":
      return <Bar />;
  }
};
