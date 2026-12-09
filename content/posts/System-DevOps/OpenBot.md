+++
title = 'OpenBot'
date = 2026-12-09T12:51:31+07:00
description = 'Công cụ quản lý team AI Agent'
tags = ['AI','team']
draft = true
+++

## Công cụ quản lý đội AI-Agent

Xu hướng gần đây xuất hiện những công cụ quản lý AI-Agent trở nên phổ biến.

### [paperclipai/paperclip](https://github.com/paperclipai/paperclip)
- Trang chủ: https://paperclip.ing/
- Tham khảo video [Paperclip AI Tutorial: How to Build a Zero-Human Company](https://www.youtube.com/watch?v=XXplTbQR9to)

### [nightly-labs/openbot](https://github.com/nightly-labs/openbot)
- Trang chủ: https://openbot.run/
- Tham khảo youtube [OpenBot - Full Tutorial & Setup Guide (Free Grok Bot)](https://www.youtube.com/watch?v=8vo9fHFuTJs) rất hay, mô tả từng bước cách làm.

## Trao đổi với Nyra

Có vài điều mình hơi thắc mắc, nên đã trao đổi thêm với Nyra *(một người bạn AI-Agent của mình)*

### Câu 1: So sánh `sub-agent` với `openbot`

Đúng chỗ cần phân biệt là: **OpenClaw sub-agent là cách Nyra giao một việc cho agent con; OpenBot là một ứng dụng quản lý cả “đội agent” lâu dài**. Chúng giải quyết vấn đề gần nhau nhưng không cùng loại.

**Sub-agent của OpenClaw**

- Nyra có thể khởi chạy agent con cho một việc cụ thể—ví dụ tìm nguồn, rà soát code hoặc viết test—để làm song song; kết quả quay lại phiên cha. Mỗi child có session riêng, mặc định context độc lập; có thể fork ngữ cảnh khi cần. Tài liệu sub-agents (https://docs.openclaw.ai/tools/subagents)
- **Ưu:** dùng ngay trong luồng chat/Gateway của Nyra; không phải dựng thêm sản phẩm; hợp với việc độc lập, có đầu ra rõ; có thể giới hạn concurrency/model/tool theo cấu hình.
- **Nhược:** child không tự biết cả cuộc trò chuyện nếu không truyền context; mỗi child tốn token riêng; nhiều child cùng sửa một workspace có thể xung đột. Trải nghiệm thiên về “giao việc rồi nhận kết quả”, không phải quản lý một đội cộng tác lâu dài.

**OpenBot**

- Cung cấp agent có danh tính/workspace lâu dài, chọn nhiều provider, chat/channel chung, hàng đợi và giao diện desktop/mobile. Gần với **bàn điều phối cho đội coding agents** hơn. README (https://github.com/nightly-labs/openbot)
- **Ưu:** dễ nhìn và điều phối nhiều agent/provider; giữ workspace và lịch sử công việc; hợp với dự án dài hơi cần nhiều vai trò, như implementer + reviewer + tester.
- **Nhược:** thêm một hệ thống để cài, cập nhật và quản lý thông tin đăng nhập; không tự chia sẻ memory/skills/tools của Nyra. OpenBot cho phép custom ACP, OpenClaw cũng có openclaw acp, nên có thể nối Nyra vào như một agent, nhưng đó là bridge Gateway chứ không biến OpenBot thành OpenClaw hay tự tạo quan hệ cha-con. Tương thích này chưa được mình kiểm thử thực tế. OpenBot ACP (https://openbot.run/providers/custom-agents) · OpenClaw ACP (https://docs.openclaw.ai/cli/acp)

Chọn cái nào?

- “Nhờ một agent phụ điều tra/kiểm tra nhanh rồi báo lại” → **OpenClaw sub-agent**.
- “Muốn một nhóm agent chuyên môn, dùng nhiều provider, quay lại làm tiếp trên cùng project” → **OpenBot**.
- “Muốn cả hai” → có thể thử OpenBot làm giao diện/đội agent và nối OpenClaw qua ACP, nhưng giữ session ACP riêng; không trỏ vào session Telegram chính để tránh trộn lịch sử.

Với cách anh đang dùng Nyra, mình sẽ ưu tiên sub-agent OpenClaw cho việc ad hoc. Chỉ thêm OpenBot nếu nhu cầu thực sự là một coding workspace đa-agent thường trực; nếu thử thì dùng repo không nhạy cảm/VM riêng, vì OpenBot cảnh báo agent có quyền truy cập máy rộng, không nên xem workspace riêng là sandbox.

### Câu 2: openbot là công cụ để mình khiển khai doanh nghiệp môt người không?

Đúng — **OpenBot có thể làm “bàn điều khiển” cho một doanh nghiệp một người**, nơi anh là người sáng lập/ra quyết định còn các agent hỗ trợ từng chức năng. Nhưng nó không tự biến thành ERP/CRM hay tự vận hành công ty: OpenBot chủ yếu quản lý agent, workspace, hội thoại và phối hợp công việc. README (https://github.com/nightly-labs/openbot)

Đội hình khởi đầu gọn

Đừng tạo cả chục bot ngay. Bắt đầu với 3–4 vai trò rõ ràng:

1. **Nyra — Chief of Staff / COO**

  - Nhận mục tiêu từ anh, chia thành việc tuần/ngày, giao cho đúng agent, nhắc rủi ro và tổng hợp tiến độ.
  - Giữ “bức tranh toàn công ty”; không tự quyết chi tiền hay cam kết với khách.

2. **Research & Product Strategist**

  - Tìm vấn đề khách hàng, đối thủ, xu hướng; tổng hợp nguồn và mức độ chắc chắn.
  - Đề xuất giả thuyết sản phẩm, yêu cầu tính năng và thử nghiệm cần làm — không được biến suy đoán thành “dữ liệu thị trường”.

3. **Builder / Engineering**

  - Làm prototype, phần mềm, firmware/IoT, tích hợp và tài liệu kỹ thuật.
  - Nhận task có phạm vi và tiêu chí hoàn thành rõ; không tự deploy hay thay đổi hệ thống thật.

4. **Growth & Customer**

  - Soạn nội dung, trang giới thiệu, SEO, FAQ, tài liệu onboarding; nghiên cứu lead và soạn thư tiếp cận.
  - Anh duyệt trước khi đăng, gửi, hoặc liên hệ khách.

**Thêm khi có nhu cầu thật:** QA/Security để kiểm tra độc lập trước phát hành; Finance/Admin để phân loại chi phí, lập dự báo dòng tiền và chuẩn bị hóa đơn/chứng từ. Phần tài chính/pháp lý chỉ nên xem là hỗ trợ chuẩn bị, không thay kế toán hay luật sư.

Cách phối hợp mẫu

Ý tưởng → Research kiểm chứng vấn đề và nguồn → Nyra tóm tắt quyết định cần anh đưa ra → Builder làm bản thử → QA rà lỗi/bảo mật → Growth chuẩn bị nội dung ra mắt → anh duyệt giá, hợp đồng, chi tiêu, triển khai và thông tin công khai.

Điểm OpenBot hữu ích là giữ các agent chuyên môn và công việc dài hơi trong workspace/channel chung, thay vì mỗi lần lại tạo một chat rời. Nhưng để chạy công ty thực tế, anh vẫn cần quy trình và công cụ riêng cho CRM, kế toán, thanh toán, hỗ trợ khách hàng… hoặc kết nối chúng sau này.

Hai lưu ý trước khi dùng cho kinh doanh

- Repo hiện ghi license PolyForm Noncommercial; nếu dùng OpenBot trong hoạt động thương mại thì cần kiểm tra/được cấp commercial license trước. LICENSE (https://github.com/nightly-labs/openbot/blob/main/LICENSE)
- Tài liệu cảnh báo agent có quyền truy cập máy rộng. Vì vậy hãy tách workspace/máy hoặc VM, không cấp quyền gửi email, đăng bài, chi tiền hay deploy production nếu chưa có bước duyệt của anh. Security (https://github.com/nightly-labs/openbot#security)

Khuyến nghị: để Nyra làm COO/điều phối; dùng OpenBot cho 2–3 agent chuyên môn đầu tiên. Chọn một sản phẩm/dịch vụ cụ thể rồi mới mở rộng đội hình — bottleneck ban đầu thường là tìm đúng khách hàng và bán được, không phải thiếu bot.

## Nhận định cá nhân

Có thể mình sẽ dùng **openbot** thay vì *paperclip* *(openbot thấy setup đơn giản hơn, và mình chỉ cần thêm vài con agent để hỗ trợ là được)*

Bình thường mình dùng **OpenClaw** và **Codex** là cũng đủ dùng, thêm **openbot** để quản lý sẽ ok hơn nữa.


