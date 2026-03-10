import { ChipList } from "./ChipList";

interface ChipProps {
  label: string;
}

function App() {
  const sampleChips: ChipProps[] = [
    { label: "123456789" },
    { label: "123456" },
    { label: "1234567" },
    { label: "12345678" },
    { label: "12345" },
  ];

  return (
    <>
      <ChipList maxChips={3} maxTextLength={6} chips={sampleChips} />
    </>
  );
}

export default App;
