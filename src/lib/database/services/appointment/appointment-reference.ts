import { randomInt } from "node:crypto"

// No I, L, O, 0 or 1: the reference gets read aloud and typed from memory
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"

const chunk = () =>
  Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("")

// e.g. APT-K7F9-Q2MX
export const generateAppointmentReference = () => `APT-${chunk()}-${chunk()}`
