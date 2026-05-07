'use client'

import { logout } from '@/features/auth/api'
import { useAuthStore } from '@/store/useAuthStore'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Header() {
    const router = useRouter()
    const user = useAuthStore((state) => state.user)

    return (
        <header className="sticky top-0 z-50 bg-white backdrop-blur-xl border-b border-gray-200 shadow-sm">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* 로고 */}
                <Link href="/" className="flex items-center gap-3 group cursor-pointer">
                    <div className="flex items-center justify-center w-10 h-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl shadow-md group-hover:shadow-lg transition-all">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <span className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors block">
                        Metro
                    </span>
                </Link>

                {/* 우측 메뉴 */}
                <div className="flex items-center gap-2">
                    {user ? (
                        <>
                            {/* 알림 버튼 */}
                            <button 
                                onClick={() => router.push('/notifications')}
                                className="relative p-2.5 hover:bg-gray-100 rounded-xl transition-colors group"
                                aria-label="알림"
                            >
                                <svg className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                                {/* 알림 배지 (예시) */}
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                            </button>


                            {/* 로그아웃 버튼 */}
                            <button 
                                onClick={logout}
                                className="ml-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
                            >
                                로그아웃
                            </button>
                        </>
                    ) : (
                        <Link 
                            href="/login"
                            className="px-6 py-2.5 bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg"
                        >
                            로그인
                        </Link>
                    )}
                </div>
            </div>
        </header>
    )
}