import { useCallback, useEffect, useRef, useState } from 'react';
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
    seconds === null
        ? 'Loading...'
        : new Intl.NumberFormat('en-US').format(Math.floor(seconds));

function PublicTimeApi() {
    const [publicTime, setPublicTime] = useState<number | null>(null);
    const isFetchingRef = useRef(false);

    const fetchPublicTime = useCallback(async () => {
        if (isFetchingRef.current) {
            return;
        }

        isFetchingRef.current = true;

        try {
            const data = await apiFetch<PublicTimePayload>('/api/public-time');
            const seconds = readSeconds(data);

            if (seconds !== null) {
                setPublicTime(seconds);
            }
        } catch {
            return;
        } finally {
            isFetchingRef.current = false;
        }
    }, []);

    useEffect(() => {
        fetchPublicTime();
    }, [fetchPublicTime]);

    return (
        <div className="public-time-card" aria-live="polite">
            <div className="public-time-card__ambient" aria-hidden="true" />
            <div className="public-time-card__content">
                <span className="public-time-card__subtitle">
                    Coding time already tracked (seconds)
                </span>
                <div className="public-time-card__number-wrap">
                    <span className="public-time-card__number">
                        {formatSeconds(publicTime)}
                    </span>
                </div>
                <div className="public-time-card__progress" aria-hidden="true">
                    <div
                        className="public-time-card__progress-bar"
                        onAnimationIteration={fetchPublicTime}
                    />
                </div>
            </div>
        </div>
    );
}

export default PublicTimeApi;
