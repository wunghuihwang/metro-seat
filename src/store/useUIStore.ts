import { create } from 'zustand'

type UIState = {
    isLoginModalOpen: boolean
    selectedLineId: number | null
    openLogin: () => void
    closeLogin: () => void
    setLineId: (id: number) => void
}

export const useUIStore = create<UIState>((set) => ({
    isLoginModalOpen: false,
    selectedLineId: null,
    openLogin: () => set({ isLoginModalOpen: true }),
    closeLogin: () => set({ isLoginModalOpen: false }),
    setLineId: (id) => set({ selectedLineId: id }),
}))
