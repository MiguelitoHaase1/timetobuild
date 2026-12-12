import { createContext, useContext } from 'react'

/** Opens the booking pop-up. `from` says which button was used, for the analytics. */
export const BookingContext = createContext<(from: string) => void>(() => {})

export const useBooking = () => useContext(BookingContext)
