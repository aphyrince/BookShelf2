'use client';

import { create } from 'zustand';

export type MODALMODE = 'LOGIN' | 'NONE' | 'CATEGORY' | 'ADD' | 'DETAIL';

interface ModalState {
    activeModal: MODALMODE;
    currentBook: BookDTO | null;
    prevBook: BookDTO | null;
}

export const useModal = create<ModalState>()(() => ({
    activeModal: 'NONE',
    currentBook: null,
    prevBook: null,
}));

export function setModalMode(mode: MODALMODE) {
    useModal.setState({ activeModal: mode });
}

export function setPrevBook(book: BookDTO | null) {
    useModal.setState({ prevBook: book });
}

export function setCurrentBook(book: BookDTO | null) {
    useModal.setState({ currentBook: book });
}
