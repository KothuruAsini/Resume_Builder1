// Web Crypto based password hashing (PBKDF2 + SHA-256)
const enc = (s) => new TextEncoder().encode(s);

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToArrayBuffer(b64) {
  const binary = atob(b64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export async function hashPassword(password, iterations = 100000) {
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const derivedBits = await window.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations,
      hash: 'SHA-256'
    },
    keyMaterial,
    256
  );
  const hashB64 = arrayBufferToBase64(derivedBits);
  const saltB64 = arrayBufferToBase64(salt.buffer);
  return `${iterations}:${saltB64}:${hashB64}`;
}

export async function verifyPassword(password, stored) {
  try {
    const [iterStr, saltB64, hashB64] = stored.split(':');
    const iterations = parseInt(iterStr, 10);
    const salt = new Uint8Array(base64ToArrayBuffer(saltB64));
    const keyMaterial = await window.crypto.subtle.importKey(
      'raw',
      enc(password),
      { name: 'PBKDF2' },
      false,
      ['deriveBits']
    );
    const derivedBits = await window.crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: salt,
        iterations,
        hash: 'SHA-256'
      },
      keyMaterial,
      256
    );
    const candidateB64 = arrayBufferToBase64(derivedBits);
    // constant-time comparison
    if (candidateB64.length !== hashB64.length) return false;
    let diff = 0;
    for (let i = 0; i < candidateB64.length; i++) {
      diff |= candidateB64.charCodeAt(i) ^ hashB64.charCodeAt(i);
    }
    return diff === 0;
  } catch (e) {
    return false;
  }
}
