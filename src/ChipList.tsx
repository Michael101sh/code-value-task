import styled from "styled-components";
import { ChipItem } from "./ChipItem";

const ChipListContainer = styled.div`
  align-items: center;
  background: #0096ff;
  display: flex;
  gap: 8px;
  justify-content: center;
  height: 40px;
  padding: 10px;
  width: 100%;
`;

const AsideContainer = styled.aside`
  color: white;
`;

interface ChipListProps {
  chips?: { label: string }[];
  maxChips?: number;
  maxTextLength?: number;
}

// interface ChipProps {
//   label: string;
// }

export const ChipList = ({ chips, maxChips, maxTextLength }: ChipListProps) => {
  const chipsLength = (chips || [])?.length;
  return (
    <ChipListContainer>
      {(chips || [])?.map((chip, index) => {
        if (index < (maxChips || chipsLength)) {
          return (
            <ChipItem
              chip={chip}
              key={index}
              index={index}
              maxTextLength={maxTextLength || chip.label.length}
            />
          );
        }
      })}
      <div>
        <AsideContainer data-testid="exceeding-text">
          {chipsLength - (maxChips || chipsLength)} more items
        </AsideContainer>
      </div>
    </ChipListContainer>
  );
};
