'use client'

import {
    signInWithEmail,
    signInWithGoogle
} from '@/features/auth/api'
import { useAuthStore } from '@/store/useAuthStore'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const user = useAuthStore((s) => s.user)

    useEffect(() => {
        if (user) router.push('/')
    }, [user, router])

    const handleGoogle = async () => {
        try {
            await signInWithGoogle()
            router.push('/') 
        } catch (e) { console.error(e) }
    }

    const handleLogin = async () => {
        if(!email || !password) {
            alert('이메일 및 비밀번호를 입력해주세요')
            return;
        }

        try {
            await signInWithEmail(email, password)
            router.push('/')
        } catch (e) { console.error(e) }
    }

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center bg-linear-to-br from-blue-50 via-white to-indigo-50">
            {/* 배경 패턴 */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234F46E5' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />

            {/* 로그인 카드 */}
            <div className="relative z-10 w-full max-w-md mx-4">
                {/* 헤더 아이콘 */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-blue-500 to-indigo-600 rounded-3xl shadow-lg mb-4">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Metro</h1>
                    <p className="text-gray-500 text-sm">빠르고 편한 출퇴근을 위해 로그인하세요</p>
                </div>

                {/* 로그인 폼 */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
                    <div className="flex flex-col gap-4">
                        {/* 이메일 입력 */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">이메일</label>
                            <input
                                className="w-full bg-gray-50 text-gray-900 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                placeholder="example@email.com"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        {/* 비밀번호 입력 */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">비밀번호</label>
                            <input
                                className="w-full bg-gray-50 text-gray-900 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {/* 로그인 버튼 */}
                        <button 
                            onClick={handleLogin} 
                            className="w-full bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3.5 rounded-xl mt-2 transition-all shadow-md hover:shadow-lg"
                        >
                            로그인
                        </button>

                        {/* 구분선 */}
                        <div className="flex items-center gap-4 my-2">
                            <div className="flex-1 h-px bg-gray-200" />
                            <span className="text-gray-400 text-sm">또는</span>
                            <div className="flex-1 h-px bg-gray-200" />
                        </div>

                        {/* 구글 로그인 */}
                        <button 
                            onClick={handleGoogle} 
                            className="w-full bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3.5 rounded-xl border-2 border-gray-200 flex items-center justify-center gap-3 transition-all shadow-sm hover:shadow-md"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            Google로 계속하기
                        </button>
                    </div>
                </div>

                {/* 회원가입 링크 */}
                <div className="text-center mt-6">
                    <span className="text-gray-600 text-sm">계정이 없으신가요? </span>
                    <button 
                        onClick={() => router.push('/signup')} 
                        className="text-blue-600 text-sm font-semibold hover:text-blue-700 hover:underline transition-colors"
                    >
                        지금 가입하세요
                    </button>
                </div>
            </div>
        </div>
    )
}