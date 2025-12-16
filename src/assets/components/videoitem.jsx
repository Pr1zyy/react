// videoitem.jsx
function VideoItem({video}) {
    return (
        // Новый контейнер для всей карточки (превью + инфо автора)
        <div className="video-full-card-container">
            {/* Сохраняем video-card-new для превью и оверлея (соотношение сторон) */}
            <div className="video-card video-card-new">
                <img className="video-card-preview" src={video.preview_url} alt=""/>

                {/* Оверлей - теперь только для лайков */}
                <div className="video-card-overlay">
                    {/* Лайки - в левом нижнем углу */}
                    <div className="video-card-likes">
                        {/* Используем эмодзи для сердца */}
                        <span className="like-icon"><svg className="gg" fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em"><path fill-rule="evenodd" clip-rule="evenodd" d="M40.96 24.15c1.83-4.8 1.05-8.61-.8-11.33a10.87 10.87 0 0 0-6.34-4.49 9.43 9.43 0 0 0-6.83 1.17c-1.08.65-2.1 1.53-2.99 2.66-.9-1.13-1.9-2.01-3-2.66a9.43 9.43 0 0 0-6.82-1.17 10.87 10.87 0 0 0-6.34 4.49c-1.85 2.72-2.63 6.54-.8 11.33 1.43 3.74 4.5 7.23 7.6 9.98a46.31 46.31 0 0 0 8.6 6.12l.76.4.76-.4a46.31 46.31 0 0 0 8.6-6.12c3.1-2.75 6.17-6.24 7.6-9.98ZM24 17.58c2.3-2.88 4.7-6.2 9.03-5.33a6.95 6.95 0 0 1 3.82 2.81c1.07 1.58 1.76 4.02.37 7.66-1.09 2.86-3.6 5.82-6.51 8.43A44.84 44.84 0 0 1 24 36.09a44.84 44.84 0 0 1-6.7-4.94c-2.93-2.6-5.43-5.57-6.52-8.43-1.4-3.64-.7-6.08.37-7.66a6.95 6.95 0 0 1 3.82-2.8c4.33-.88 6.73 2.44 9.03 5.32Z"></path></svg></span>
                        {/* Лайк из API на фото 64.1K, поэтому используем toLocaleString для форматирования */}
                        <h5>{video.statistics.likes.toLocaleString('ru-RU', { notation: 'compact' })}</h5>
                    </div>
                </div>
            </div>

            {/* Ник автора и аватар - ВНЕ оверлея и ВНЕ video-card-new */}
            <div className="video-card-author-info">
                <img className="video-card-author-avatar" src={video.author.avatar} alt=""/>
                {/* Класс video-card-nickname теперь не имеет тени */}
                <p className="video-card-nickname">{video.author.nickname}</p>
            </div>
        </div>
    );
}

export default VideoItem;