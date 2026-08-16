<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Vietnamese Odyssey — Project Rules for AI

## Dự án là gì?

"Sổ tay du hành" — trang web lưu kỷ niệm chuyến đi cho nhóm **5 người bạn**.
Mỗi chuyến đi là một **con dấu (stamp)** trên bản đồ Việt Nam hình chữ S.

**Tech stack:**
- Next.js 16 (App Router) · React 19 · TypeScript strict
- MongoDB + Mongoose (ODM)
- NextAuth v5 beta (Google OAuth)
- Cloudinary (lưu ảnh)
- Zod (validation)
- Vitest 2 + React Testing Library (test)
- Tailwind CSS v4
- pnpm (package manager — KHÔNG dùng npm/yarn)

---

## Cấu trúc thư mục — quy tắc bắt buộc

```
src/
├── app/              # Chỉ chứa routing (page.tsx, layout.tsx, route.ts)
│   └── api/          # API Route Handlers — gọi xuống features/*/services/
├── features/         # Business logic theo từng tính năng
│   ├── trips/        # components/ · hooks/ · services/ · types.ts
│   ├── map/
│   ├── gallery/
│   ├── quotes/
│   ├── members/
│   └── stats/
├── shared/           # Dùng chung toàn app (ui, layout, hooks)
└── lib/              # Cấu hình kỹ thuật thuần (KHÔNG chứa business logic)
    ├── db/mongoose.ts          # Singleton MongoDB connection
    ├── db/models/              # Mongoose schemas
    ├── auth/auth.config.ts     # NextAuth config
    ├── cloudinary.ts           # Cloudinary SDK init
    └── validations/            # Zod schemas (dùng cả client lẫn server)
```

**Quy tắc import:**
- Dùng alias `@/` thay cho đường dẫn tương đối (đã cấu hình trong tsconfig)
- `app/` KHÔNG được import trực tiếp từ `features/*/services/` — phải qua API route
- `features/` KHÔNG được import lẫn nhau (tránh circular dependency)

---

## Data Models (Mongoose)

### Trip
| Field | Type | Ghi chú |
|---|---|---|
| `title` | String | Tên chuyến đi |
| `location` | String | Tên địa danh |
| `startDate` / `endDate` | Date | |
| `coordinates` | `{lat, lng}` | Vị trí trên bản đồ |
| `stampNumber` | Number (unique) | Số thứ tự, tự tăng khi tạo |
| `members` | ObjectId[] | ref: Member |
| `dayLogs` | DayLog[] (embedded) | Nhật ký từng ngày |
| `coverPhoto` | String | Cloudinary URL |

### Member
| Field | Type | Ghi chú |
|---|---|---|
| `name` | String | Tên thành viên |
| `initial` | String | Chữ cái đầu (tự tính từ name) |
| `color` | String | Màu hex cho avatar chip |

### Quote
| Field | Type | Ghi chú |
|---|---|---|
| `text` | String | Câu nói |
| `author` | ObjectId | ref: Member |
| `trip` | ObjectId | ref: Trip |

---

## API Routes

| Method | Endpoint | Mục đích |
|---|---|---|
| GET/POST | `/api/trips` | Danh sách + tạo chuyến đi |
| GET/PUT/DELETE | `/api/trips/[tripId]` | Chi tiết chuyến đi |
| GET | `/api/members` | Danh sách thành viên |
| GET/POST | `/api/quotes` | Câu nói để đời |
| POST | `/api/upload` | Upload ảnh lên Cloudinary (FormData: file + tripId) |
| GET/POST | `/api/auth/[...nextauth]` | NextAuth handler |

**Pattern chuẩn cho mọi API route:**
```ts
// 1. Validate input bằng Zod
const parsed = SomeSchema.safeParse(body)
if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })

// 2. Gọi service
const result = await someService(parsed.data)

// 3. Trả về { data: result } hoặc { error: "..." }
return NextResponse.json({ data: result })
```

---

## Auth

- **Xem (public):** Ai cũng được — không cần đăng nhập
- **Chỉnh sửa (protected):** Chỉ 5 email trong `ALLOWED_EMAILS` env
- NextAuth v5: dùng `auth()` từ `@/lib/auth/auth.config` để check session
- Middleware chưa được thiết lập — cần thêm `middleware.ts` ở root nếu cần protect routes

---

## Testing

- Framework: **Vitest 2** + React Testing Library
- Config: `vitest.config.mts` (phải dùng `.mts`, không phải `.ts` — vì `@vitejs/plugin-react` là ESM-only)
- Setup: `vitest.setup.ts` import `@testing-library/jest-dom`
- **Test file đặt cạnh source file:** `foo.ts` → `foo.test.ts`
- Test thuần logic (utils, services) KHÔNG cần mock DB
- Chạy: `pnpm test` | `pnpm test:watch`

---

## Env Variables cần thiết

Xem `.env.local.example` để có đủ danh sách. Các key quan trọng:
- `MONGODB_URI` — MongoDB Atlas connection string
- `AUTH_SECRET` — generate bằng `openssl rand -base64 32`
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
- `ALLOWED_EMAILS` — 5 email cách nhau bằng dấu phẩy
- `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET`

---

## Những điều KHÔNG làm

- ❌ KHÔNG cài thêm state management (Redux, Zustand) — chưa cần thiết
- ❌ KHÔNG dùng `rm` để xóa file — dùng `trash` thay thế
- ❌ KHÔNG import `mongoose` trực tiếp trong `app/` — phải qua `lib/db/mongoose.ts`
- ❌ KHÔNG tạo model Mongoose mới mà không có Zod schema tương ứng trong `lib/validations/`
- ❌ KHÔNG hardcode email/credential — luôn dùng env vars
- ❌ KHÔNG dùng `npm` hay `yarn` — dự án dùng `pnpm`
