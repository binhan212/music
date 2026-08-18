# PRD — Nền tảng học piano online miễn phí (MVP)

**Phiên bản:** 0.2  
**Trạng thái:** Bản nháp để phê duyệt phạm vi  
**Ngày:** 18/08/2026  
**Chủ sản phẩm:** TBD  
**Tên sản phẩm tạm thời:** Piano Bắt Đầu

## 1. Executive Summary

### 1.1. Problem Statement

Người hoàn toàn mới muốn học piano thường không biết bắt đầu từ đâu, phải ghép nhiều nguồn rời rạc cho nhạc lý, tư thế, luyện ngón và bài hát. Các công cụ piano ảo hiện có thường thiếu lộ trình và phản hồi thực hành, khiến người học khó duy trì đến lúc chơi được một bài hoàn chỉnh.

### 1.2. Proposed Solution

Xây dựng website responsive, miễn phí, dẫn dắt người mới theo một lộ trình cơ bản gồm bài giảng ngắn, nhạc lý nền tảng, piano ảo và bài hát thực hành. Người học có thể học bằng chuột/cảm ứng hoặc bàn phím máy tính, luyện từng đoạn, sau đó hoàn thành một bài hát đơn giản mà không bắt buộc sở hữu đàn thật.

### 1.3. Mục tiêu sản phẩm

1. Giúp người chưa biết piano hoàn thành lộ trình nhập môn và chơi được ít nhất một bài hát đơn giản.
2. Giảm rào cản bắt đầu bằng nội dung miễn phí, không yêu cầu thiết bị MIDI hoặc thông tin thanh toán.
3. Tạo nền tảng nội dung và dữ liệu tiến độ có thể mở rộng sang kết nối MIDI, nhiều bài hát và lộ trình nâng cao.

### 1.4. Success Criteria / KPI

Đo trong 90 ngày đầu sau khi ra mắt MVP. Các ngưỡng bên dưới là mục tiêu ban đầu và phải được hiệu chỉnh sau 2 tuần có dữ liệu thực tế.

| KPI | Định nghĩa | Mục tiêu |
| --- | --- | --- |
| Tỷ lệ hoàn tất mục tiêu chính | Người bắt đầu lộ trình hoàn thành tất cả bài bắt buộc và đánh dấu hoàn thành ít nhất 1 bài hát | >= 20% |
| Tỷ lệ kích hoạt | Người mở bài học đầu tiên thực hiện ít nhất 1 lần bấm phím trên piano ảo trong phiên đầu | >= 60% |
| Hoàn tất bài học đầu | Người bắt đầu hoàn tất bài học đầu tiên | >= 45% |
| Chất lượng bài kiểm tra nhạc lý | Tỷ lệ trả lời đúng trung bình ở quiz cuối mô-đun | >= 70% |
| Hiệu năng tương tác đàn | Độ trễ từ thao tác phím đến lúc UI/audio bắt đầu, trên thiết bị mục tiêu | p95 < 100 ms |

## 2. User Experience & Functionality

### 2.1. Người dùng mục tiêu

| Persona | Bối cảnh | Nhu cầu | Rào cản |
| --- | --- | --- | --- |
| Linh — người mới tự học | 16–35 tuổi, chưa từng học piano, dùng điện thoại hoặc laptop | Có lộ trình rõ ràng, học nhanh 10–20 phút/lần, chơi được bài thật | Không biết nhạc lý; chưa có đàn; sợ nội dung quá khó |
| Minh — người đang cân nhắc mua đàn | Có laptop, có thể chưa sở hữu keyboard | Thử trải nghiệm phím đàn và hiểu kiến thức cơ bản trước khi đầu tư | Không muốn trả phí hoặc cài ứng dụng |

**Đối tượng chính của MVP:** người hoàn toàn mới bắt đầu.  
**Thiết bị ưu tiên:** desktop/laptop cho trải nghiệm bàn phím máy tính; mobile/tablet phải hỗ trợ học nội dung và chạm piano ảo đầy đủ ở mức cơ bản.

### 2.2. Hành trình người dùng chính

1. Người dùng vào trang chủ, thấy lời hứa giá trị, thời lượng lộ trình và nút bắt đầu miễn phí.
2. Người dùng bắt đầu lộ trình; có thể chọn học không tài khoản. Hệ thống lưu tiến độ cục bộ và mời tạo tài khoản để đồng bộ (nếu chức năng tài khoản được triển khai).
3. Người dùng hoàn thành tuần tự các bài: làm quen piano, tư thế/ngón, nốt nhạc, nhịp, hợp âm cơ bản.
4. Trong mỗi bài, người dùng đọc/xem nội dung ngắn, nghe ví dụ và bấm phím theo hướng dẫn.
5. Người dùng làm quiz hoặc bài thực hành; đạt điều kiện thì mở bài tiếp theo.
6. Người dùng mở một bài hát, luyện theo từng đoạn với tốc độ chậm, sau đó chơi toàn bài.
7. Người dùng nhận trạng thái hoàn thành, tiến độ lộ trình và gợi ý bài tiếp theo.

