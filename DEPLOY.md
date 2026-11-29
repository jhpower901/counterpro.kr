# CounterPro 홈페이지 배포 가이드 (counterpro.kr)

## 1. 수정해야 할 항목 (`index.html`)
업로드 전 `index.html`에서 아래 3가지만 본인 정보로 수정하세요.
1. `010-0000-0000` → 실제 연락처
2. `contact@counterpro.kr` → 실제 이메일
3. `https://open.kakao.com/` → 카카오톡 오픈채팅 링크 (없으면 해당 줄 삭제)
4. (선택) 30초 시연 영상을 유튜브에 '일부공개'로 올린 뒤 `YOUR_VIDEO_ID` 주석을 해제해 연결

## 2. GitHub Pages 배포 순서
1. GitHub에서 새 저장소 생성 (예: `counterpro-site`, Public 권장)
2. 압축을 푼 모든 파일(`index.html`, `styles.css`, `CNAME`, `favicon.svg`, `assets/` 등)을 저장소 루트에 푸시
3. 저장소 `Settings` → `Pages` → Source: `Deploy from a branch` → `main` / `/ (root)` 저장
4. `Custom domain`에 `counterpro.kr` 확인 후, DNS 반영 완료 시 `Enforce HTTPS` 체크

## 3. 도메인 DNS 레코드 설정 (가비아 등 도메인 관리 페이지)
A 레코드 4개 추가 (호스트: `@`):
- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

(선택) `www.counterpro.kr`도 연결하려면 CNAME 레코드 추가:
- 호스트: `www` / 값: `<본인깃허브아이디>.github.io.`
