'use client'

import {
    useActiveSeatReports,
    useDeleteStationAlert,
    useMyStationAlerts,
} from '@/entities/metro/queries'
import type { FirestoreDate, SeatReport, StationAlert } from '@/entities/metro/types'
import { useAuthStore } from '@/store/useAuthStore'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const lineNames: Record<number, string> = {
    1: '1호선',
    2: '2호선',
    3: '3호선',
    4: '4호선',
    5: '5호선',
    6: '6호선',
    7: '7호선',
    8: '8호선',
    9: '9호선',
    10: '신분당선',
}

const toDate = (value?: FirestoreDate) => {
    if (!value) return null
    return value instanceof Date ? value : value.toDate()
}

const getMinutesLeft = (value?: FirestoreDate) => {
    const expiresAt = toDate(value)
    if (!expiresAt) return null

    return Math.max(0, Math.ceil((expiresAt.getTime() - Date.now()) / 60000))
}

const getAlertMatches = (alert: StationAlert, reports: SeatReport[]) => {
    return reports.filter((report) => {
        const sameStation = report.exitStation.trim() === alert.stationName.trim()
        const sameLine = !alert.lineId || report.lineId === alert.lineId

        return sameStation && sameLine
    })
}

export default function NotificationsPage() {
    const router = useRouter()
    const { user, loading } = useAuthStore()
    const { data: alerts = [] } = useMyStationAlerts(user?.uid)
    const { data: reports = [] } = useActiveSeatReports()
    const { mutate: deleteAlert } = useDeleteStationAlert(user?.uid)

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login')
        }
    }, [loading, router, user])

    if (loading) {
        return (
            <main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-50 px-6 py-8">
                <div className="mx-auto max-w-5xl rounded-2xl bg-white p-8 text-center text-gray-500 shadow-sm">
                    알림을 불러오는 중입니다.
                </div>
            </main>
        )
    }

    if (!user) return null

    const matchedReportCount = alerts.reduce(
        (total, alert) => total + getAlertMatches(alert, reports).length,
        0
    )

    return (
        <main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-50 px-6 py-8">
            <div className="mx-auto max-w-5xl space-y-6">
                <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-blue-600">내 역 알림</p>
                    <h1 className="mt-2 text-2xl font-bold text-gray-900">
                        저장한 역의 빈자리 제보를 모아봤어요
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        활성 제보는 10분 동안만 표시됩니다. 오래된 정보는 자동으로 목록에서 빠집니다.
                    </p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl bg-blue-50 px-4 py-3">
                            <p className="text-xs font-medium text-blue-600">저장한 역</p>
                            <p className="mt-1 text-xl font-bold text-blue-950">{alerts.length}개</p>
                        </div>
                        <div className="rounded-xl bg-indigo-50 px-4 py-3">
                            <p className="text-xs font-medium text-indigo-600">지금 매칭된 제보</p>
                            <p className="mt-1 text-xl font-bold text-indigo-950">{matchedReportCount}개</p>
                        </div>
                    </div>
                </section>

                {alerts.length === 0 ? (
                    <section className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
                        <p className="font-semibold text-gray-900">아직 저장한 역이 없습니다.</p>
                        <p className="mt-2 text-sm text-gray-500">
                            메인 화면에서 자주 이용하는 하차역을 선택해 알림으로 저장하세요.
                        </p>
                        <button
                            onClick={() => router.push('/')}
                            className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                        >
                            역 선택하러 가기
                        </button>
                    </section>
                ) : (
                    <section className="space-y-4">
                        {alerts.map((alert) => {
                            const matches = getAlertMatches(alert, reports)

                            return (
                                <article
                                    key={alert.id}
                                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-4">
                                        <div>
                                            <p className="text-sm font-medium text-blue-600">
                                                {alert.lineId ? lineNames[alert.lineId] : '전체 노선'}
                                            </p>
                                            <h2 className="mt-1 text-lg font-bold text-gray-900">
                                                {alert.stationName} 하차 제보
                                            </h2>
                                        </div>
                                        <button
                                            onClick={() => deleteAlert(alert.id)}
                                            className="rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                                        >
                                            알림 삭제
                                        </button>
                                    </div>

                                    {matches.length === 0 ? (
                                        <div className="mt-4 rounded-xl bg-gray-50 px-4 py-4 text-sm text-gray-500">
                                            지금은 매칭되는 빈자리 제보가 없습니다.
                                        </div>
                                    ) : (
                                        <div className="mt-4 space-y-3">
                                            {matches.map((report) => {
                                                const minutesLeft = getMinutesLeft(report.expiresAt)

                                                return (
                                                    <div
                                                        key={report.id}
                                                        className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-4"
                                                    >
                                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                                            <p className="font-semibold text-gray-900">
                                                                {lineNames[report.lineId]} · {report.direction}
                                                            </p>
                                                            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700">
                                                                {minutesLeft ?? 10}분 남음
                                                            </span>
                                                        </div>
                                                        <p className="mt-2 text-sm text-gray-700">
                                                            {report.carNumber} · {report.seatPosition}
                                                        </p>
                                                        {report.note && (
                                                            <p className="mt-2 text-sm text-gray-500">{report.note}</p>
                                                        )}
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </article>
                            )
                        })}
                    </section>
                )}
            </div>
        </main>
    )
}
