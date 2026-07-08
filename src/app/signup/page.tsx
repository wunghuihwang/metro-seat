'use client'

import { signUpWithEmail } from '@/features/auth/api'
import { useAuthStore } from '@/store/useAuthStore'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function SignupPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const user = useAuthStore((s) => s.user)

    useEffect(() => {
        if (user) router.push('/')
    }, [user, router])

    const handleSignup = async () => {
        if (!email || !password) return setError('모든 필드를 입력해주세요.')
        if (password !== confirmPassword) return setError('비밀번호가 일치하지 않습니다.')
        if (password.length < 6) return setError('비밀번호는 6자리 이상이어야 합니다.')

        try {
            setLoading(true)
            setError('')
            await signUpWithEmail(email, password)
            router.push('/')
        } catch {
            setError('이미 존재하는 이메일이거나 가입 형식이 올바르지 않습니다.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234F46E5' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />

            <div className="relative z-10 w-full max-w-md p-10 bg-white border border-gray-100 rounded-2xl shadow-xl mx-4">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Metro 시작하기</h1>
                    <p className="text-gray-500 text-sm">내 출퇴근길 좌석 알림과 제보를 관리하세요.</p>
                </div>

                <div className="flex flex-col gap-4">
                    {/* 에러 피드백 */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-xl">
                            {error}
                        </div>
                    )}

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 ml-1">이메일</label>
                        <input
                            className="w-full bg-gray-50 text-gray-900 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-400"
                            placeholder="example@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 ml-1">비밀번호</label>
                        <input
                            className="w-full bg-gray-50 text-gray-900 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-400"
                            type="password"
                            placeholder="6자리 이상"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700 ml-1">비밀번호 확인</label>
                        <input
                            className="w-full bg-gray-50 text-gray-900 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-400"
                            type="password"
                            placeholder="한 번 더 입력"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    <button 
                        onClick={handleSignup} 
                        disabled={loading}
                        className="w-full bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold py-3 rounded-xl mt-4 transition-all shadow-md"
                    >
                        {loading ? '처리 중...' : '회원가입'}
                    </button>

                    <div className="text-center mt-6 border-t border-gray-100 pt-6">
                        <p className="text-gray-600 text-sm">
                            이미 회원이신가요? 
                            <button 
                                onClick={() => router.push('/login')} 
                                className="text-blue-600 font-bold ml-2 hover:underline"
                            >
                                로그인하기
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
