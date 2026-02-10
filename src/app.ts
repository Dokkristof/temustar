/*
File: app.ts
Author: Doktor Kristóf Márk
Copyright: 2026, Doktor Kristóf Márk
Group: szit
Date: 2026-02-03
Github: https://github.com/dokkristof/
Licenc: MIT
*/

import { calculateVolume } from './rectangle'

const doc = {
  asideInput: document.querySelector('#aside') as HTMLInputElement,
  bsideInput: document.querySelector('#bside') as HTMLInputElement,
  csideInput: document.querySelector('#cside') as HTMLInputElement,
  calculateButton: document.querySelector('#calculateButton') as HTMLButtonElement,
  volumeInput: document.querySelector('#volume') as HTMLInputElement
}

doc.calculateButton.addEventListener('click', () => {
  const aside = Number(doc.asideInput.value)
  const bside = Number(doc.bsideInput.value)
  const cside = Number(doc.csideInput.value)
  const s = (aside + bside + cside) / 2
  const volume = calculateVolume(aside, bside, cside)
  doc.volumeInput.value = String(volume)
})
