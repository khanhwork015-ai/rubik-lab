# KẾ HOẠCH TỔNG THỂ XÂY DỰNG NỀN TẢNG HỌC GIẢI RUBIK 3X3 TƯƠNG TÁC 3D

## 1. TỔNG QUAN DỰ ÁN & KIẾN TRÚC SẢN PHẨM (BA & PRODUCT DESIGN)

Hệ thống được thiết kế theo mô hình **Learning Path (Lộ trình cá nhân hóa)** kết hợp **Interactive 3D Sandbox (Thực hành trực quan 3D)** và **Formula Vault (Thư viện công thức)**.

### 1.1. Phân chia 3 Cấp độ Cuber (Skill Tiers)

| Cấp độ | Mục tiêu thời gian | Phương pháp cốt lõi | Số lượng công thức | Đối tượng mục tiêu |
| :--- | :--- | :--- | :--- | :--- |
| **Cấp 1: Nhập môn (Beginner)** | **1 – 3 phút** | **Layer-by-Layer (LBL)**: Giải từng tầng (Cross trắng $\rightarrow$ Góc tầng 1 $\rightarrow$ Cạnh tầng 2 $\rightarrow$ Chữ thập vàng $\rightarrow$ Hoán vị góc/cạnh tầng 3). | **~6 – 8 công thức** | Người mới bắt đầu từ con số 0, cần nắm tư duy không gian và ký hiệu xoay (Notation). |
| **Cấp 2: Trung cấp (Intermediate)** | **< 45 giây** | **CFOP Cơ bản (2-Look OLL & 2-Look PLL)**: Làm dấu cộng dưới đáy + F2L trực quan (Intuitive F2L) + 2 bước định hướng/hoán vị mặt vàng. | **~20 – 25 công thức** | Người đã giải được dưới 1 phút 30 giây, muốn bỏ thói quen lật mặt Rubik liên tục. |
| **Cấp 3: Chuyên nghiệp (Pro/Speedcuber)** | **< 15 giây** | **Full CFOP Nâng cao**: X-Cross, F2L nâng cao (Look-ahead, giải các góc khuất), Full OLL (57 trường hợp), Full PLL (21 trường hợp). | **78+ công thức** (chưa tính biến thể F2L) | Speedcuber muốn thi đấu, tối ưu fingertricks (kỹ thuật ngón tay) và nhận diện nhanh. |

### 1.2. Cấu trúc Sitemap & Các Trang Chi Tiết

1. **Trang Chủ (Scrollytelling Landing Page):**
   * **Hero Section:** Khối Rubik 3D xoay lơ lửng theo chuyển động chuột (Mouse Parallax), người dùng có thể dùng chuột kéo xoay trực tiếp ngay trên trang chủ.
   * **Chọn Lộ Trình (Interactive Tier Selector):** 3 thẻ chọn cấp độ (`1-3p`, `<45s`, `<15s`) với hiệu ứng chuyển cảnh mượt mà dẫn vào bài học tương ứng.
   * **Bảng Ký Hiệu Xoay (Interactive Notation Guide):** Bấm vào chữ `R`, `U`, `F'`, `M2`... khối Rubik 3D bên cạnh lập tức diễn hoạt đúng chiều xoay đó.
2. **Trang Chi Tiết Từng Kỹ Thuật (Step-by-Step Interactive Guides):**
   * **Bài 1: Giải Dấu Cộng (The Cross):** Hướng dẫn giải dấu cộng ở mặt đáy (Bottom Cross) trong tối đa 8 bước xoay, có bộ đếm bước (Move Counter) để người dùng tự luyện.
   * **Bài 2: F2L (First Two Layers):** Chia làm 2 tab: *F2L Trực quan* (ghép cặp góc-cạnh theo tư duy) và *F2L Công thức* (41 trường hợp chuẩn).
   * **Bài 3: OLL (Orientation of the Last Layer):** Chia rõ 2-Look OLL (10 công thức cho Cấp 2) và Full OLL (57 công thức chia theo nhóm hình dạng: Dấu chấm, Chữ T, Chữ L, Con cá, Vuông... cho Cấp 3).
   * **Bài 4: PLL (Permutation of the Last Layer):** Chia rõ 2-Look PLL (6 công thức) và Full PLL (21 công thức kèm sơ đồ mũi tên hoán vị).
3. **Thư Viện Toàn Bộ Công Thức (The Formula Vault):**
   * Bộ lọc thông minh theo: Cấp độ, Nhóm hình dạng, Tay thuận (Trái/Phải), và công thức tối ưu cho giải một tay (OH).
   * Tích hợp **3D Algorithm Player** ngay trong từng thẻ công thức: Nút Play/Pause, thanh trượt từng bước (Step-by-step scrubbing), chỉnh tốc độ xoay (`0.5x`, `1x`, `2x`) và nút **Setup (Scramble ngược)** để đưa khối 3D về đúng trạng thái trước khi giải.
4. **Khu Vực Luyện Tập & Timer (Speedcube Timer & Trainer):**
   * Đồng hồ bấm giờ chuẩn WCA (nhấn giữ phím `Space` để sẵn sàng), tự động sinh mã tráo (Scramble) kèm hình ảnh 2D/3D kiểm tra, lưu lịch sử thành tích (`Ao5`, `Ao12`).

---

## 2. KIẾN TRÚC CÔNG NGHỆ & TRẢI NGHIỆM THỊ GIÁC (TECH LEAD & UI/UX)

### 2.1. Tech Stack Tối Ưu Hiệu Năng (Hybrid Rust + Modern Web)
* **Core Logic & Solver (Rust $\rightarrow$ WebAssembly):**
  * Viết bộ xử lý trạng thái khối Rubik, bộ sinh mã Scramble chuẩn WCA và thuật toán tìm đường giải ngắn nhất (Kociemba's Algorithm) bằng **Rust**, biên dịch sang **Wasm** để chạy trực tiếp trên trình duyệt với tốc độ tính toán gần như tức thì và không chiếm luồng chính của UI.
* **Frontend Framework:**
  * **Next.js (React) + TypeScript:** Tối ưu hóa tốc độ tải trang, hỗ trợ SSR/SSG giúp SEO tốt cho từng trang bài học.
* **3D Rubik Engine:**
  * **Three.js / React Three Fiber** kết hợp thư viện **`cubing.js`** (chuẩn WCA) hoặc renderer tùy biến nhận dữ liệu trạng thái trực tiếp từ module Rust/Wasm.
* **Animation & Parallax:**
  * **GSAP (ScrollTrigger)** + **Lenis Smooth Scroll:** Tạo hiệu ứng cuộn trang mượt, khối Rubik tự động tách lớp (Exploded View) khi người dùng cuộn qua từng phần giải thích `Cross` $\rightarrow$ `F2L` $\rightarrow$ `OLL` $\rightarrow$ `PLL`.
* **Styling & UI System:**
  * **Tailwind CSS:** Thiết kế trên nền tối Carbon/Obsidian (`#0B0D10`) làm nổi bật 6 màu chuẩn quốc tế của khối Rubik (Trắng, Vàng, Xanh lá, Xanh dương, Đỏ, Cam), hỗ trợ chuyển đổi sang Light Mode khi đọc lý thuyết dài.

### 2.2. Nguyên Tắc Thiết Kế UI/UX Chuyên Biệt Cho Cuber
* **Chống nhiễu thị giác:** Không sử dụng màu nền gradient rực rỡ làm chìm màu của các viên Rubik 3D.
* **Phân cụm động tác (Trigger Highlighting):** Trong mỗi chuỗi công thức, tự động tô màu phân tách các cụm động tác quen thuộc (ví dụ: `(R U R' U')` – Sexy Move) để người dùng ghi nhớ theo nhịp điệu thay vì học vẹt từng ký tự rời rạc.

---

## 3. QUY TRÌNH TRIỂN KHAI CHUẨN AGENCY & CÔNG TY IT (PM WORKFLOW)

Dự án được chia làm **5 Giai đoạn (Sprints)** trong vòng **6 – 8 tuần**:

### Giai đoạn 1: Khởi động & Phân tích Nghiệp vụ (Tuần 1)
* **PM (Project Manager):** Lập bảng tiến độ (Gantt Chart), phân bổ nguồn lực, chốt phạm vi MVP (Minimum Viable Product).
* **BA (Business Analyst):** Viết tài liệu đặc tả (PRD), vẽ User Flow, chuẩn hóa cấu trúc dữ liệu JSON cho 78+ công thức CFOP và các biến thể.
* **Deliverable:** Tài liệu PRD, Sitemap, Schema dữ liệu công thức Rubik.

### Giai đoạn 2: Thiết kế UI/UX & Motion Prototype (Tuần 2)
* **UI/UX Designer:** Thiết kế Wireframe và giao diện hoàn chỉnh trên Figma. Vẽ bộ icon sơ đồ mặt trên (Top-view 2D SVG) cho toàn bộ OLL/PLL.
* **Motion Designer:** Dựng kịch bản chuyển động (Storyboard) cho hiệu ứng Parallax khối Rubik tách tầng khi cuộn trang.
* **Deliverable:** File Figma hoàn chỉnh, Design System, Prototype tương tác.

### Giai đoạn 3: Xây dựng Lõi Rust/Wasm, Engine 3D & Khung Frontend (Tuần 3 – 4)
* **Tech Lead:** Thiết lập kiến trúc Monorepo (kết nối Rust/Wasm với Next.js), cấu hình CI/CD, tối ưu hiệu năng render 3D đạt chuẩn 60fps trên cả thiết bị di động.
* **Rust/Core Dev:** Xây dựng crate xử lý logic xoay Rubik, kiểm tra tính hợp lệ của trạng thái khối và bộ giải gợi ý bước đi.
* **Frontend Dev:** Code bộ trình diễn 3D Rubik (`CubePlayer`), tích hợp điều khiển cảm ứng/chuột, xây dựng hiệu ứng Scrollytelling và Parallax.
* **Deliverable:** Bản dựng Alpha có thể tương tác xoay 3D mượt mà và chạy thuật toán từ lõi Rust.

### Giai đoạn 4: Hoàn thiện Nội dung, Thư viện & Timer (Tuần 5)
* **Frontend Dev:** Đổ toàn bộ dữ liệu bài học (`Cross`, `F2L`, `OLL`, `PLL`), xây dựng bộ lọc công thức nâng cao, tính năng lưu công thức yêu thích (Local Storage / Cloud Sync) và WCA Timer.
* **Content & SEO Specialist:** Biên soạn nội dung hướng dẫn dễ hiểu, chuẩn thuật ngữ cộng đồng cuber Việt Nam, tối ưu SEO On-page.
* **Deliverable:** Bản dựng Beta đầy đủ tính năng và nội dung.

### Giai đoạn 5: Kiểm thử (QA/QC) & Ra mắt (Tuần 6)
* **QA/QC & Tester:**
  * *Algorithm Verification:* Viết unit test (bằng Rust) để xác minh 100% công thức trong cơ sở dữ liệu khi áp dụng lên trạng thái nghịch đảo đều giải về trạng thái hoàn chỉnh.
  * *Cross-device Testing:* Kiểm tra thao tác vuốt xoay 3D trên iOS/Android không bị xung đột với thao tác cuộn trang (Scroll).
* **Marketing / Growth Team:** Lên chiến dịch ra mắt trên các cộng đồng Rubik (Facebook, TikTok, Discord), sản xuất video demo tính năng 3D trực quan để thu hút người dùng tự nhiên.
* **Deliverable:** Website chính thức (Production), báo cáo kiểm thử và kế hoạch vận hành.

---

## 4. KHO MẸO GIẢI RUBIK THỰC CHIẾN (PRO TIPS TÍCH HỢP VÀO BÀI HỌC)

1. **Cai nghiện thói quen giải dấu cộng mặt trên (Cross on Bottom):**
   * *Vấn đề:* Người mới thường giải dấu cộng trắng ở mặt trên cùng cho dễ nhìn, sau đó lật ngược khối Rubik lại để giải tiếp (mất 1–2 giây chết).
   * *Giải pháp:* Tập giải dấu cộng trực tiếp ở mặt đáy ngay từ Cấp 1 bằng cách ghi nhớ vị trí tương đối giữa các màu tâm (Đỏ đối diện Cam, Xanh lá đối diện Xanh dương).
2. **Học theo nhóm động tác (Triggers) thay vì từng chữ cái:**
   * Thay vì nhớ rời rạc `R U R' U'`, hãy gọi nó là **"Sexy Move"**. Với công thức `F (R U R' U') F'`, não bộ chỉ cần nhớ: *"Mở F $\rightarrow$ 1 lần Sexy Move $\rightarrow$ đóng F'"*, giúp tăng tốc độ thuộc công thức gấp 3 lần.
3. **Nguyên tắc "Không xoay cả khối" (Zero Cube Rotation) ở F2L:**
   * Khi giải F2L (Cấp 2 lên Cấp 3), hạn chế tối đa việc xoay cả khối Rubik (`y` hoặc `y'`). Ưu tiên dùng các bước chèn mặt sau (`R' U' R` hoặc `L U L'`) để giữ nhịp độ tay liên tục.
4. **Kỹ thuật Look-Ahead (Nhìn trước tương lai):**
   * Khi tay đang thực hiện công thức đưa cặp F2L số 1 vào khe (động tác đã thành phản xạ), mắt phải rời khỏi cặp số 1 và quét tìm cặp F2L số 2. Giảm tốc độ xoay tay một chút để loại bỏ hoàn toàn thời gian dừng tìm mảnh (No Pauses).
5. **Nhận diện OLL/PLL từ 2 mặt (2-Sided Recognition):**
   * Ở Cấp 3, thay vì xoay mặt trên (`U`) để kiểm tra cả 4 mặt xung quanh, người chơi chỉ cần quan sát 2 mặt trước mặt (Front và Right) để đoán chính xác trường hợp PLL và dùng `U` để căn chỉnh hướng trước khi thực hiện công thức (AUF).