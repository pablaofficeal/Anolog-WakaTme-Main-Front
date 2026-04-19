import { useEffect, useState } from 'react';
import { apiFetch } from '../../../lib/useApi';

type PublicTimePayload = {
    data?: PublicTimePayload;
    publicTime?: number | string;
    public_time?: number | string;
    seconds?: number | string;
    totalTime?: number | string;
    total_time?: number | string;
}

const readSeconds = (payload: PublicTimePayload): number | null => {
    const value =
        payload.publicTime ??
        payload.public_time ??
        payload.totalTime ??
        payload.total_time ??
        payload.seconds ??
        payload.data?.publicTime ??
        payload.data?.public_time ??
        payload.data?.totalTime ??
        payload.data?.total_time ??
        payload.data?.seconds;

    const seconds = Number(value);

    return Number.isFinite(seconds) ? seconds : null;
}

const formatSeconds = (seconds: number | null) =>
    seconds === null ? 'Loading...' : `${Math.floor(seconds)}s`;

function PublicTimeApi() {
    const [publicTime, setPublicTime] = useState<number | null>(null);

    const fetchPublicTime = async () => {
        try {
            const data = await apiFetch<PublicTimePayload>('/api/public-time');
            const seconds = readSeconds(data);

            if (seconds !== null) {
                setPublicTime(seconds);
            }
        } catch {
            return;
        }
    };

    useEffect(() => {
        fetchPublicTime();

        const apiInterval = setInterval(fetchPublicTime, 5000);

        const tickInterval = setInterval(() => {
            setPublicTime((prevTime) => (prevTime !== null ? prevTime + 1 : null));
        }, 1000);

        return () => {
            clearInterval(apiInterval);
            clearInterval(tickInterval);
        };
    }, []);

    return (
        <div style={{ color: 'white', fontFamily: 'Arial, sans-serif' }}>
            <span style={{ fontSize: '14px', opacity: 0.7, marginRight: '10px' }}>
                Total coding time:
            </span>
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#ad001d' }}>
                {formatSeconds(publicTime)}
            </span>
        </div>
    );
}

export default PublicTimeApi;
