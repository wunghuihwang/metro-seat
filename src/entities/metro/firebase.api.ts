import { db } from '@/shared/firebase/firestore'
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    query,
    serverTimestamp,
    Timestamp,
    where,
} from 'firebase/firestore'
import type { SeatReport, StationAlert } from './types'

export const SEAT_REPORT_TTL_MINUTES = 10

export type CreateSeatReportInput = Omit<SeatReport, 'id' | 'createdAt' | 'expiresAt'>

const isActiveSeatReport = (report: SeatReport) => {
    if (!report.expiresAt) return true

    const expiresAt =
        report.expiresAt instanceof Date
            ? report.expiresAt
            : report.expiresAt.toDate()

    return expiresAt.getTime() > Date.now()
}

const toSeatReport = (snapshotDoc: { id: string; data: () => object }) => ({
    id: snapshotDoc.id,
    ...snapshotDoc.data(),
}) as SeatReport

export const addSeatReport = async (input: CreateSeatReportInput) => {
    const expiresAt = Timestamp.fromDate(
        new Date(Date.now() + SEAT_REPORT_TTL_MINUTES * 60 * 1000)
    )

    return await addDoc(collection(db, 'seatReports'), {
        ...input,
        createdAt: serverTimestamp(),
        expiresAt,
    })
}

export const deleteSeatReport = async (id: string) => {
    await deleteDoc(doc(db, 'seatReports', id))
}

export const getSeatReportsByLine = async (lineId: number) => {
    const q = query(
        collection(db, 'seatReports'),
        where('lineId', '==', lineId)
    )

    const snap = await getDocs(q)

    return snap.docs
        .map(toSeatReport)
        .filter(isActiveSeatReport)
}

export const getActiveSeatReports = async () => {
    const snap = await getDocs(collection(db, 'seatReports'))

    return snap.docs
        .map(toSeatReport)
        .filter(isActiveSeatReport)
}

export const addStationAlert = async (
    userId: string,
    stationName: string,
    lineId?: number
) => {
    return await addDoc(collection(db, 'stationAlerts'), {
        userId,
        stationName,
        lineId: lineId ?? null,
        createdAt: serverTimestamp(),
    })
}

export const deleteStationAlert = async (id: string) => {
    await deleteDoc(doc(db, 'stationAlerts', id))
}

export const getMyStationAlerts = async (userId: string) => {
    const q = query(
        collection(db, 'stationAlerts'),
        where('userId', '==', userId)
    )

    const snap = await getDocs(q)

    return snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as StationAlert[]
}
