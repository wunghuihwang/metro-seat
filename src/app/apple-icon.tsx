import { ImageResponse } from 'next/og'

export const size = {
    width: 180,
    height: 180,
}

export const contentType = 'image/png'

export default function AppleIcon() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#2563eb',
                }}
            >
                <div
                    style={{
                        width: 104,
                        height: 104,
                        borderRadius: 30,
                        background: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#2563eb',
                        fontSize: 60,
                        fontWeight: 900,
                        fontFamily: 'Arial, Helvetica, sans-serif',
                    }}
                >
                    M
                </div>
            </div>
        ),
        {
            ...size,
        }
    )
}
