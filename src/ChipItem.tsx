const ELLIPSIS = "\u2026";

interface ChipListProps {
  chip: { label: string };
  index: number;
  maxTextLength: number;
}

export const ChipItem = ({ chip, index, maxTextLength }: ChipListProps) => {
  return (
    <section style={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <div
        style={{
          border: "1px solid #bbbbbb",
          padding: "4px",
          borderRadius: "8px",
        }}
        data-testid={`chip-${index}`} // use index of each item here
        key={index}
      >
        {`${chip?.label?.slice(0, maxTextLength)} ${ELLIPSIS}`}{" "}
      </div>
    </section>
  );
};
