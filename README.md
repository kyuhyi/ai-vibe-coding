# AI 바이브코딩 랜딩 페이지

**단 하루 만에 나만의 파이썬 프로그램을 완성하는** AI 바이브코딩 무료 비밀특강을 소개하는 원스크롤 랜딩 페이지입니다.

## 🚀 주요 기능

- **미래지향적 다크 모드 디자인** (블랙/퍼플/화이트 컬러 스킴)
- **반응형 디자인** (모바일 퍼스트)
- **매력적인 Hero 섹션** (강렬한 헤드라인 + CTA)
- **스토리텔링 섹션** (문제 제기 → 해결책 제시)
- **이메일/카카오톡 리드 수집 폼**
- **사회적 증명** (수강생 후기 + 센터장 소개)
- **SEO 최적화** (메타태그, OG 태그, 사이트맵)
- **Supabase 연동** (폼 데이터 저장)

## 🛠 기술 스택

- **Frontend**: Next.js 15 (App Router), React 18, TypeScript
- **Styling**: TailwindCSS, Shadcn UI
- **Backend**: Next.js API Routes, Supabase
- **Deployment**: Vercel
- **Analytics**: Google Analytics 4 (옵션)

## 📦 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
```bash
cp .env.local.example .env.local
```

`.env.local` 파일을 편집하여 다음 값들을 설정하세요:
```env
# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Google Analytics (선택사항)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### 3. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

## 🗄 데이터베이스 설정 (Supabase)

### 1. Supabase 프로젝트 생성
1. [Supabase](https://supabase.com)에서 새 프로젝트 생성
2. 프로젝트 URL과 anon key를 `.env.local`에 추가

### 2. 테이블 생성
```sql
create table email_signups (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  created_at timestamp with time zone default now()
);

-- RLS (Row Level Security) 활성화
alter table email_signups enable row level security;

-- 모든 사용자가 삽입할 수 있도록 정책 생성
create policy "Anyone can insert email signups" on email_signups
  for insert with check (true);
```

### 3. API 라우트에서 Supabase 활성화
`src/app/api/signup/route.ts` 파일에서 주석 처리된 Supabase 코드를 활성화하세요.

## 🚀 Vercel 배포

### 1. GitHub 저장소와 연결
```bash
git add .
git commit -m "Initial commit"
git push
```

### 2. Vercel 배포
1. [Vercel](https://vercel.com)에 로그인
2. "Import Project" 클릭
3. GitHub 저장소 선택
4. 환경 변수 설정:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_GA_ID` (선택사항)
5. "Deploy" 클릭

## 📊 성능 최적화

- **이미지 최적화**: Next.js Image 컴포넌트 사용
- **폰트 최적화**: Inter 폰트 로드 최적화
- **CSS 최적화**: TailwindCSS 불필요한 스타일 제거
- **번들 최적화**: Turbopack 사용으로 빠른 개발/빌드

## 🎯 SEO 최적화

- **메타 태그**: 완벽한 메타 데이터 설정
- **OG 태그**: 소셜 미디어 공유 최적화
- **사이트맵**: 자동 생성 준비
- **로봇츠**: 검색 엔진 크롤링 최적화

## 📱 모바일 최적화

- **반응형 디자인**: 모든 디바이스에서 완벽한 표시
- **터치 친화적**: 버튼 크기 및 간격 최적화
- **빠른 로딩**: 모바일 네트워크 최적화

## 🔧 커스터마이징

### 색상 변경
`src/app/globals.css`에서 CSS 변수를 수정하여 색상을 변경할 수 있습니다.

### 콘텐츠 수정
각 섹션별 컴포넌트를 수정하여 콘텐츠를 변경할 수 있습니다:
- `src/components/hero-section.tsx`
- `src/components/story-section.tsx`
- `src/components/social-proof.tsx`
- `src/components/signup-form.tsx`

## 📈 성과 측정

### KPI 지표
- **방문자 수**: Google Analytics
- **폼 제출률**: Supabase 데이터
- **체류 시간**: 사용자 행동 분석
- **전환율**: 목표 달성 측정

## 🔧 트러블슈팅

### 자주 발생하는 문제

1. **Supabase 연결 오류**
   - 환경 변수가 올바르게 설정되었는지 확인
   - Supabase URL과 키가 유효한지 확인

2. **폼 제출 오류**
   - API 라우트가 제대로 작동하는지 확인
   - 네트워크 연결 상태 확인

3. **스타일 오류**
   - TailwindCSS가 제대로 로드되었는지 확인
   - CSS 변수가 올바르게 설정되었는지 확인

---

**AI 바이브코딩과 함께 성공적인 랜딩 페이지를 만들어보세요! 🚀**
