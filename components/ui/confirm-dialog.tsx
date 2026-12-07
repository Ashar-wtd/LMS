"use client";

import { Modal } from "@/components/ui/modal";
import { PillButton } from "@/components/ui/pill-button";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  /** Text of the button that goes ahead, e.g. "Delete". */
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Asks the user to confirm an action that cannot be undone. */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <p className="text-xs text-neutral-700">{message}</p>
      <div className="mt-4 flex justify-end gap-1.5">
        <PillButton onClick={onConfirm}>{confirmLabel}</PillButton>
        <PillButton onClick={onCancel}>Cancel</PillButton>
      </div>
    </Modal>
  );
}
