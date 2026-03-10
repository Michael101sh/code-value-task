import styled from "styled-components";

const ELLIPSIS = "\u2026";

const ChipItemContainer = styled.section`
  align-items: center;
  color: white;
  display: flex;
  height: 30px;
`;

interface ChipListProps {
  chip: { label: string };
  index: number;
  maxTextLength: number;
}

export const ChipItem = ({ chip, index, maxTextLength }: ChipListProps) => {
  return (
    <ChipItemContainer>
      <div
        style={{
          border: "1px solid #bbbbbb",
          padding: "4px",
          borderRadius: "8px",
        }}
        data-testid={`chip-${index}`} // use index of each item here
      >
        {`${chip?.label?.slice(0, maxTextLength)} ${ELLIPSIS}`}
      </div>
    </ChipItemContainer>
  );
};
