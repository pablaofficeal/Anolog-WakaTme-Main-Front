import React, { useState, useEffect } from 'react';

function PublicTimeApi() {
    const [publicTime, setPublicTime] = useState(null);

    // Функция для запроса к API
    const fetchPublicTime = async () => {
        try {
            const response = await fetch('https://testingmyproject.space');
            const data = await response.json();
            // Предполагаем, что API возвращает { "publicTime": 863684 }
            setPublicTime(data.publicTime);
        } catch (error) {
            console.error("Failed to fetch public time:", error);
        }
    };

    useEffect(() => {
        // 1. Сразу запрашиваем данные при загрузке
        fetchPublicTime();

        // 2. Обновляем данные из API каждые 5 секунд
        const apiInterval = setInterval(fetchPublicTime, 5000);

        // 3. Локально прибавляем по 1 секунде, чтобы счетчик "тикал" каждую секунду
        const tickInterval = setInterval(() => {
            setPublicTime((prevTime) => (prevTime !== null ? prevTime + 1 : null));
        }, 1000);

        // Очистка интервалов
        return () => {
            clearInterval(apiInterval);
            clearInterval(tickInterval);
        };
    }, []);

    // Форматирование секунд в формат 00h 00m 00s
    const formatTime = (totalSeconds) => {
        if (totalSeconds === null) return "Loading...";
        
        const hrs = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;

        return `${hrs}h ${mins}m ${secs}s`;
    };

    return (
        <div style={{ color: 'white', fontFamily: 'Arial, sans-serif' }}>
            <span style={{ fontSize: '14px', opacity: 0.7, marginRight: '10px' }}>
                Total coding time:
            </span>
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#ad001d' }}>
                {formatTime(publicTime)}
            </span>
        </div>
    );
}

export default PublicTimeApi;
