// Remembers (in this browser) whether the creator has saved their hours yet.
const KEY = 'bookings-set-up'

export const isBookingsSetUp = () => localStorage.getItem(KEY) === 'yes'
export const markBookingsSetUp = () => localStorage.setItem(KEY, 'yes')
