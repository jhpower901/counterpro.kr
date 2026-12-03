# CounterPro 홈페이지 배포 가이드 (counterpro.kr)

## 1. 콘텐츠 업데이트 참고
- **연락처**: `index.html`, `cases.html`에 반영 완료 (`010-4823-3099` / `cs@counterpro.kr`)
- **첫 화면 소개 영상**: `assets/demo/counterpro-demo.mp4`와 첫 장면 사진 `assets/demo/counterpro-demo-poster.jpg`. 지금 영상은 실제 매장 스크린샷 4장(게임 화면 블러)으로 만든 26초짜리. 실제 녹화본으로 바꿀 때는 같은 이름으로 두 파일만 교체 — H.264 MP4, 16:9(1280x720 권장), 10 MB 이하, 게임 화면은 흐리게 처리
- **로고·파비콘·공유 이미지**: `assets/brand/`(글자 로고 `counterpro-logo-on-dark.svg`, 공유 이미지 `og-image-1200x630.jpg`)와 루트의 `favicon.svg`·`favicon.ico`·`apple-touch-icon.png`. 원본·만드는 스크립트는 관제 앱 저장소 `docs/sales-prep/brand-kit/`(명함과 같은 글자 로고, Paperlogy Bold 윤곽선). 공유 이미지를 바꾸면 파일 이름도 바꿔야 카카오톡·페이스북이 옛 그림을 다시 쓰지 않음 — 이미 공유된 링크는 카카오 개발자 사이트의 "공유 디버거"에서 캐시 초기화
- **가맹 매장 현장 영상**: `cases.html` A매장 카드의 세 영상 — `assets/cases/store-a-counter.mp4`(카운터 관제), `store-a-mobile-vpn.mp4`(모바일 원격 제어), `store-a-room.mp4`(룸 키오스크 주문)와 같은 이름의 첫 장면 사진 `.jpg`. iPhone 원본(HDR)을 일반 화면 색으로 바꾸고, 게임 화면·사업자번호 스티커·Windows 정품 인증 문구·휴대폰 주소창은 흐리게, 소리와 위치(GPS) 등 메타데이터는 빼고 H.264 1280x720으로 다시 만든 것. 만드는 스크립트는 관제 앱 저장소 `docs/sales-prep/case-videos/`. 새 영상으로 바꿀 때도 같은 처리를 거칠 것
- **영상 재생 방식(두 페이지 공통)**: `assets/js/videos.js` 하나가 `data-autoplay`가 붙은 모든 영상을 같은 방식으로 재생 — 소리 없이 반복, 화면에 보이면 자동 재생, 벗어나면 멈춤, 오른쪽 위 둥근 버튼이나 영상을 누르면 일시정지/재생('동작 줄이기' 설정이면 자동 재생 안 함). 새 영상은 `<video … muted loop playsinline data-autoplay>` 뒤에 `<button type="button" class="video-toggle" aria-label="영상 재생">▶</button>`을 같은 상자 안에 두면 됨

## 2. GitHub Pages 배포 순서
1. 변경 파일(`index.html`, `cases.html`, `styles.css`, `CNAME`, `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `assets/` 등)을 `main` 브랜치에 커밋 후 푸시
2. 저장소 `Settings` → `Pages` → Source: `Deploy from a branch` → `main` / `/ (root)` 확인
3. `Custom domain`에 `counterpro.kr` 및 `Enforce HTTPS` 확인

## 3. 도메인 DNS 레코드 설정 (가비아 등 도메인 관리 페이지)
A 레코드 4개 추가 (호스트: `@`):
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

(선택) `www.counterpro.kr`도 연결하려면 CNAME 레코드 추가:
- 호스트: `www` / 값: `<본인깃허브아이디>.github.io.`
