  // 비디오 데이터를 동적으로 생성
        const videos = Array(8).fill(null).map(() => ({
            title: `제목입니다`,
            author: `아이디`,
            views: '3 videos',
            time: '6개월 전',
            duration: '7:28'
        }));

        // 비디오 카드 렌더링
        const videoGrid = document.getElementById('video-grid');
        videos.forEach(video => {
            const card = document.createElement('div');
            card.className = 'video-preview';
            card.innerHTML = `
                <div class="thumbnail-row">
                    <img class="thumbnail" src="assets/images/thumbnails/thumbnail-1.jpeg">
                    <div class="video-time">${video.duration}</div>
                </div>
                <div class="video-info-grid">
                    <div class="channel-picture">
                        <img class="profile-picture" src="assets/images/avatars/avatar-1.png">
                    </div>
                    <div class="video-info">
                        <p class="video-title">
                            ${video.title}
                        </p>
                        <p class="video-author">
                            ${video.author}
                        </p>
                        <p class="video-starts">
                             ${video.views} · ${video.time}
                        </p>
                    </div>
                
            `;
            videoGrid.appendChild(card);
        });