### 2.3. Phạm vi nội dung MVP

Lộ trình **“Piano cho người mới: chơi bài đầu tiên”** gồm tối đa 6 mô-đun, tổng thời lượng tự học mục tiêu 90–150 phút:

1. Làm quen với bàn phím piano và tên nốt C–B.
2. Tư thế, số ngón và cách bấm phím cơ bản.
3. Nhịp/phách, đếm 4/4 và độ dài nốt cơ bản.
4. Đọc giai điệu một tay trong quãng giới hạn đã dạy.
5. Hợp âm cơ bản hoặc đệm tay trái tối giản phù hợp với bài hát chọn.
6. Luyện và hoàn thành 1 bài hát thuộc public domain hoặc có giấy phép sử dụng hợp lệ.

Mỗi bài học có: mục tiêu, nội dung hướng dẫn, ví dụ âm thanh/hình ảnh, ít nhất một thao tác thực hành hoặc quiz, tiêu chí hoàn thành và liên kết tới bài tiếp theo.

### 2.4. User stories và acceptance criteria

#### US-01 — Khám phá lộ trình

**User story:** Là một người mới, tôi muốn biết lộ trình gồm những gì và mất bao lâu để quyết định có bắt đầu học hay không.

**Acceptance criteria:**
- Trang giới thiệu hiển thị rõ “miễn phí”, đối tượng người mới, số mô-đun, thời lượng ước tính và kết quả “chơi được 1 bài hát”.
- Người dùng mở được danh sách mô-đun và trạng thái khóa/mở trước khi học.
- Nút “Bắt đầu học” đưa người dùng đến bài đầu tiên trong tối đa 2 thao tác.
- Không yêu cầu nhập thông tin thanh toán ở bất kỳ bước nào.

#### US-02 — Học bài giảng cơ bản

**User story:** Là một người mới, tôi muốn học bài ngắn theo từng bước để không bị quá tải kiến thức.

**Acceptance criteria:**
- Mỗi bài hiển thị mục tiêu, thời lượng ước tính và nội dung chia thành các bước rõ ràng.
- Một bài MVP có thời lượng đọc/xem và thực hành mục tiêu không quá 20 phút.
- Người học có thể chuyển bước trước/sau mà không mất vị trí hiện tại.
- Hoàn thành bài cập nhật tiến độ và mở/gợi ý bài kế tiếp theo quy tắc lộ trình.

#### US-03 — Chơi piano ảo

**User story:** Là người chưa có đàn, tôi muốn bấm piano ảo bằng chuột, chạm hoặc bàn phím máy tính để thực hành ngay.

**Acceptance criteria:**
- Piano ảo có tối thiểu 1 quãng âm (C4–C5), gồm phím trắng và phím đen đúng thứ tự.
- Người học có thể kích hoạt phím bằng click/tap; trên desktop, các phím được gán nhãn bàn phím máy tính và hỗ trợ kích hoạt bằng keydown.
- Phím đang phát có trạng thái hình ảnh rõ ràng; mỗi lần bấm phát đúng nốt tương ứng.
- Không phát lặp nốt liên tục khi người dùng giữ phím hoặc keydown lặp từ hệ điều hành.
- Điều khiển âm lượng và bật/tắt nhãn nốt có thể truy cập được bằng bàn phím.
- Trên thiết bị mục tiêu, p95 độ trễ phản hồi hình ảnh/âm thanh dưới 100 ms trong điều kiện mạng thông thường sau khi audio asset đã tải.

#### US-04 — Học nhạc lý cơ bản

**User story:** Là người mới, tôi muốn kiểm tra nhanh kiến thức về nốt và nhịp để biết mình đã sẵn sàng thực hành chưa.

**Acceptance criteria:**
- Mỗi mô-đun nhạc lý có quiz 3–5 câu, hỗ trợ ít nhất dạng chọn một đáp án.
- Hệ thống phản hồi đúng/sai ngay sau khi trả lời và hiển thị giải thích ngắn.
- Người học nhìn thấy điểm và có thể làm lại quiz.
- Điểm quiz, số lần làm và trạng thái hoàn thành được lưu vào tiến độ.

#### US-05 — Luyện chơi bài hát

**User story:** Là người mới, tôi muốn luyện một bài hát theo từng đoạn và tốc độ chậm để có thể tự chơi hết bài.

**Acceptance criteria:**
- Có ít nhất 1 bài hát được công bố rõ nguồn giấy phép trong metadata nội dung.
- Màn hình bài hát hiển thị tên bài, mục tiêu, đoạn luyện, chuỗi nốt/hợp âm và phím cần bấm được highlight trên piano ảo.
- Người học có thể chọn ít nhất hai tốc độ luyện (ví dụ 50% và 100%) và phát lại đoạn hiện tại.
- Người học có thể chuyển giữa từng đoạn và chế độ toàn bài.
- Khi người học hoàn thành tiêu chí bài hát do nội dung định nghĩa, hệ thống đánh dấu hoàn thành và cập nhật KPI funnel.
- MVP cho phép xác nhận hoàn thành theo thao tác người học; tự động chấm độ chính xác thời gian thực là chức năng sau MVP.

#### US-06 — Theo dõi và khôi phục tiến độ

**User story:** Là người học, tôi muốn biết mình đang học đến đâu và tiếp tục từ vị trí trước đó.

**Acceptance criteria:**
- Trang lộ trình hiển thị số bài đã hoàn thành/tổng số bài và phần trăm tiến độ.
- Khi quay lại, người học có nút “Tiếp tục học” dẫn tới bài chưa hoàn thành gần nhất.
- Với chế độ không tài khoản, tiến độ được lưu trên cùng trình duyệt và nêu rõ giới hạn không đồng bộ thiết bị.
- Nếu có tài khoản trong MVP, tiến độ đồng bộ sau khi đăng nhập và người dùng có thể tiếp tục trên thiết bị khác.

### 2.5. Yêu cầu chức năng

| Mã | Yêu cầu |
| --- | --- |
| FR-01 | Cung cấp trang chủ, trang lộ trình, danh sách/chỉ tiết bài học, piano ảo, quiz, màn hình luyện bài hát và trang tiến độ. |
| FR-02 | Nội dung bài học được quản trị dưới dạng dữ liệu có cấu trúc, không hard-code trong UI. |
| FR-03 | Piano ảo hỗ trợ Web Audio hoặc cơ chế audio trên trình duyệt tương đương, chỉ khởi tạo âm thanh sau tương tác người dùng để tuân thủ chính sách autoplay. |
| FR-04 | Hệ thống ghi nhận sự kiện funnel tối thiểu: bắt đầu lộ trình, mở bài, thao tác phím đầu tiên, hoàn thành bài, nộp quiz, mở bài hát và hoàn thành bài hát. |
| FR-05 | Nội dung bài hát phải lưu tác giả/nguồn/loại giấy phép; chỉ xuất bản tài nguyên có quyền sử dụng hợp lệ. |
| FR-06 | Giao diện hỗ trợ tiếng Việt là ngôn ngữ mặc định; kiến trúc nội dung phải cho phép thêm ngôn ngữ sau này. |
| FR-07 | Website hoạt động trên phiên bản hiện hành và một phiên bản trước đó của Chrome, Edge, Firefox và Safari; layout responsive từ chiều rộng 320 px. |
| FR-08 | Không xuất bản audio, lyrics, hợp âm, bản nhạc, MIDI hoặc note sequence chuyển soạn từ bài hát có bản quyền nếu chưa có quyền sử dụng/chuyển soạn bằng văn bản hoặc giấy phép mở phù hợp. |
| FR-09 | Với asset bên thứ ba, lưu nguồn gốc, tác giả/người cấp phép, URL nguồn, loại license, yêu cầu attribution và bằng chứng kiểm tra license trước khi publish. |

### 2.6. Yêu cầu phi chức năng

- **Accessibility:** thao tác chính bằng bàn phím; focus hiển thị rõ; vùng tương tác có nhãn truy cập; màu trạng thái không là tín hiệu duy nhất; nội dung văn bản có tương phản tối thiểu WCAG AA.
- **Hiệu năng:** trang nội dung chính đạt LCP p75 < 2.5 giây trên kết nối 4G mô phỏng; JavaScript/audio tải theo nhu cầu để không chặn bài học lý thuyết.
- **Khả dụng:** nếu audio chưa sẵn sàng hoặc trình duyệt chặn audio, hiển thị hướng dẫn khởi tạo âm thanh và vẫn hiển thị phản hồi trực quan cho phím.
- **Độ tin cậy dữ liệu:** thao tác cập nhật tiến độ có cơ chế retry/thông báo khi lưu thất bại; không báo đã lưu thành công khi request thất bại.

### 2.7. Non-goals (ngoài MVP)

- Học trực tiếp với giáo viên, đặt lịch, gọi video hoặc chấm bài bởi người thật.
- Thanh toán, gói premium, marketplace, quảng cáo hay tính năng kiếm tiền.
- Bắt buộc kết nối MIDI, nhận diện âm thanh từ microphone hoặc tự động chấm biểu cảm/nhịp chính xác thời gian thực.
- Thư viện bài hát lớn, bản nhạc có bản quyền chưa được cấp phép, hoặc tính năng tải bản nhạc không có quyền phát hành.
- Mạng xã hội, bảng xếp hạng, thi đấu, chat hoặc hệ thống huy hiệu phức tạp.
- Ứng dụng iOS/Android native và chế độ offline hoàn chỉnh.

## 3. AI System Requirements

Không áp dụng cho MVP. Sản phẩm không cần AI để cung cấp bài giảng, piano ảo, quiz hoặc luyện bài hát đầu tiên.

Các khả năng AI tiềm năng sau MVP (không cam kết): gợi ý bài luyện theo lỗi người học, tạo bài quiz có kiểm duyệt biên tập, hoặc phân tích bản ghi MIDI. Mọi tính năng AI sau này phải có bộ dữ liệu đánh giá, cơ chế giải thích, quyền từ chối dùng dữ liệu và kiểm thử không làm sai kiến thức nhạc lý.

## 4. Technical Specifications

### 4.1. Architecture Overview

**Trạng thái công nghệ:** Stack ứng dụng đã được chốt; workspace chưa có mã nguồn hoặc repository Git. Kiến trúc dưới đây là quyết định cho MVP, trừ các mục được ghi rõ `TBD`.

| Mảng | Quyết định MVP | Ghi chú |
| --- | --- | --- |
| Web application | Next.js 16.0.4, App Router | Modular monolith; ưu tiên React Server Components, Server Actions/Route Handlers cho thao tác server. Không tách microservice ở MVP. |
| Ngôn ngữ | TypeScript, bật strict mode | Dùng path alias `@/*`; không dùng `any` cho schema nội dung/tiến độ. |
| UI | Tailwind CSS + shadcn/ui | shadcn/ui là mã nguồn component nằm trong dự án, không phải runtime UI framework. Giữ design token tập trung qua Tailwind/CSS variables. |
| Dữ liệu | MySQL 8 + Prisma ORM | MySQL chạy bằng Docker Compose ở local; schema và migration được version control. |
| Xác thực | Auth.js / NextAuth.js v5 | Học khách là luồng mặc định; tài khoản phục vụ đồng bộ tiến độ. Ưu tiên Google OAuth hoặc magic link, không dùng password ở bản đầu trừ khi có yêu cầu nghiệp vụ. |
| Form | React Hook Form + Zod | Dùng Zod cho validation dùng chung client/server; server phải validate lại mọi input. |
| CMS editor | CKEditor 5 | Chỉ ở vùng quản trị nội dung; component client-only và lazy-load, không import vào trang learner. |
| Local runtime | Docker Compose | Docker hóa MySQL; chạy app Next.js trực tiếp ở local để hot reload. Docker hóa toàn app là tùy chọn cho môi trường preview/production. |

```text
Trình duyệt responsive
  ├─ UI bài học / lộ trình / tiến độ
  ├─ Piano engine (keyboard/touch/mouse → visual state → audio engine)
  ├─ Lesson & song practice engine (dữ liệu nội dung → bước luyện → highlight phím)
  └─ Analytics client
          │
          ├─ Content API / CMS (mô-đun, bài học, quiz, bài hát, asset, license)
          ├─ Progress API (người dùng, trạng thái bài, điểm quiz, hoàn thành bài hát)
          └─ Analytics store (sự kiện funnel, không lưu dữ liệu nhạy cảm)
```

**Nguyên tắc triển khai:** UI đọc nội dung qua schema; engine piano tách khỏi màn hình bài học; audio asset tải lazy; tiến độ offline-first trong MVP nếu chưa có backend xác thực.

**Ranh giới Server/Client:** page/layout và truy vấn Prisma mặc định ở Server Components. Piano engine, Web Audio, keyboard/touch input, React Hook Form, CKEditor và các tương tác thời gian thực là Client Components. Không import Prisma, biến môi trường bí mật hoặc logic phân quyền server vào Client Component.

### 4.2. Mô hình dữ liệu tối thiểu

