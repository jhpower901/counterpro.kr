# CounterPro 홈페이지 배포 가이드 (counterpro.kr)

## 1. 콘텐츠 업데이트 참고
- **연락처**: `index.html`, `cases.html`에 반영 완료 (`010-4823-3099` / `cs@counterpro.kr`)
- **시연 영상 (선택)**: 유튜브에 30초 시연 영상을 '일부공개'로 올린 뒤 `index.html`의 `YOUR_VIDEO_ID` 주석을 해제해 연결
- **가맹 매장 현장 사진**: 사진 준비 후 `assets/cases/store-a-counter.jpg`, `assets/cases/store-a-mobile-vpn.jpg`, `assets/cases/store-a-room.jpg` 경로에 추가하고 `cases.html`의 `<img>` 주석을 해제해 교체

## 2. GitHub Pages 배포 순서
1. 변경 파일(`index.html`, `cases.html`, `styles.css`, `CNAME`, `favicon.svg`, `assets/` 등)을 `main` 브랜치에 커밋 후 푸시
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
