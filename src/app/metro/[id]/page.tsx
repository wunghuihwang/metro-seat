'use client'

import {
    useAddSeatReport,
    useDeleteSeatReport,
    useSeatReports,
} from '@/entities/metro/queries'
import { SEAT_REPORT_TTL_MINUTES } from '@/entities/metro/firebase.api'
import type { FirestoreDate } from '@/entities/metro/types'
import { useAuthStore } from '@/store/useAuthStore'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import toast from 'react-hot-toast'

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
    if (!expiresAt) return SEAT_REPORT_TTL_MINUTES

    return Math.max(0, Math.ceil((expiresAt.getTime() - Date.now()) / 60000))
}

export default function MetroLinePage() {
    const { id } = useParams<{ id: string }>()
    const lineId = Number(id)
    const user = useAuthStore((s) => s.user)
    const { data: reports = [] } = useSeatReports(lineId)
    const { mutate: addSeatReport, isPending } = useAddSeatReport(lineId)
    const { mutate: deleteSeatReport } = useDeleteSeatReport(lineId)

    const [direction, setDirection] = useState('')
    const [carNumber, setCarNumber] = useState('')
    const [seatPosition, setSeatPosition] = useState('')
    const [exitStation, setExitStation] = useState('')
    const [note, setNote] = useState('')

    const handleSubmit = () => {
        if (!user) {
            toast.error('로그인이 필요합니다')
            return
        }

        if (!direction || !carNumber || !seatPosition || !exitStation) {
            toast.error('좌석 정보를 모두 입력해주세요')
            return
        }

        addSeatReport(
            {
                userId: user.uid,
                lineId,
                direction,
                carNumber,
                seatPosition,
                exitStation,
                note,
            },
            {
                onSuccess: () => {
                    toast.success('10분 동안 좌석 제보가 공유됩니다')
                    setDirection('')
                    setCarNumber('')
                    setSeatPosition('')
                    setExitStation('')
                    setNote('')
                },
            }
        )
    }

    return (
        <main className="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-50 px-6 py-8">
            <div className="mx-auto max-w-5xl space-y-6">
                <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                    <p className="text-sm font-medium text-blue-600">실시간 좌석 공유</p>
                    <h1 className="mt-2 text-2xl font-bold text-gray-900">
                        {lineNames[lineId] ?? `${lineId}호선`} 빈자리 제보
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        곧 내릴 역과 좌석 위치를 공유하면 같은 열차의 다음 사람이 더 편하게 이동할 수 있어요.
                    </p>
                    <div className="mt-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                        제보는 {SEAT_REPORT_TTL_MINUTES}분 후 자동 만료
                    </div>
                </section>

                <section className="grid gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:grid-cols-2">
                    <input
                        className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="행선지 예: 성수행"
                        value={direction}
                        onChange={(e) => setDirection(e.target.value)}
                    />
                    <input
                        className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="칸 예: 4-2칸"
                        value={carNumber}
                        onChange={(e) => setCarNumber(e.target.value)}
                    />
                    <input
                        className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="좌석 예: 좌측 3번째"
                        value={seatPosition}
                        onChange={(e) => setSeatPosition(e.target.value)}
                    />
                    <input
                        className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="하차 예정역 예: 왕십리"
                        value={exitStation}
                        onChange={(e) => setExitStation(e.target.value)}
                    />
                    <textarea
                        className="min-h-24 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2"
                        placeholder="추가 메모 예: 문 가까운 쪽, 사람이 많아요"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                    <button
                        onClick={handleSubmit}
                        disabled={isPending}
                        className="rounded-xl bg-linear-to-r from-blue-500 to-indigo-600 px-5 py-3 font-semibold text-white shadow-md transition-all hover:from-blue-600 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-400 md:col-span-2"
                    >
                        {isPending ? '제보 중...' : '좌석 제보하기'}
                    </button>
                </section>

                <section className="space-y-3">
                    {reports.length === 0 ? (
                        <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center text-gray-500 shadow-sm">
                            아직 등록된 좌석 제보가 없습니다.
                        </div>
                    ) : (
                        reports.map((report) => {
                            const minutesLeft = getMinutesLeft(report.expiresAt)

                            return (
                                <article
                                    key={report.id}
                                    className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="font-semibold text-gray-900">
                                                    {report.direction} · {report.carNumber}
                                                </p>
                                                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                                    {minutesLeft}분 남음
                                                </span>
                                            </div>
                                            <p className="mt-1 text-sm text-gray-600">
                                                {report.seatPosition} · {report.exitStation} 하차 예정
                                            </p>
                                            {report.note && (
                                                <p className="mt-3 text-sm text-gray-500">{report.note}</p>
                                            )}
                                        </div>
                                        {user?.uid === report.userId && (
                                            <button
                                                onClick={() => deleteSeatReport(report.id)}
                                                className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                                            >
                                                삭제
                                            </button>
                                        )}
                                    </div>
                                </article>
                            )
                        })
                    )}
                </section>
            </div>
        </main>
    )
}