| Entity | Trường thiết yếu |
| --- | --- |
| Course | id, slug, title, description, level, locale, estimatedMinutes, published |
| Module | id, courseId, order, title, objective |
| Lesson | id, moduleId, order, title, estimatedMinutes, blocks, completionRule, published |
| Quiz | id, lessonId, questions, passScore |
| Question | id, quizId, prompt, options, correctOptionId, explanation |
| Song | id, title, composer, licenseType, licenseSourceUrl, attributionText, licenseVerifiedAt, rightsScope, territory, publicationStatus, sections, defaultTempo |
| SongSection | id, songId, order, title, noteSequence, practiceTempos |
| UserProgress | anonymousId/userId, lessonId, status, lastStep, completedAt |
| QuizAttempt | anonymousId/userId, quizId, score, answers, submittedAt |
| SongProgress | anonymousId/userId, songId, sectionId, status, completedAt |
| AnalyticsEvent | eventName, anonymousId/userId (nếu có), sessionId, entityId, occurredAt, properties |

`noteSequence` cần biểu diễn tối thiểu: nốt (ví dụ C4), thời điểm bắt đầu, độ dài, tay/gợi ý ngón tùy nội dung. Schema phải được version hóa để tránh làm hỏng bài hát đã xuất bản khi mở rộng.

Song có `publicationStatus`: `DRAFT`, `REQUESTED`, `PUBLISHED`, `ARCHIVED`. `PUBLISHED` chỉ hợp lệ khi metadata license bắt buộc được kiểm tra theo loại nguồn; learner query chỉ trả về `PUBLISHED`.

### 4.3. Integration Points

| Hạng mục | MVP | Ghi chú |
| --- | --- | --- |
| Xác thực | Tùy chọn / TBD | Cho phép bắt đầu không tài khoản; tài khoản chỉ cần khi đồng bộ đa thiết bị. |
| CMS/nội dung | Bắt buộc ở mức dữ liệu có cấu trúc | Có thể là file nội dung được version control ở giai đoạn đầu hoặc headless CMS sau khi có nhu cầu biên tập. |
| Audio | Bắt buộc | Sample audio có quyền sử dụng hợp lệ hoặc Web Audio synthesis; preload có kiểm soát. |
| Analytics | Bắt buộc | Công cụ TBD; phải đáp ứng danh sách sự kiện FR-04. |
| MIDI | Không thuộc MVP | Thiết kế piano engine để bổ sung MIDI input mà không thay đổi schema bài học. |

### 4.4. Quyết định triển khai bổ sung

#### Xác thực và tiến độ học

- Mọi người dùng được bắt đầu học không cần đăng nhập. Client tạo `anonymousId` ngẫu nhiên; tiến độ được lưu local trước và có thể lưu server theo anonymous identity nếu cần analytics/funnel.
- Khi người học chọn đăng nhập, thực hiện quy trình liên kết/di trú rõ ràng tiến độ anonymous sang `userId`; không tự ghi đè tiến độ tài khoản đã có.
- Auth.js v5 đặt `auth.ts` ở root và Route Handler ở `app/api/auth/[...nextauth]/route.ts`. Với Next.js 16, nếu cần bảo vệ route qua middleware-style integration, file sử dụng tên `proxy.ts`, không phải `middleware.ts`.
- Nếu cần database session, dùng Prisma Adapter và model Auth.js chính thức. Session phải được kiểm tra ở server cho toàn bộ route `/admin/**` và mọi mutation quản trị.
- Không triển khai Credentials/password trong MVP. Nếu nghiệp vụ bắt buộc password ở phiên bản sau, dùng Argon2id, email verification, reset password, rate limiting theo IP/tài khoản và tuyệt đối không lưu mật khẩu plaintext.

#### Quản trị nội dung và CKEditor 5

- Tạo khu vực `/admin` phân quyền `ADMIN` để quản lý Course, Module, Lesson, Quiz và Song; learner không được gọi mutation nội dung.
- CKEditor 5 chạy trong Client Component và được tải bằng `next/dynamic` với `{ ssr: false }`, do editor phụ thuộc browser API. Cấu hình toolbar tối thiểu để giảm bundle.
- CKEditor 5 có mô hình giấy phép GPL hoặc commercial tùy cách sử dụng/tính năng. Phải xác nhận giấy phép trước khi phát hành; không mặc định dùng plugin premium/collaboration.
- Lưu HTML bài học có version và sanitize ở server bằng allow-list trước khi ghi database; khi render, chỉ render HTML đã sanitize. Không tin cậy HTML từ editor để tránh stored XSS.
- Media upload không lưu trực tiếp blob audio/hình ảnh trong MySQL. Lưu metadata/URL trong DB; dùng object storage tương thích S3 khi cần upload (MinIO cho local là tùy chọn, dịch vụ object storage ở production là TBD).

#### Chính sách nguồn nhạc và dữ liệu bài hát

