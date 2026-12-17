# VSinger

버츄얼 유튜버 노래를 찾아보는 Expo 앱 모노레포입니다.

- 시작 가이드: [docs/getstarted.md](docs/getstarted.md)
- 요구사항: [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)
- 작업 히스토리: [docs/HISTORY.md](docs/HISTORY.md)
- **인프라·데이터 방향 (Supabase / 로컬 SQLite 등):** [docs/DIRECTION.md](docs/DIRECTION.md)
- HTML 안내: [docs/guide.html](docs/guide.html)

## 구조

- `apps/api` — Express + Prisma + SQLite (로컬 개발·관리자 API; 프로덕션은 DIRECTION.md 참고)
- `apps/mobile` — Expo (TypeScript) + Expo Router
- `apps/admin` — Vite + React 관리자 (OTP 예정)

## 실행

자세한 절차는 **[docs/getstarted.md](docs/getstarted.md)** 를 보세요.

```bash
npm install
npm run db:migrate && npm run db:seed
npm run api      # :3001
npm run mobile   # Expo
npm run admin    # :5173
```
