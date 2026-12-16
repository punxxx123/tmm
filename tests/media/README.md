# Эталонные медиа для видео-тестов (w322–w368)
- track.wav — трек 60 с с «громким куском» (для w326 и др.), beat.wav — трек с долями (ритм смены фото, w342), song.wav — реалистичная песня (w363, w365).
- fake.json — подставной AAC (window.VM_FAKE_AAC) на 15 с: Chromium без AAC-кодировщика.
- cover.png, p1.png, p2.png — обложка и фото; own.webm — «свои кадры».
- scr.mp4 / scr.mov — видео со звуком AAC (как запись экрана iPhone), vid.webm — видео со звуком Opus, silent.mp4 — без звука (w365).
Примеры: node w363.js tmm.html fixtures/profile_v132.json media/fake.json media/song.wav
node w365.js tmm.html fixtures/profile_v132.json media/scr.mp4 media/scr.mov media/vid.webm media/silent.mp4
node w342.js tmm.html fixtures/profile_v132.json media/fake.json media/beat.wav media/cover.png media/p1.png media/p2.png
- ec1–ec4.webm — короткие клипы 3 с для эдита (w369).
node w369.js tmm.html fixtures/profile_v132.json media/fake.json media/song.wav media/ec1.webm media/ec2.webm media/ec3.webm media/ec4.webm media/p1.png