- MVP chỉ dùng giai điệu/arrangement tự sáng tác, public domain, hoặc Creative Commons/giấy phép thương mại xác nhận rõ quyền dùng và quyền chuyển soạn cho ứng dụng học piano.
- API metadata không cấp quyền sao chép audio, lyrics, sheet music, MIDI hoặc chuyển soạn bài hát thành note sequence. Không nhúng/crawl audio từ YouTube, Spotify, Zing MP3, NhacCuaTui hay nền tảng tương tự để làm lesson nếu không có thỏa thuận quyền phù hợp.
- MusicBrainz chỉ dùng tùy chọn cho metadata/discovery, không phải nội dung lesson. Gọi server-side, cache kết quả, gửi User-Agent định danh ứng dụng và tuân thủ rate limit/điều khoản tại thời điểm tích hợp.
- Openverse/Wikimedia Commons chỉ dùng để tìm asset minh họa/audio có license mở. Kiểm tra license của từng file tại nguồn; hiển thị attribution và link license khi điều khoản yêu cầu.
- Bài nổi tiếng/nhạc trẻ Việt Nam chỉ tạo entry `REQUESTED` trong admin để theo dõi nhu cầu. Entry không có license đã kiểm tra không được `PUBLISHED`, không xuất hiện ở learner app và không được dùng để tạo/nhập note sequence.
- Seed MVP dùng bài luyện gốc ngắn, vui tươi mang tên **“Chào Piano”**, do đội dự án sở hữu quyền hoặc phát hành CC0. Bài này không được gắn nhãn là bài nổi tiếng.

#### Piano/audio và dữ liệu bài hát

- Bổ sung **Tone.js** cho piano practice engine: lập lịch note sequence, metronome và tempo ổn định trên Web Audio. Chỉ tải module/audio sau tương tác đầu tiên hoặc khi mở màn luyện để không ảnh hưởng LCP.
- Tách `PianoInput` (mouse/touch/keyboard; có thể thêm MIDI) khỏi `PianoAudio` và `PracticeEvaluator`. MVP chỉ có visual guidance và xác nhận hoàn thành; evaluator chấm real-time để giai đoạn sau.
- Audio sample/font phải có metadata license trong DB/asset manifest. Không nhúng audio từ nguồn không kiểm soát quyền sử dụng.

#### Observability, bảo mật và chất lượng

- Dùng validation biến môi trường (khuyến nghị `@t3-oss/env-nextjs` + Zod) để fail-fast khi thiếu `DATABASE_URL`, `AUTH_SECRET`, OAuth credentials và các URL public cần thiết.
- Dùng rate limiting cho Auth routes, admin mutations và upload endpoint. Nhà cung cấp/triển khai cụ thể là `TBD`; không cần Redis ở MVP nếu nền tảng hosting có giải pháp phù hợp.
- Thiết lập Content Security Policy phù hợp cho script/audio/image origin; đặc biệt kiểm thử CSP với CKEditor admin.
- Bổ sung error tracking (Sentry hoặc lựa chọn tương đương, `TBD`) trước beta để theo dõi lỗi audio, auth và mutation production.
- Dùng ESLint CLI riêng trong CI vì Next.js 16 không tự chạy lint khi `next build`; dùng Prettier hoặc Biome để định dạng nhất quán.
- Test: Vitest + Testing Library (unit/component), Playwright (E2E), và Prisma test database riêng. Không chạy test trên database local dùng để phát triển.

#### Docker local

- `docker-compose.yml` chỉ cần service `mysql` cho MVP; mount named volume để giữ dữ liệu, healthcheck và port bind `127.0.0.1:3306` để không mở database ra LAN ngoài ý muốn.
- Dùng image MySQL 8 đã pin minor version/digest phù hợp; không dùng tag `latest`. Credentials local đặt trong `.env` không commit; có `.env.example` không chứa secret.
- Có thể thêm Adminer chỉ trong compose profile `tools` để xem dữ liệu local; không dùng/triển khai Adminer ở production.
- Luồng local: `docker compose up -d mysql` → chờ healthcheck → `prisma migrate dev` → seed nội dung mẫu → `next dev`. Dùng `prisma migrate deploy` ở preview/production, không dùng `migrate dev`.

### 4.5. Security & Privacy

