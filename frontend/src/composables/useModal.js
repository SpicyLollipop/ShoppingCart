import { ref } from 'vue';

/**
 * Composable for managing modal state and actions
 * Follows Single Responsibility Principle - handles only modal state management
 */
export function useModal() {
  const isOpen = ref(false);
  const modalConfig = ref({
    title: 'Notification',
    message: '',
    type: 'alert',
    variant: 'info',
    confirmText: 'OK',
    cancelText: 'Cancel',
  });

  const resolvePromise = ref(null);
  const rejectPromise = ref(null);

  /**
   * Open modal with alert configuration
   */
  const showAlert = ({ title, message, variant = 'info', confirmText = 'OK' }) => {
    modalConfig.value = {
      title,
      message,
      type: 'alert',
      variant,
      confirmText,
      cancelText: 'Cancel',
    };
    isOpen.value = true;

    return new Promise((resolve) => {
      resolvePromise.value = resolve;
    });
  };

  /**
   * Open modal with confirmation dialog
   */
  const showConfirm = ({
    title,
    message,
    variant = 'warning',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
  }) => {
    modalConfig.value = {
      title,
      message,
      type: 'confirm',
      variant,
      confirmText,
      cancelText,
    };
    isOpen.value = true;

    return new Promise((resolve, reject) => {
      resolvePromise.value = resolve;
      rejectPromise.value = reject;
    });
  };

  /**
   * Handle modal confirmation
   */
  const handleConfirm = () => {
    if (resolvePromise.value) {
      resolvePromise.value(true);
      resolvePromise.value = null;
    }
    isOpen.value = false;
  };

  /**
   * Handle modal cancellation
   */
  const handleCancel = () => {
    if (rejectPromise.value) {
      rejectPromise.value(false);
      rejectPromise.value = null;
    }
    isOpen.value = false;
  };

  /**
   * Close modal
   */
  const closeModal = () => {
    if (modalConfig.value.type === 'confirm' && rejectPromise.value) {
      rejectPromise.value(false);
      rejectPromise.value = null;
    } else if (resolvePromise.value) {
      resolvePromise.value(true);
      resolvePromise.value = null;
    }
    isOpen.value = false;
  };

  return {
    isOpen,
    modalConfig,
    showAlert,
    showConfirm,
    handleConfirm,
    handleCancel,
    closeModal,
  };
}
