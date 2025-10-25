import "./App.css";
import { Button } from "./components/button";
import SegmentForm from "./components/SegmentForm";
import { useToggle } from "./hooks/useToggle";

function App() {
  const [isOpen, toggle] = useToggle(false);
  return (
    <>
      <Button onClick={toggle}>Save Segment</Button>
      {isOpen && <SegmentForm />}
    </>
  );
}

export default App;
