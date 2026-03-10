import { ChipItem } from "./ChipItem";

interface ChipListProps {
  chips?: { label: string }[];
  maxChips?: number;
  maxTextLength?: number;
}

interface ChipProps {
  label: string;
}

export const ChipList = ({ chips, maxChips, maxTextLength }: ChipListProps) => {
  const chipsLength = (chips || [])?.length;
  return (
    <div>
      {(chips || [])?.map((chip, index) => {
        if (index <= (maxChips || chipsLength)) {
          return <ChipItem chip={chip} index={index} maxTextLength={maxTextLength/>;
        } else {
          return (
            <aside index={index} data-testid="exceeding-text">
              {chipsLength - (maxChips || chipsLength)} more items
            </aside>
          );
        }
      })}
    </div>
  );
};

const sampleChips: ChipProps[] = [
  { label: "123456789" },
  { label: "123456" },
  { label: "1234567" },
  { label: "12345678" },
  { label: "12345" },
];

// used in the preview tab, don't remove this
//(you can add and change the parameters to test different cases)

export default function App() {
  return <ChipList maxChips={3} maxTextLength={6} chips={sampleChips} />;
  // return <ChipList maxChips={3} chips={sampleChips} />;
  // return <ChipList />;
  // return <ChipList maxTextLength={6} chips={sampleChips} />;
}
