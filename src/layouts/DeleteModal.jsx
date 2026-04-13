import { Modal } from "../components/Modal";
import { AlertButton, PrimaryButton } from "../components/Button";
import { CardHeaderButton } from "../components/style/Card_styled";

/**
 * Common Delete Modal
 *
 * Props:
 * - open: boolean
 * - setOpen: (boolean) => void
 * - onConfirm: () => Promise<void> | void
 * - title: string (default: "Confirm")
 * - message: string (optional override)
 * - itemName: string (optional, shown in default message)
 * - itemId: string|number (optional, shown in default message)
 * - loading: boolean (optional)
 */
export default function DeleteModal({
  open,
  setOpen = () => {},
  onConfirm,
  title = "Confirm",
  message,
  itemName,
  itemId,
  loading = false,
}) {
  const defaultMsg = itemName
    ? `Are you sure you want to delete?`
    : "Are you sure you want to delete the selected information?";

  return (
    <Modal
      md={4}
      sm={6}
      xs={10}
      title={title}
      open={open}
      onClose={() => setOpen(false)}
      outsideclick
    >
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <span className="material-icons" style={{ fontSize: 32, color: "#ef4444" }}>
          delete
        </span>
        <div style={{ lineHeight: 1.5 }}>{message || defaultMsg}</div>
      </div>

      <CardHeaderButton top="12px">
        <AlertButton type="button" onClick={() => setOpen(false)} disabled={loading}>
          No
        </AlertButton>
        <PrimaryButton
          type="button"
          disabled={loading}
          onClick={onConfirm}
        >
          {loading ? "Loading" : "Yes"}
        </PrimaryButton>
      </CardHeaderButton>
    </Modal>
  );
}

