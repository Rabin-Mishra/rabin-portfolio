import { parseDescription } from "@/lib/descriptionBlocks";

export function PlainTextDescription({ text }: { text: string }) {
  return (
    <div className="space-y-3 text-textMuted leading-relaxed max-w-3xl">
      {parseDescription(text).map((block, index) =>
        block.type === "list" ? (
          <ul key={index} className="list-disc space-y-2 pl-5 marker:text-primary">
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        ) : (
          <p key={index} className="whitespace-pre-line">
            {block.text}
          </p>
        )
      )}
    </div>
  );
}
