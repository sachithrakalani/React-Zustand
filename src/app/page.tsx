"use client"

import { useEffect } from "react";
import { useCounterStore } from "../store/store";

const setCount = () => {
  useCounterStore.setState({ count: 1 });
};

const App = () => {
  const count = useCounterStore((state: { count: any; }) => state.count);

  return <OtherComponent count={count} />;
};

const OtherComponent = ({ count }: { count: number }) => {
  const incrementAsync = useCounterStore((state: { incrementAsync: any; }) => state.incrementAsync);
  const decrement = useCounterStore((state: { decrement: any; }) => state.decrement);

  useEffect(() => {
    setCount();
  }, []);

  return (
    <div>
      {count}
      <div>
        <button onClick={incrementAsync}>IncrementAsync</button>
        <button onClick={decrement}>Decrement</button>
      </div>
    </div>
  );
};

export default App;