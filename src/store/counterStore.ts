import { create } from "zustand";

interface CounterState {
  count: number;
  increment: (value:number) => void;
  decrement: (value:number) => void;
  multiply: (value:number) => void;
}

export const useCounterStore = create<CounterState>()((set, get) => ({
  count: 5,
  increment: (value:number) => set((state)=> ({count: state.count + value})),
  decrement: (value:number) => set((state)=> ({count: state.count - value})),
  multiply: (value:number) => {
    const { count } = get();
    set({ count: count * value });
  }
}));
