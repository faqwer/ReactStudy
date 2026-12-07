import { create } from 'zustand'

type phoneBookState = {
  phoneBook: { id: number; name: string; phoneNumber: string }[]
  addContact: (name: string, phoneNumber: string) => void
}

const phoneBookStore = create<phoneBookState>((set) => ({
  phoneBook: [],
  addContact: (name, phoneNumber) =>
    set((state) => ({
      phoneBook: [...state.phoneBook, { id: Date.now(), name, phoneNumber }],
    })),
}))

export default phoneBookStore
