// Validation utilities
// Updated export
export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Updated export

export function validatePhone(phone: string): boolean {
  return /^\+?[\d\s-()]+$/.test(phone);
}


// Updated: 2025-11-24
