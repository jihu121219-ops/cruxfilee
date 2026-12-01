# CRUX — Discord 로그인 파일 공유

## config.json 설정

프로젝트 최상위 폴더의 `config.json`에 Discord 앱 정보를 입력하세요.

```json
{
  "clientId": "여기에_Discord_Client_ID",
  "clientSecret": "여기에_Discord_Client_Secret",
  "redirectUri": "http://localhost:3000/api/auth/callback/discord"
}
```

### Redirect URI 안내

`redirectUri`는 현재 실행 환경에서 사용할 Discord OAuth 콜백 주소를 기록하는 설정 항목입니다.
이 주소를 Discord Developer Portal → Applications → 내 앱 → OAuth2 → Redirects에도 **정확히 동일하게** 등록하고 Save Changes를 눌러야 합니다.

로컬 개발:
`http://localhost:3000/api/auth/callback/discord`

Vercel 배포:
`https://내-프로젝트.vercel.app/api/auth/callback/discord`

Vercel 배포 시에는 `config.json`의 `redirectUri`를 실제 배포 도메인으로 바꾸고, Discord Developer Portal에도 같은 주소를 등록하세요. OAuth 콜백 주소는 Auth.js가 요청의 호스트와 고정 경로 `/api/auth/callback/discord`를 이용해 처리하므로, config의 `redirectUri` 값만 바꾼다고 배포 도메인이 자동으로 설정되지는 않습니다.

## Discord 앱 정보 발급

1. https://discord.com/developers/applications 에서 앱을 생성합니다.
2. OAuth2 메뉴에서 Client ID와 Client Secret을 복사합니다.
3. OAuth2 → Redirects에 위의 콜백 주소를 등록합니다.
4. Save Changes를 누릅니다.

## Vercel 배포 시 필요한 환경변수

- `AUTH_SECRET`: Auth.js 세션 보안용 랜덤 문자열
- `BLOB_READ_WRITE_TOKEN`: Vercel Blob 스토리지 토큰
- `AUTH_DISCORD_ID` 및 `AUTH_DISCORD_SECRET`: 권장 배포 설정. `config.json`은 `.gitignore`에 포함되어 GitHub로 올라가지 않으므로 Vercel 환경변수로 등록하세요.

Vercel 프로젝트 → Settings → Environment Variables에 등록한 뒤 Redeploy합니다. Vercel Blob Store도 프로젝트에 연결해야 합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

`http://localhost:3000`에서 Discord 로그인을 테스트하세요.
