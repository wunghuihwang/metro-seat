import type { Timestamp } from 'firebase/firestore'

export type FirestoreDate = Timestamp | Date | null

export type SeatReport = {
    id: string
    userId: string
    lineId: number
    direction: string
    carNumber: string
    seatPosition: string
    exitStation: string
    note?: string
    createdAt?: FirestoreDate
    expiresAt?: FirestoreDate
}

export type StationAlert = {
    id: string
    userId: string
    stationName: string
    lineId?: number | null
    createdAt?: FirestoreDate
}
