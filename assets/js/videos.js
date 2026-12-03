// 사이트의 모든 영상(첫 화면 소개 영상, 사례 페이지 현장 영상)을 같은 방식으로 재생합니다.
//   - 소리 없이 반복, 화면에 보이면 자동 재생, 화면에서 벗어나면 멈춤(돌아오면 이어서)
//   - 오른쪽 위 버튼 또는 영상을 눌러 일시정지/재생 — 방문자가 멈춘 영상은 다시 눌러야 재생
//   - '동작 줄이기' 설정이면 자동 재생하지 않음(버튼으로 재생)
// 마크업: <div class="video-wrap|evidence-frame ..."><video data-autoplay muted loop playsinline ...></video>
//         <button type="button" class="video-toggle" aria-label="영상 일시정지"></button></div>
//   버튼 그림(일시정지 두 줄 / 재생 세모)은 styles.css가 .is-paused로 그립니다 — 글자 기호를 쓰지 않음.
(function () {
  var videos = document.querySelectorAll('video[data-autoplay]');
  if (!videos.length) return;

  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var watch = 'IntersectionObserver' in window;

  Array.prototype.forEach.call(videos, function (video) {
    var toggle = video.parentNode.querySelector('.video-toggle');
    var visible = !watch;      // no observer: treat as always on screen
    var userPaused = reduce;   // the visitor paused it (or reduced motion): only the visitor restarts it

    video.muted = true;        // autoplay is only allowed for muted video
    if (reduce) {
      video.removeAttribute('autoplay');
      video.pause();
    }

    function sync() {
      if (!toggle) return;
      var paused = video.paused;
      toggle.setAttribute('aria-label', paused ? '영상 재생' : '영상 일시정지');
      toggle.classList.toggle('is-paused', paused);
    }

    function play() {
      var p = video.play();
      if (p && p.catch) p.catch(function () { sync(); });   // blocked (e.g. power saving): button shows play
    }

    function stopForNow() {        // off screen: pause, and play again when it comes back
      if (!video.paused) video.pause();
    }

    function flip() {
      if (video.paused) {
        userPaused = false;
        play();
      } else {
        userPaused = true;
        video.pause();
      }
    }

    video.addEventListener('play', function () {
      // the autoplay attribute can start a video that is off screen
      if (watch && !visible && !userPaused) stopForNow();
      sync();
    });
    video.addEventListener('pause', sync);
    if (toggle) toggle.addEventListener('click', flip);
    video.addEventListener('click', flip);

    if (watch) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          visible = e.isIntersecting;
          if (visible) {
            if (!userPaused && video.paused) play();
          } else {
            stopForNow();
          }
        });
      }, { threshold: 0.35 }).observe(video);
    } else if (!userPaused) {
      play();
    }
    sync();
  });
})();
