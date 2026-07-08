'use client'

import Header from '@/shared/ui/Header'
import PWARegister from '@/shared/ui/PWARegister'
import { usePathname } from 'next/navigation'
import Providers from './providers'

export default function ClientShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const hideHeader = pathname === '/login'

    return (
        <Providers>
            <PWARegister />
            {!hideHeader && <Header />}
            {children}
        </Providers>
    )
}
