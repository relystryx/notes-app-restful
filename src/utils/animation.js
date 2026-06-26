// Pembungkus anime.js agar pemakaian library terisolasi di satu tempat.
import anime from 'animejs';

// Animasi kemunculan kartu dengan efek stagger, dipanggil tiap daftar dirender.
export function animateCardsIn(elements) {
  if (!elements || elements.length === 0) return;

  anime({
    targets: elements,
    translateY: [16, 0],
    opacity: [0, 1],
    duration: 420,
    delay: anime.stagger(60),
    easing: 'easeOutCubic',
  });
}

// Animasi keluar saat kartu dihapus/diarsipkan; mengembalikan Promise agar
// pemanggil bisa menunggu animasi selesai sebelum memuat ulang daftar.
export function animateRemove(element) {
  if (!element) return Promise.resolve();

  return anime({
    targets: element,
    translateY: [0, -12],
    opacity: [1, 0],
    scale: [1, 0.96],
    duration: 280,
    easing: 'easeInCubic',
  }).finished;
}
