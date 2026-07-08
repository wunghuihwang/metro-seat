import { ImageResponse } from 'next/og'

export const size = {
    width: 512,
    height: 512,
}

export const contentType = 'image/png'

export default function Icon() {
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
                        width: 296,
                        height: 296,
                        borderRadius: 84,
                        background: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#2563eb',
                        fontSize: 168,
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
