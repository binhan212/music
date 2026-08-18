---
goal: Build the anonymous-first piano learning MVP with licensed content controls
version: 1.0
date_created: 2026-08-18
last_updated: 2026-08-18
owner: Product and Engineering
status: Planned
tags: [feature, nextjs, prisma, mysql, auth, piano, content-licensing]
---

# Introduction

![Status: Planned](https://img.shields.io/badge/status-Planned-blue)

Implement the Vietnamese piano-learning MVP defined by `F:\techlearn\music\docs\prd-piano-online-mvp.md`: anonymous-first learning, rights-cleared seed content, browser piano practice, and a protected content administration area.

## 1. Requirements & Constraints

- **REQ-001**: Use Next.js 16.0.4 App Router, TypeScript strict mode, Tailwind CSS, and shadcn/ui.
- **REQ-002**: Use MySQL 8 in Docker Compose and Prisma ORM; version-control every migration and seed script.
- **REQ-003**: Let users learn without login through a browser `anonymousId`; add account synchronization only after the anonymous flow works.
- **REQ-004**: Implement Course, Module, Lesson, Quiz, Song, SongSection, Progress, and AnalyticsEvent data.
- **REQ-005**: Support piano keyboard, pointer and touch input; use Tone.js only after a user gesture.
- **REQ-006**: Seed one rights-cleared, project-owned or CC0 song named `Chào Piano`.
- **REQ-007**: Use CKEditor 5 only in protected admin pages through client-only lazy loading.
- **SEC-001**: Validate all mutations with Zod on the server; enforce `ADMIN` authorization server-side.
- **SEC-002**: Sanitize CKEditor HTML through a server allow-list before persistence/rendering.
- **SEC-003**: Do not publish a song lacking license source, attribution, verified date, rights scope and publication approval.
- **CON-001**: Do not add password credentials, Redis, queue workers, microservices, MIDI scoring, or TanStack Query in MVP.
- **CON-002**: MusicBrainz is metadata-only; it cannot authorize audio, lyrics, sheet music, MIDI or note sequences.
- **PAT-001**: Place domain code in `src/features/<feature>` and keep Prisma/server code out of Client Components.

## 2. Implementation Steps

### Implementation Phase 1

- GOAL-001: Create reproducible local runtime and application foundation.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-001 | Create `package.json`, `tsconfig.json`, `next.config.ts`, `src/app`, `src/features`, `src/components`, `src/lib`, `prisma`, `public`, and `tests`; configure strict TypeScript and alias `@/*`. | ✅ | 2026-08-18 |
| TASK-002 | Create `docker-compose.yml` with pinned MySQL 8, named volume, healthcheck and `127.0.0.1:3306` binding; expose Adminer only in Compose profile `tools`. | ✅ | 2026-08-18 |
| TASK-003 | Create `.env.example`, `.gitignore`, `prisma.config.ts`, and `src/env.ts`; validate `DATABASE_URL` and `AUTH_SECRET` using Zod. | ✅ | 2026-08-18 |
| TASK-004 | Configure Tailwind, shadcn/ui, ESLint CLI, formatter, Vitest, Testing Library and Playwright; add independent `lint`, `test`, `test:e2e` scripts. | ✅ | 2026-08-18 |

### Implementation Phase 2

- GOAL-002: Create schema, migrations and rights-cleared seed content.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-005 | Create `prisma/schema.prisma` with Auth.js adapter models, Role, Course, Module, Lesson, Quiz, Question, Song, SongSection, UserProgress, QuizAttempt, SongProgress and AnalyticsEvent. | ✅ | 2026-08-18 |
| TASK-006 | Add `SongPublicationStatus` values `DRAFT`, `REQUESTED`, `PUBLISHED`, `ARCHIVED` and license fields `licenseType`, `licenseSourceUrl`, `attributionText`, `licenseVerifiedAt`, `licenseVerifiedBy`, `rightsScope`, `territory`, `licenseExpiresAt`. | ✅ | 2026-08-18 |
| TASK-007 | Create `src/lib/prisma.ts` singleton and repositories under `src/features/*/server`; public song repository must filter `PUBLISHED`. | ✅ | 2026-08-18 |
| TASK-008 | Create `prisma/seed.ts` containing the six-module beginner course, quiz data and `Chào Piano` with complete ownership/CC0 metadata and versioned note sequence. | ✅ | 2026-08-18 |

### Implementation Phase 3

- GOAL-003: Deliver public learning, progress, piano and song practice.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-009 | Implement `/`, `/learn`, `/learn/[courseSlug]`, `/learn/lessons/[lessonSlug]`, `/learn/songs/[songSlug]`, and `/progress` in App Router route groups. | ✅ | 2026-08-18 |
| TASK-010 | Create `src/features/identity/client/anonymous-id.ts` and server actions for validated anonymous progress updates. | ✅ | 2026-08-18 |
| TASK-011 | Create `PianoInput.ts`, `PianoKeyboard.tsx`, `PianoAudio.ts`, and `note-mapping.ts`; map C4–C5 for pointer/touch/keyboard and suppress repeat keydown attacks until keyup. | ✅ | 2026-08-18 |
| TASK-012 | Use Tone.js `start()` inside user gesture handling; lazy-load instrument resources and show audio-ready/fallback UI. | ✅ | 2026-08-18 |
| TASK-013 | Create `PracticePlayer.tsx` with section replay, 50%/100% tempo, expected-key highlighting, and user-confirmed song completion. | ✅ | 2026-08-18 |
| TASK-014 | Implement quiz UI with React Hook Form and Zod; persist score/attempt and determine lesson completion server-side. | ✅ | 2026-08-18 |

### Implementation Phase 4

- GOAL-004: Deliver protected administration and publication controls.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-015 | Create root `auth.ts` and `app/api/auth/[...nextauth]/route.ts`; configure a selected OAuth or magic-link provider only when synchronization is enabled; do not configure Credentials. |  |  |
| TASK-016 | Create `/admin` pages and `requireAdmin()` server helper; protect every content mutation and admin read. |  |  |
| TASK-017 | Create `CkeditorLessonEditor.tsx` and `CkeditorClientOnly.tsx` using `next/dynamic` with `ssr: false`; import only from admin pages. |  |  |
| TASK-018 | Create `sanitize-lesson-html.ts` with an HTML allow-list; sanitize before save and use only sanitized output in learner renderer. |  |  |
| TASK-019 | Create `song-publication-service.ts`; reject `PUBLISHED` if rights fields are incomplete and retain popular-song requests as `REQUESTED`. |  |  |

### Implementation Phase 5

- GOAL-005: Validate quality, safety, accessibility and release readiness.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-020 | Record course, lesson, sampled piano, quiz and song funnel events without storing personally linked raw keystroke streams. |  |  |
| TASK-021 | Add unit tests for keyboard mapping, repeat suppression, quiz score, lesson unlock, note parser, HTML sanitizer and song publication gate. |  |  |
| TASK-022 | Add Playwright E2E: anonymous user starts course, plays piano, completes lesson/quiz, completes `Chào Piano`, and sees progress. |  |  |
| TASK-023 | Add Playwright authorization tests: learner cannot access admin; non-admin mutation fails; `DRAFT`/`REQUESTED` songs never appear publicly. |  |  |
| TASK-024 | Test keyboard-only flow, 320 px viewport, desktop, Chrome/Edge/Firefox/Safari audio initialization, then run `lint`, `test`, `test:e2e`, and `build`. |  |  |
| TASK-025 | Create `README.md` with Docker, migration, seed, test, environment and per-asset license-verification procedures. |  |  |

## 3. Alternatives

- **ALT-001**: Use free streaming APIs for Vietnamese/popular lesson content. Rejected: catalog/metadata APIs do not grant reproduction or arrangement rights.
- **ALT-002**: Credentials/password in MVP. Rejected: anonymous-first plus OAuth/magic link later avoids password security scope.
- **ALT-003**: Microservices, Redis and workers. Rejected: modular Next.js monolith meets MVP requirements with lower operations cost.
- **ALT-004**: MIDI auto-scoring. Rejected: visual guidance and completion validate core learning demand first.

## 4. Dependencies

- **DEP-001**: Docker 29.2.1 and Docker Compose v5.0.2 verified locally.
- **DEP-002**: Node.js v24.14.0, npm 11.9.0 and pnpm 11.5.2 verified locally.
- **DEP-003**: Verified ownership/CC0 declaration for `Chào Piano` and each distributed asset.
- **DEP-004**: OAuth/email provider, hosting, analytics, error tracking and object storage selection before beta where applicable.

## 5. Files

- **FILE-001**: `F:\techlearn\music\docker-compose.yml` — local MySQL runtime.
- **FILE-002**: `F:\techlearn\music\prisma\schema.prisma` — relational and Auth.js schema.
- **FILE-003**: `F:\techlearn\music\prisma\seed.ts` — rights-cleared course/song seed.
- **FILE-004**: `F:\techlearn\music\src\features\piano\client\PianoAudio.ts` — Tone.js implementation.
- **FILE-005**: `F:\techlearn\music\src\features\content\server\sanitize-lesson-html.ts` — XSS boundary.
- **FILE-006**: `F:\techlearn\music\src\features\songs\server\song-publication-service.ts` — rights publication gate.
- **FILE-007**: `F:\techlearn\music\tests\e2e\learning-flow.spec.ts` — core learner E2E.
- **FILE-008**: `F:\techlearn\music\README.md` — exact local and license workflow.

## 6. Testing

- **TEST-001**: `npm run lint`, `npm run test`, `npm run test:e2e` and `npm run build` exit with code 0.
- **TEST-002**: Tests use a dedicated MySQL test database, never the developer database.
- **TEST-003**: Test blocks publication with incomplete rights metadata and filters non-published songs from public queries.
- **TEST-004**: Test repeated `keydown` generates only one note attack until matching `keyup`.
- **TEST-005**: Manual test confirms audio starts only after explicit interaction and fallback works when audio fails.

## 7. Risks & Assumptions

- **RISK-001**: Popular Vietnamese songs are copyrighted. Mitigation: request-only status until direct/open license is verified.
- **RISK-002**: CKEditor can create stored XSS. Mitigation: server allow-list sanitization.
- **RISK-003**: Browser autoplay blocks audio. Mitigation: user-gesture `Tone.start()` and readiness UI.
- **RISK-004**: Local anonymous progress may be cleared. Mitigation: disclose limitation and add later account migration.
- **ASSUMPTION-001**: Initial release ships only `Chào Piano`, owned by the project or CC0.
- **ASSUMPTION-002**: MVP excludes passwords, MIDI, automatic scoring and paid content.

## 8. Related Specifications / Further Reading

- [Product requirements document](../docs/prd-piano-online-mvp.md)
- [Next.js App Router](https://nextjs.org/docs/app/getting-started/installation)
- [Auth.js for Next.js](https://authjs.dev/getting-started/installation?framework=next-js)
- [Prisma MySQL](https://www.prisma.io/docs/orm/overview/databases/mysql)
- [Tone.js](https://tonejs.github.io/)
- [MusicBrainz API](https://musicbrainz.org/doc/MusicBrainz_API)
- [Wikimedia Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia)