import {
    useMutation,
    useQuery,
    useQueryClient
} from '@tanstack/react-query'
import {
    addReview,
    deleteReview,
    getReviews,
} from './firebase.api'
// 리뷰 조회
export const useReviews = (movieId: number) => {
    return useQuery({
        queryKey: ['reviews', movieId],
        queryFn: () => getReviews(movieId),
    })
}

// 리뷰 작성
export const useAddReview = (movieId: number) => {
    const qc = useQueryClient()

    return useMutation({
        mutationFn: (data: { userId: string; content: string }) =>
        addReview(data.userId, movieId, data.content),

        onMutate: async (newReview) => {
            await qc.cancelQueries({ queryKey: ['reviews', movieId] })

            const prev = qc.getQueryData(['reviews', movieId])

            qc.setQueryData(['reviews', movieId], (old: any[] = []) => [
                {
                    id: Date.now(),
                    content: newReview.content,
                    userId: newReview.userId,
                },
                ...old,
            ])

            return { prev }
        },

        onError: (_, __, ctx) => {
            qc.setQueryData(['reviews', movieId], ctx?.prev)
        },
        onSettled: () => {
            qc.invalidateQueries({ queryKey: ['reviews', movieId] })
            qc.invalidateQueries({ queryKey: ['myReviews', movieId] })
        },
    })
}

// 리뷰 삭제
export const useDeleteReview = (movieId: number) => {
    const qc = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => deleteReview(id),

        onMutate: async (id) => {
            await qc.cancelQueries({ queryKey: ['reviews', movieId] })

            const prev = qc.getQueryData(['reviews', movieId])

            qc.setQueryData(['reviews', movieId], (old: any[] = []) =>
                old.filter((r) => r.id !== id)
            )

            return { prev }
        },
        onError: (_, __, ctx) => {
            qc.setQueryData(['reviews', movieId], ctx?.prev)
        },

        onSettled: () => {
            qc.invalidateQueries({ queryKey: ['reviews', movieId] })
            qc.invalidateQueries({ queryKey: ['myReviews', movieId] })
        },
    })
}