import {
    useMutation,
    useQuery,
    useQueryClient,
} from '@tanstack/react-query'
import {
    addSeatReport,
    addStationAlert,
    deleteSeatReport,
    deleteStationAlert,
    getActiveSeatReports,
    getMyStationAlerts,
    getSeatReportsByLine,
    SEAT_REPORT_TTL_MINUTES,
    type CreateSeatReportInput,
} from './firebase.api'
import type { SeatReport, StationAlert } from './types'

export const useSeatReports = (lineId: number) => {
    return useQuery({
        queryKey: ['seatReports', lineId],
        queryFn: () => getSeatReportsByLine(lineId),
        enabled: Number.isFinite(lineId),
        refetchInterval: 1000 * 60,
    })
}

export const useActiveSeatReports = () => {
    return useQuery({
        queryKey: ['seatReports', 'active'],
        queryFn: getActiveSeatReports,
        refetchInterval: 1000 * 60,
    })
}

export const useAddSeatReport = (lineId: number) => {
    const qc = useQueryClient()

    return useMutation({
        mutationFn: (data: CreateSeatReportInput) => addSeatReport(data),

        onMutate: async (newReport) => {
            await qc.cancelQueries({ queryKey: ['seatReports', lineId] })

            const prev = qc.getQueryData<SeatReport[]>(['seatReports', lineId])

            qc.setQueryData<SeatReport[]>(['seatReports', lineId], (old = []) => [
                {
                    id: `temp-${Date.now()}`,
                    ...newReport,
                    expiresAt: new Date(Date.now() + SEAT_REPORT_TTL_MINUTES * 60 * 1000),
                },
                ...old,
            ])

            return { prev }
        },

        onError: (_, __, ctx) => {
            qc.setQueryData(['seatReports', lineId], ctx?.prev)
        },

        onSettled: () => {
            qc.invalidateQueries({ queryKey: ['seatReports', lineId] })
            qc.invalidateQueries({ queryKey: ['seatReports', 'active'] })
        },
    })
}

export const useDeleteSeatReport = (lineId: number) => {
    const qc = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => deleteSeatReport(id),

        onMutate: async (id) => {
            await qc.cancelQueries({ queryKey: ['seatReports', lineId] })

            const prev = qc.getQueryData<SeatReport[]>(['seatReports', lineId])

            qc.setQueryData<SeatReport[]>(['seatReports', lineId], (old = []) =>
                old.filter((report) => report.id !== id)
            )

            return { prev }
        },

        onError: (_, __, ctx) => {
            qc.setQueryData(['seatReports', lineId], ctx?.prev)
        },

        onSettled: () => {
            qc.invalidateQueries({ queryKey: ['seatReports', lineId] })
            qc.invalidateQueries({ queryKey: ['seatReports', 'active'] })
        },
    })
}

export const useMyStationAlerts = (userId?: string) => {
    return useQuery({
        queryKey: ['stationAlerts', userId],
        queryFn: () => getMyStationAlerts(userId ?? ''),
        enabled: Boolean(userId),
    })
}

export const useAddStationAlert = (userId?: string) => {
    const qc = useQueryClient()

    return useMutation({
        mutationFn: (data: { stationName: string; lineId?: number }) =>
            addStationAlert(userId ?? '', data.stationName, data.lineId),

        onMutate: async (newAlert) => {
            await qc.cancelQueries({ queryKey: ['stationAlerts', userId] })

            const prev = qc.getQueryData<StationAlert[]>(['stationAlerts', userId])

            qc.setQueryData<StationAlert[]>(['stationAlerts', userId], (old = []) => [
                {
                    id: `temp-${Date.now()}`,
                    userId: userId ?? '',
                    ...newAlert,
                },
                ...old,
            ])

            return { prev }
        },

        onError: (_, __, ctx) => {
            qc.setQueryData(['stationAlerts', userId], ctx?.prev)
        },

        onSettled: () => {
            qc.invalidateQueries({ queryKey: ['stationAlerts', userId] })
        },
    })
}

export const useDeleteStationAlert = (userId?: string) => {
    const qc = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => deleteStationAlert(id),

        onMutate: async (id) => {
            await qc.cancelQueries({ queryKey: ['stationAlerts', userId] })

            const prev = qc.getQueryData<StationAlert[]>(['stationAlerts', userId])

            qc.setQueryData<StationAlert[]>(['stationAlerts', userId], (old = []) =>
                old.filter((alert) => alert.id !== id)
            )

            return { prev }
        },

        onError: (_, __, ctx) => {
            qc.setQueryData(['stationAlerts', userId], ctx?.prev)
        },

        onSettled: () => {
            qc.invalidateQueries({ queryKey: ['stationAlerts', userId] })
        },
    })
}
