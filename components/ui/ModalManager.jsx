'use client';
import { useModal } from '@/lib/modal-context';
import { AskModal, BookModal } from './Modal';

export default function ModalManager() {
  const { askOpen, bookOpen, closeAsk, closeBook } = useModal();
  return (
    <>
      {askOpen  && <AskModal  onClose={closeAsk}  />}
      {bookOpen && <BookModal onClose={closeBook} />}
    </>
  );
}
