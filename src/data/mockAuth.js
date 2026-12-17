/*
  A tiny fake backend so every screen in the design can be reached.
  Nothing is sent anywhere; swap these for real API calls later.

  Demo values:
  - Existing account: aanya@example.com / password: Creator@123
  - Any other email creates a new account
  - OTP code: 123456 (anything else shows the error state)
  - Username "aanya" is taken
*/

const EXISTING_EMAILS = ['aanya@example.com']
const CORRECT_PASSWORD = 'Creator@123'
const CORRECT_OTP = '123456'
const TAKEN_USERNAMES = ['aanya']

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

export const isValidPhone = (phone) => phone.replace(/\D/g, '').length >= 10

// 8+ characters with a letter, a number and a symbol
export const isStrongPassword = (pw) =>
  pw.length >= 8 && /[a-z]/i.test(pw) && /\d/.test(pw) && /[^a-z0-9]/i.test(pw)

export const accountExists = (email) => EXISTING_EMAILS.includes(email.trim().toLowerCase())

export const checkPassword = (pw) => pw === CORRECT_PASSWORD

export const checkOtp = (code) => code === CORRECT_OTP

export const isUsernameTaken = (username) => TAKEN_USERNAMES.includes(username.trim().toLowerCase())

export function suggestUsernames(first, last) {
  const f = first.trim().toLowerCase()
  const l = last.trim().toLowerCase()
  if (!f) return []
  return [l ? `${f}.${l}` : `${f}.creator`, l ? `${f}_${l[0]}` : `${f}_1`, `its${f}`]
}