- Thu thập dữ liệu tối thiểu: tiến độ học, điểm quiz, sự kiện sử dụng ẩn danh; không thu thập dữ liệu thanh toán trong MVP.
- Nếu dùng tài khoản, mật khẩu không được tự triển khai/lưu plaintext; sử dụng nhà cung cấp xác thực hoặc chuẩn bảo mật phù hợp.
- Công bố chính sách quyền riêng tư trước khi triển khai analytics production; nêu loại dữ liệu, mục đích, thời gian lưu và cách yêu cầu xóa.
- Không ghi nội dung phím bấm gắn với định danh cá nhân vào analytics nếu không cần cho KPI; chỉ lưu sự kiện tổng hợp khi có thể.
- Kiểm tra và lưu bằng chứng license cho audio, hình ảnh, bản nhạc và bài hát trước khi xuất bản.

### 4.6. Dependencies đề xuất và không đề xuất

| Mức ưu tiên | Thư viện/dịch vụ | Lý do |
| --- | --- | --- |
| Nên thêm ngay | Tone.js | Web Audio scheduling/tempo/metronome cho piano và bài hát. |
| Nên thêm ngay | Prisma Adapter tương thích Auth.js v5 | Chỉ khi bật tài khoản/database session. |
| Nên thêm ngay | `sanitize-html` hoặc thư viện server-side tương đương | Sanitize HTML CKEditor trước khi lưu/render. |
| Nên thêm ngay | `@t3-oss/env-nextjs` | Validate env bằng Zod, tránh lỗi cấu hình runtime. |
| Nên thêm ngay | Vitest, Testing Library, Playwright | Bao phủ logic piano/quiz và luồng học end-to-end. |
| Có điều kiện | MinIO local + object storage production | Chỉ thêm khi Admin có upload ảnh/audio; không cần cho content thuần text/asset version-control. |
| Có điều kiện | Resend/SMTP provider | Chỉ cần khi chọn magic link/email verification. |
| Để sau MVP | Redis, BullMQ, queue worker | Chưa cần khi chưa có job nền nặng, email volume cao hay xử lý audio. |
| Để sau MVP | TanStack Query | App Router + Server Actions đủ cho MVP; chỉ thêm khi có client cache/phía client phức tạp đã được xác nhận. |
| Không khuyến nghị MVP | Credentials/password | Tăng phạm vi bảo mật mà chưa tăng đáng kể giá trị cốt lõi. |

### 4.7. Quality Assurance và đo lường

| Lớp kiểm thử | Phạm vi tối thiểu |
| --- | --- |
| Unit | Map phím máy tính → note; không lặp keydown; tính điểm quiz; rule mở khóa/hoàn thành; parse note sequence; sanitize lesson HTML. |
| Component | Trạng thái highlight piano; phản hồi quiz; tiến độ bài học; điều khiển tempo. |
| End-to-end | Bắt đầu lộ trình → chơi phím → hoàn thành bài đầu → làm quiz → luyện và xác nhận hoàn thành bài hát → thấy tiến độ cập nhật. |
| Cross-browser/device | Chrome, Edge, Firefox, Safari; desktop và viewport 320 px trở lên. |
| Accessibility | Keyboard-only cho luồng chính; screen-reader label của controls; kiểm tra tương phản và focus. |
| Performance | Đo LCP và độ trễ piano theo chỉ tiêu ở mục 2.6/US-03 trên thiết bị mục tiêu. |
| Content QA | Nhạc lý, tên nốt, nhịp và note sequence được người có chuyên môn âm nhạc duyệt; license asset được kiểm tra. |
| License gate | Test service/admin mutation từ chối set `PUBLISHED` khi thiếu metadata license bắt buộc; test learner query không trả về `DRAFT`/`REQUESTED`. |

## 5. Risks & Roadmap

### 5.1. Phased Rollout

#### Giai đoạn 0 — Discovery & content prototype

- Chốt tên/brand, người chịu trách nhiệm nội dung, nguồn tài nguyên có license.
- Viết và chuyên môn duyệt lộ trình 6 mô-đun, quiz và 1 bài hát.
- Prototype piano ảo trên desktop/mobile để xác nhận mapping, audio latency và trải nghiệm touch.
- Chốt hosting, analytics và có/không có tài khoản trong bản ra mắt theo stack đã chọn.

**Exit criteria:** nội dung và license được duyệt; prototype đạt thao tác phím và audio phản hồi chấp nhận được trên các trình duyệt mục tiêu.

#### Giai đoạn 1 — MVP

- Triển khai toàn bộ phạm vi chức năng mục 2.4–2.6.
- Phát hành lộ trình đầu tiên, một piano ảo, quiz và tối thiểu một bài hát.
- Thiết lập dashboard funnel theo KPI và thu phản hồi định tính từ người mới.

**Exit criteria:** luồng E2E qua tất cả bước pass; analytics nhận đủ sự kiện cốt lõi; không có lỗi blocker trên browser mục tiêu; nội dung/license QA pass.

