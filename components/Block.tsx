import React from "react";
import { Foo } from "./Foo";
import { Bar } from "./Bar";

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
