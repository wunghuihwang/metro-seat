'use client'

import {
    useAddReview,
    useDeleteReview,
    useReviews,
} from '@/entities/metro/queries'
import { useAuthStore } from '@/store/useAuthStore'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function MovieDetailPage() {
    const { id } = useParams()
    const movieId = Number(id)

    const user = useAuthStore((s) => s.user)

    //데이터
    const { data: reviews } = useReviews(movieId)

    // 상태
    const [text, setText] = useState('')

    // mutation
    const { mutate: addReview } = useAddReview(movieId)
    const { mutate: deleteReview } = useDeleteReview(movieId)

    // 로그인 체크
    const requireAuth = () => {
        if (!user) {
            toast.error('로그인 필요')
            return false
        }
        return true
    }


    return (
        <div className="max-w-5xl mx-auto p-6">
            1
        </div>
    )
}