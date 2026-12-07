import { create } from 'zustand'

type CounterState = {
  count: number
  increase: () => void
  increaseBy: (value) => void
  decrease: () => void
  decreaseBy: (value) => void
}

const counterStore = create<CounterState>((set) => ({
  count: 1,
  increase: () => set((state) => ({ count: state.count + 1 })),
  increaseBy: (value) => set((state) => ({ count: state.count + value })),
  decrease: () => set((state) => ({ count: state.count - 1 })),
  decreaseBy: (value) => set((state) => ({ count: state.count - value })),
}))

export default counterStore