#### Giai đoạn 1.1 — Cải thiện giữ chân

- Bổ sung bài hát và bài học theo dữ liệu drop-off.
- Đồng bộ tiến độ qua tài khoản nếu MVP khởi đầu local-only.
- Thêm metronome, nhắc học và chế độ luyện tay trái/tay phải nếu dữ liệu người dùng xác nhận nhu cầu.

#### Giai đoạn 2.0 — Thực hành nâng cao

- MIDI input và chấm độ đúng của nốt/thời điểm.
- Lộ trình trung cấp, nhiều giọng điệu/hợp âm và bài hát có độ khó tăng dần.
- Tính năng cá nhân hóa chỉ sau khi đánh giá kỹ quyền riêng tư, độ chính xác và chi phí.

### 5.2. Technical Risks

| Rủi ro | Tác động | Giảm thiểu |
| --- | --- | --- |
| Browser chặn autoplay hoặc audio tải chậm | Người dùng tưởng đàn không hoạt động | Khởi tạo audio sau click/tap đầu tiên, có trạng thái sẵn sàng và visual fallback. |
| Độ trễ/khác biệt touch trên mobile | Trải nghiệm thực hành kém | Prototype sớm trên thiết bị thật, giới hạn polyphony MVP, lazy-load sample. |
| Mapping bàn phím xung đột shortcut/trình duyệt | Bấm đàn không ổn định | Chỉ bắt sự kiện khi piano/lesson active, công bố mapping rõ và kiểm thử keyboard. |
| Bản quyền bài hát/audio | Rủi ro pháp lý và phải gỡ nội dung | Chỉ dùng public domain, tự tạo hoặc nội dung có license; lưu metadata/bằng chứng. |
| Nhầm API metadata là license nội dung | Vô tình xuất bản bài có bản quyền | Tách metadata discovery khỏi lesson catalog; publication gate bắt buộc theo FR-08/FR-09. |
| Người học bỏ dở vì bài quá khó | Không đạt KPI hoàn tất | Bài ngắn, mục tiêu rõ, luyện tốc độ chậm, pilot nội dung với người mới trước launch. |
| Local storage bị mất | Mất tiến độ và giảm tin cậy | Nêu rõ giới hạn, có export/đăng nhập đồng bộ ở giai đoạn phù hợp. |

### 5.3. Quyết định cần chốt trước khi thiết kế/triển khai

1. Có yêu cầu tài khoản ngay MVP hay khởi đầu bằng tiến độ local-only?
2. Ai là người biên soạn và duyệt chuyên môn nhạc lý/bài hát?
3. Bài hát đầu tiên và nguồn license hợp lệ là gì?
4. Hosting, object storage, email provider (nếu magic link), analytics và error tracking nào được chọn?
5. Có khởi chạy tài khoản ở MVP hay chỉ anonymous progress; nếu có, chọn Google OAuth hay magic link?
6. Mốc ra mắt, ngân sách và nhóm thiết kế/phát triển là bao nhiêu?

## Phụ lục A — Sự kiện analytics cốt lõi

| Event | Khi nào gửi | Thuộc tính tối thiểu |
| --- | --- | --- |
| course_started | Người dùng bắt đầu lộ trình | courseId, entryPoint |
| lesson_opened | Mở bài học | lessonId, moduleId |
| piano_key_played | Lần bấm phím đầu tiên của phiên/bài | inputMethod, lessonId/songId, note; cần sampling để không tạo dữ liệu quá mức |
| lesson_completed | Đạt rule hoàn thành bài | lessonId, durationSeconds |
| quiz_submitted | Nộp quiz | quizId, score, attemptNumber |
| song_practice_started | Mở/luyện bài hát | songId, sectionId, tempo |
| song_completed | Đạt hoặc tự xác nhận hoàn thành | songId, completionMethod |

## Phụ lục B — Giả định đã xác nhận

- Sản phẩm là website học piano **miễn phí**.
- Người dùng ưu tiên là người **hoàn toàn mới bắt đầu**.
- MVP ưu tiên **web responsive**; chưa có deadline hoặc công nghệ bắt buộc.
- Kết quả thành công quan trọng nhất là người dùng **hoàn thành một lộ trình cơ bản và chơi được một bài hát**.
- Stack đã chốt: **Next.js 16.0.4 App Router, TypeScript, MySQL + Prisma ORM, Auth.js/NextAuth.js v5, shadcn/ui + Tailwind CSS, React Hook Form + Zod, CKEditor 5 và Docker local**.
- Các quyết định hạ tầng/nhà cung cấp chưa được cung cấp được đánh dấu `TBD`, không phải cam kết triển khai.