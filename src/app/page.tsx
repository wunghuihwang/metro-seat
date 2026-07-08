'use client'

import {
    useAddStationAlert,
    useMyStationAlerts,
} from '@/entities/metro/queries';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

// 지하철 노선 데이터
const subwayLines = [
    {
        id: 1,
        name: '1호선',
        color: '#0052A4',
        stations: [
            '소요산', '동두천', '보산', '동두천중앙', '지행', '덕정', '덕계', '양주', '녹양', '가능', '의정부',
            '회룡', '망월사', '도봉산', '도봉', '방학', '창동', '녹천', '월계', '광운대', '석계', '신이문',
            '외대앞', '회기', '청량리', '제기동', '신설동', '동묘앞', '동대문', '종로5가', '종로3가',
            '종각', '시청', '서울역', '남영', '용산', '노량진', '대방', '신길', '영등포', '신도림',
            '구로', '구일', '개봉', '오류동', '온수', '역곡', '소사', '부천', '중동', '송내', '부개',
            '부평', '백운', '동암', '간석', '주안', '도화', '제물포', '도원', '동인천', '인천'
        ]
    },
    {
        id: 2,
        name: '2호선',
        color: '#00A84D',
        stations: [
            '시청', '을지로입구', '을지로3가', '을지로4가', '동대문역사문화공원', '신당', '상왕십리', '왕십리',
            '한양대', '뚝섬', '성수', '건대입구', '구의', '강변', '잠실나루', '잠실', '잠실새내',
            '종합운동장', '삼성', '선릉', '역삼', '강남', '교대', '서초', '방배', '사당', '낙성대',
            '서울대입구', '봉천', '신림', '신대방', '구로디지털단지', '대림', '신도림', '문래', '영등포구청',
            '당산', '합정', '홍대입구', '신촌', '이대', '아현', '충정로',
            '용답', '신답', '용두', '신설동',
            '도림천', '양천구청', '신정네거리', '까치산'
        ]
    },
    {
        id: 3,
        name: '3호선',
        color: '#EF7C1C',
        stations: [
            '대화', '주엽', '정발산', '마두', '백석', '대곡', '화정', '원당', '원흥', '삼송', '지축',
            '구파발', '연신내', '불광', '녹번', '홍제', '무악재', '독립문', '경복궁', '안국', '종로3가',
            '을지로3가', '충무로', '동대입구', '약수', '금호', '옥수', '압구정', '신사', '잠원',
            '고속터미널', '교대', '남부터미널', '양재', '매봉', '도곡', '대치', '학여울', '대청',
            '일원', '수서', '가락시장', '경찰병원', '오금'
        ]
    },
    {
        id: 4,
        name: '4호선',
        color: '#00A5DE',
        stations: [
            '진접', '오남', '별내별가람', '당고개', '상계', '노원', '창동', '쌍문', '수유', '미아',
            '미아사거리', '길음', '성신여대입구', '한성대입구', '혜화', '동대문',
            '동대문역사문화공원', '충무로', '명동', '회현', '서울역', '숙대입구', '삼각지',
            '신용산', '이촌', '동작', '총신대입구', '사당', '남태령', '선바위', '경마공원',
            '대공원', '과천', '정부과천청사', '인덕원', '평촌', '범계', '금정', '산본',
            '수리산', '대야미', '반월', '상록수', '한대앞', '중앙', '고잔', '초지',
            '안산', '신길온천', '정왕', '오이도'
        ]
    },
    {
        id: 5,
        name: '5호선',
        color: '#996CAC',
        stations: [
            '방화', '개화산', '김포공항', '송정', '마곡', '발산', '우장산', '화곡', '까치산',
            '신정', '목동', '오목교', '양평', '영등포구청', '영등포시장', '신길', '여의도',
            '여의나루', '마포', '공덕', '애오개', '충정로', '서대문', '광화문', '종로3가',
            '을지로4가', '동대문역사문화공원', '청구', '신금호', '행당', '왕십리', '마장',
            '답십리', '장한평', '군자', '아차산', '광나루', '천호', '강동', '길동',
            '굽은다리', '명일', '고덕', '상일동', '강일', '미사', '하남풍산', '하남시청',
            '하남검단산'
        ]
    },
    {
        id: 6,
        name: '6호선',
        color: '#CD7C2F',
        stations: [
            '응암', '역촌', '불광', '독바위', '연신내', '구산', '새절', '증산', '디지털미디어시티',
            '월드컵경기장', '마포구청', '망원', '합정', '상수', '광흥창', '대흥', '공덕',
            '효창공원앞', '삼각지', '녹사평', '이태원', '한강진', '버티고개', '약수',
            '청구', '신당', '동묘앞', '창신', '보문', '안암', '고려대', '월곡',
            '상월곡', '돌곶이', '석계', '태릉입구', '화랑대', '봉화산'
        ]
    },
    {
        id: 7,
        name: '7호선',
        color: '#747F00',
        stations: [
            '장암', '도봉산', '수락산', '마들', '노원', '중계', '하계', '공릉', '태릉입구',
            '먹골', '중화', '상봉', '면목', '사가정', '용마산', '중곡', '군자',
            '어린이대공원', '건대입구', '뚝섬유원지', '청담', '강남구청', '학동',
            '논현', '반포', '고속터미널', '내방', '총신대입구', '남성', '숭실대입구',
            '상도', '장승배기', '신대방삼거리', '보라매', '신풍', '대림', '남구로',
            '가산디지털단지', '철산', '광명사거리', '천왕', '온수'
        ]
    },
    {
        id: 8,
        name: '8호선',
        color: '#E6186C',
        stations: [
            '암사', '천호', '강동구청', '몽촌토성', '잠실', '석촌', '송파', '가락시장',
            '문정', '장지', '복정', '산성', '남한산성입구', '단대오거리', '신흥',
            '수진', '모란'
        ]
    },
    {
        id: 9,
        name: '9호선',
        color: '#BDB092',
        stations: [
            '개화', '김포공항', '공항시장', '신방화', '마곡나루', '양천향교', '가양',
            '증미', '등촌', '염창', '신목동', '선유도', '당산', '국회의사당',
            '여의도', '샛강', '노량진', '노들', '흑석', '동작', '구반포',
            '신반포', '고속터미널', '사평', '신논현', '언주', '선정릉', '삼성중앙',
            '봉은사', '종합운동장', '삼전', '석촌고분', '석촌', '송파나루',
            '한성백제', '올림픽공원', '둔촌오륜', '중앙보훈병원'
        ]
    },
    {
        id: 10,
        name: '신분당선',
        color: '#A71E31',
        stations: [
            '신사', '논현', '신논현', '강남', '양재', '양재시민의숲',
            '청계산입구', '판교', '정자', '미금', '동천', '수지구청',
            '성복', '상현', '광교중앙', '광교'
        ]
    }
]

