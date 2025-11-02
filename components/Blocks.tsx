import React from "react";
import { Block } from "./Block";

export interface BlocksProps {
  blocks: string[];
}

export const Blocks: React.FC<BlocksProps> = ({ blocks }) => {
  return (
    <main>
      {blocks.map((block, key) => (
        <Block key={key} block={block}></Block>
      ))}
    </main>
  );
};
