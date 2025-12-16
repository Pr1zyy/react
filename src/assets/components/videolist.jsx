// src/assets/component/videolist.jsx
import VideoItem from "./videoitem.jsx";
import {useEffect, useState} from "react";
import axios from "axios";

function Videolist() {

    const [videos, setVideos] = useState([]);

    useEffect(() => {
        async function fetchVideos() {
            try{
                // URL, который вы предоставили
                const res = await axios.get('https://11ecd0073daf31ae.mokky.dev/contents')
                setVideos(res.data); 
            } catch (e) {
                console.error("Ошибка при получении видео:", e);
            }
        }
        fetchVideos()
    }, []) // Пустой массив зависимостей, чтобы запрос выполнился один раз

    return (
        // Класс для сетки из 6 колонок
        <div className="video-list-grid"> 
            {videos.map((video) => (
                <VideoItem key={video.id} video={video} />
            ))}
        </div>
    );
}

export default Videolist;