type SelectedStation = {
    key: string
    lineId: number
    lineName: string
    stationName: string
}

const getStationKey = (lineId: number, stationName: string) => `${lineId}:${stationName}`

export default function Home() {
    const router = useRouter()
    const user = useAuthStore((s) => s.user)
    const [query, setQuery] = useState('')
    const debouncedQuery = useDebounce(query)
    const [selectedStationKeys, setSelectedStationKeys] = useState<string[]>([])
    const [expandedLines, setExpandedLines] = useState<number[]>([]) 
    const { data: stationAlerts = [] } = useMyStationAlerts(user?.uid)
    const { mutateAsync: addStationAlert, isPending: isSavingAlerts } = useAddStationAlert(user?.uid)

    const selectedStations = selectedStationKeys
        .map((key) => {
            const [lineIdText, stationName] = key.split(':')
            const lineId = Number(lineIdText)
            const line = subwayLines.find((item) => item.id === lineId)

            if (!line || !stationName) return null

            return {
                key,
                lineId,
                lineName: line.name,
                stationName,
            }
        })
        .filter((station): station is SelectedStation => station !== null)

    const toggleStation = (lineId: number, station: string) => {
        const stationKey = getStationKey(lineId, station)

        setSelectedStationKeys(prev => 
            prev.includes(stationKey) 
                ? prev.filter(s => s !== stationKey)
                : [...prev, stationKey]
        )
    }

    const toggleLine = (lineId: number) => {
        setExpandedLines(prev =>
            prev.includes(lineId)
                ? prev.filter(id => id !== lineId)
                : [...prev, lineId]
        )
    }

    const selectAllInLine = (lineId: number, stations: string[]) => {
        const stationKeys = stations.map((station) => getStationKey(lineId, station))
        const allSelected = stationKeys.every((stationKey) => selectedStationKeys.includes(stationKey))

        if (allSelected) {
            setSelectedStationKeys(prev => prev.filter(s => !stationKeys.includes(s)))
        } else {
            setSelectedStationKeys(prev => [...new Set([...prev, ...stationKeys])])
        }
    }

    const handleSaveAlerts = async () => {
        if (!user) {
            toast.error('로그인이 필요합니다')
            router.push('/login')
            return
        }

        const existingAlertKeys = new Set(
            stationAlerts.map((alert) => getStationKey(alert.lineId ?? 0, alert.stationName))
        )
        const newAlerts = selectedStations.filter(
            (station) => !existingAlertKeys.has(getStationKey(station.lineId, station.stationName))
        )

        if (newAlerts.length === 0) {
            toast('이미 저장된 알림입니다')
            return
        }

        await Promise.all(
            newAlerts.map((station) =>
                addStationAlert({
                    stationName: station.stationName,
                    lineId: station.lineId,
                })
            )
        )

        toast.success(`${newAlerts.length}개 역 알림을 저장했습니다`)
        setSelectedStationKeys([])
    }

    const filteredLines = subwayLines.map(line => ({
        ...line,
        stations: line.stations.filter(station => 
            station.toLowerCase().includes(debouncedQuery.toLowerCase())
        )
    })).filter(line => line.stations.length > 0)

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-indigo-50">
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234F46E5' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />

            <div className="relative z-10 p-6 md:p-10">
                <header className="max-w-4xl mx-auto mb-8">
                    {/* 로고 및 타이틀 */}
                    <div 
                        className="flex items-center gap-3 mb-6 cursor-pointer group"
                        onClick={() => setQuery('')}
                    >
                        <div className="flex items-center justify-center w-12 h-12 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                여기 자리있어요!
                            </h1>
                            <p className="text-sm text-gray-500">지하철역을 선택하세요</p>
                        </div>
                    </div>

                    {/* 검색 바 */}
                    <div className="relative group">
                        <input
                            className="w-full bg-white text-gray-900 border-2 border-gray-200 rounded-2xl py-4 px-14 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none shadow-sm placeholder:text-gray-400"
                            placeholder="역 이름을 검색하세요..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <svg 
                            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" 
                            width="20" 
                            height="20" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        {query && (
                            <button
                                onClick={() => setQuery('')}
                                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {/* 선택된 역 개수 */}
                    {selectedStations.length > 0 && (
                        <div className="mt-4 flex items-center justify-between bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
                            <span className="text-sm font-medium text-blue-900">
                                {selectedStations.length}개 역 선택됨
                            </span>
                            <button
                                onClick={() => setSelectedStationKeys([])}
                                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                            >
                                전체 해제
                            </button>
                        </div>
                    )}
                </header>

                <main className="max-w-4xl mx-auto">
                    <div className="space-y-4">
                        {filteredLines.map(line => {
                            const isExpanded = expandedLines.includes(line.id)
                            const lineStations = line.stations
                            const selectedCount = lineStations.filter(s =>
                                selectedStationKeys.includes(getStationKey(line.id, s))
                            ).length
                            const allSelected = lineStations.length > 0 && selectedCount === lineStations.length

                            return (
                                <div key={line.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                                    {/* 노선 헤더 */}
                                    <div 
                                        className="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-50 transition-colors"
                                        onClick={() => toggleLine(line.id)}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div 
                                                className="w-3 h-12 rounded-full"
                                                style={{ backgroundColor: line.color }}
                                            />
                                            <div>
                                                <h3 className="font-bold text-gray-900 text-lg">{line.name}</h3>
                                                <p className="text-sm text-gray-500">
                                                    {lineStations.length}개 역
                                                    {selectedCount > 0 && ` · ${selectedCount}개 선택`}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    selectAllInLine(line.id, lineStations)
                                                }}
                                                className="text-sm text-blue-600 hover:text-blue-800 font-medium px-3 py-1 hover:bg-blue-50 rounded-lg transition-colors"
                                            >
                                                {allSelected ? '전체 해제' : '전체 선택'}
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    router.push(`/metro/${line.id}`)
                                                }}
                                                className="text-sm text-gray-700 hover:text-gray-900 font-medium px-3 py-1 hover:bg-gray-100 rounded-lg transition-colors"
                                            >
                                                제보하기
                                            </button>
                                            <svg 
                                                className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                                                fill="none" 
                                                stroke="currentColor" 
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* 역 목록 */}
                                    {isExpanded && (
                                        <div className="border-t border-gray-100 p-5">
                                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                                {lineStations.map(station => (
                                                    <label 
                                                        key={station}
                                                        className="flex items-center gap-2 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group"
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={selectedStationKeys.includes(getStationKey(line.id, station))}
                                                            onChange={() => toggleStation(line.id, station)}
                                                            className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                                                        />
                                                        <span className="text-sm text-gray-700 group-hover:text-gray-900">
                                                            {station}
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>

                    {/* 검색 결과 없음 */}
                    {debouncedQuery && filteredLines.length === 0 && (
                        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-12 text-center">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <p className="text-gray-500">
                                &quot;{debouncedQuery}&quot;에 대한 검색 결과가 없습니다
                            </p>
                        </div>
                    )}

                    {/* 저장 버튼 */}
                    {selectedStations.length > 0 && (
                        <div className="fixed bottom-6 left-0 right-0 px-6 max-w-4xl mx-auto">
                            <button
                                onClick={handleSaveAlerts}
                                disabled={isSavingAlerts}
                                className="w-full bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                            >
                                {isSavingAlerts ? '저장 중...' : `${selectedStations.length}개 역 알림 설정`}
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}
