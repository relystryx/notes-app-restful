import Swal from 'sweetalert2';

const BRAND_COLOR = '#6366f1';

const toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
});

export function showSuccess(message) {
  return toast.fire({ icon: 'success', title: message });
}

export function showError(message) {
  return Swal.fire({
    icon: 'error',
    title: 'Terjadi Kesalahan',
    text: message,
    confirmButtonColor: BRAND_COLOR,
  });
}

export async function confirmDelete() {
  const result = await Swal.fire({
    icon: 'warning',
    title: 'Hapus catatan ini?',
    text: 'Catatan yang dihapus tidak dapat dikembalikan.',
    showCancelButton: true,
    confirmButtonText: 'Ya, hapus',
    cancelButtonText: 'Batal',
    confirmButtonColor: '#dc2626',
    cancelButtonColor: '#64748b',
  });

  return result.isConfirmed;
}
