// PREVIEW STUB — replace with your real AES/RSA logic.
// Only here so the styling can be seen working end-to-end.

function encryptMessage() {
  const msg = document.getElementById('message').value;
  if (!msg) return;
  const fakeCipher = btoa(unescape(encodeURIComponent(msg))).split('').reverse().join('');
  document.getElementById('encryptedMessage').value = fakeCipher.match(/.{1,4}/g).join(' ');
  document.getElementById('encryptedKey').value =
    Array.from({ length: 8 }, () => Math.random().toString(16).slice(2, 10)).join('').toUpperCase();
}

function decryptMessage() {
  const cipher = document.getElementById('encryptedMessage').value.replace(/\s/g, '');
  if (!cipher) return;
  try {
    const original = decodeURIComponent(escape(atob(cipher.split('').reverse().join(''))));
    document.getElementById('decryptedMessage').value = original;
  } catch (e) {
    document.getElementById('decryptedMessage').value = '';
  }
}