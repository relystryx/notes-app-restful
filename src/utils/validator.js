export const TITLE_MIN_LENGTH = 3;
export const BODY_MIN_LENGTH = 5;

function validateField(value, minLength, label) {
  const trimmed = value.trim();

  if (trimmed.length === 0) {
    return { valid: false, message: `${label} tidak boleh kosong.` };
  }

  if (trimmed.length < minLength) {
    return { valid: false, message: `${label} minimal ${minLength} karakter.` };
  }

  return { valid: true, message: '' };
}

export function validateTitle(value) {
  return validateField(value, TITLE_MIN_LENGTH, 'Judul');
}

export function validateBody(value) {
  return validateField(value, BODY_MIN_LENGTH, 'Isi catatan');
}
