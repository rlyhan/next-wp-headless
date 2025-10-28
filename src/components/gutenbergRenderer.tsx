import { parse } from "@wordpress/block-serialization-default-parser";
import { BLOCK_COMPONENTS } from "@/components/blocks";

export function GutenbergRenderer({ content }: { content: string }) {
  const blocks = parse(content);

  return (
    <>
      {blocks.map((block, i) => {
        const Component = BLOCK_COMPONENTS[block.name];
        const attrs = block.attributesJSON
          ? JSON.parse(block.attributesJSON)
          : {};

        if (Component) return <Component key={i} {...attrs} />;

        return (
          <div key={i} dangerouslySetInnerHTML={{ __html: block.innerHTML }} />
        );
      })}
    </>
  );
}
