## [My Blog](https://blog.vinhld-homelab.io.vn/)

### Mở Powershell
```
cd D:\7_vinhlin.github.io
```
hoặc:
```
cd E:\1_Github\vinhlin.github.io
```
- Tạo một bài viết:
```
hugo new posts/<Đường_dẫn>/<Tên_bài_viết>.md
```
- Dùng lệnh sau để test nội dung (và sau đó truy cập `http://localhost:1313`):
```
hugo server -D
```
- Build ra folder `docs`:
```
hugo --config hugo.toml -D
npx pagefind --site "docs" --output-subdir "pagefind"
```

### Run script
- Mình có đoạn script dùng powershell để command.
- Run script:
```
./build_blog.ps1
```
- Nếu PowerShell báo `build_blog.ps1 is not digitally signed` sau khi tải repo dưới dạng ZIP, hãy chắc chắn source là đáng tin cậy rồi bỏ dấu chặn tải xuống cho riêng file script:
```powershell
Unblock-File -LiteralPath .\build_blog.ps1
.\build_blog.ps1
```
- `Unblock-File` không thay đổi Execution Policy của máy và thường xử lý được trường hợp `RemoteSigned`. Nếu `Get-ExecutionPolicy -List` cho thấy `MachinePolicy`/`UserPolicy` bị quản trị đặt `AllSigned`, cần dùng script đã ký bởi chứng thư được máy tin cậy hoặc nhờ quản trị viên; không thể sửa từ bên trong `.ps1` vì PowerShell chặn file trước khi chạy nội dung.

### Biên tập có AI hỗ trợ
Phần “AI hỗ trợ” là **quy trình biên tập khi viết bài**, không phải tính năng AI tự chạy trên website. Hiện blog không tự gọi model, không tự sinh nội dung và chưa có chatbot. Anh có thể dùng ChatGPT, Codex hoặc một trợ lý AI khác để hỗ trợ các việc sau:

1. Đưa bản nháp hoặc ghi chú của bài viết cho AI, rồi yêu cầu đề xuất tiêu đề dễ hiểu, `description`, tags phù hợp hoặc alt text cho ảnh. Ví dụ: “Đọc ghi chú này, đề xuất 3 tiêu đề, một mô tả dưới 160 ký tự và 3–5 tags ngắn. Không tự thêm thông tin kỹ thuật chưa có trong ghi chú.”
2. Kiểm tra lại từng đề xuất — nhất là lệnh, thông số, tên sản phẩm và nguồn tham khảo. AI chỉ gợi ý; tác giả chịu trách nhiệm về nội dung cuối cùng.
3. Tự đưa nội dung đã duyệt vào front matter ở đầu file Markdown. Archetype của Hugo đã có sẵn các trường `title`, `description`, `tags` và `draft`; ví dụ:

```toml
+++
title = 'Đọc dữ liệu BME280 với ESP32'
description = 'Cách kết nối cảm biến BME280 với ESP32 qua I2C.'
tags = ['ESP32', 'BME280', 'I2C']
draft = true
+++
```

Khi Hugo build site, metadata này được xuất thành HTML tĩnh; tag trở thành liên kết đến trang gom các bài cùng tag. Người đọc chỉ tải trang đã build — trình duyệt không gọi AI/model và không cần API key. Search hiện tại cũng là tìm kiếm tĩnh bằng Pagefind, không phải tìm kiếm AI. Các bài cũ không tự được gán tags: muốn tag hiện trên bài thì cần thêm `tags` vào front matter của bài đó.

Không đưa API key vào JavaScript phía trình duyệt hoặc commit vào repo. Nếu sau này muốn có tính năng hỏi đáp AI cho độc giả, cần làm riêng một API/Worker bảo vệ khóa và trả lời kèm liên kết nguồn từ bài viết.

### Tổng hợp các icon:
```
🌱
👉
💬
👨‍💻
🔭
📺
❤️
📫
✔️
```
- Tham khảo:
```
https://gist.github.com/rxaviers/7360908#file-gistfile1-md
https://markdown-all-in-one.github.io/docs/contributing/emoji.html#precedence
```

### Delete post:
- Tham khảo:
```
https://discourse.gohugo.io/t/how-to-delete-a-post-the-correct-way/8296/5
https://discourse.gohugo.io/t/how-to-delete-my-post/19739
```
> *Normally if you delete the .md file the post will disappear*.

- Tức là nếu muốn xóa một bài **post**, thì mình chỉ đơn giản là xóa đi file `.md`

-------------------------------------------------------------------------------
## Nội dung các bài post sẽ chia như sau:

### Others
```
hugo new posts/Others/Goc_nhin_ve_Ngoai_ngu.md
hugo new posts/Others/Suy_nghi_ve_Hardware_Hacking.md
hugo new posts/Others/IoT_Security_JD.md
hugo new posts/Others/Hoi_thao_2024.md
hugo new posts/Others/Y_tuong_project.md
hugo new posts/Others/Grok_AI.md
hugo new posts/Others/Thao_tac_An_toan.md
hugo new posts/Others/USB_Boot.md
hugo new posts/Others/Hop_do_choi_AI.md
hugo new posts/Others/Gia_lap_sut_ap_ACC.md
hugo new posts/Others/HeyGen_AI.md
hugo new posts/Others/Bo_giam_ap.md
hugo new posts/Others/Slidev.md
hugo new posts/Others/Android_Xiaomi.md
hugo new posts/Others/SW_Model.md
hugo new posts/Others/Goi_cuoc_Internet.md
hugo new posts/Others/Cong_cu_AI.md
hugo new posts/Others/Ban_them_ve_Rust.md
hugo new posts/Others/Tong_hop_AI_Tools.md
hugo new posts/Others/Loc_gio_Xe_may.md
hugo new posts/Others/Nut_de_no_Oto.md
hugo new posts/Others/Car_System.md
hugo new posts/Others/Cong_cu_test_Acquy.md
hugo new posts/Others/Tem_phu.md
hugo new posts/Others/Google_AI_Tools.md
hugo new posts/Others/Prompt_AI.md
hugo new posts/Others/Test_Camera_tren_Xe_may.md
hugo new posts/Others/AI_TTS.md
hugo new posts/Others/Phuc_hoi_anh.md
hugo new posts/Others/Blog_Page.md
hugo new posts/Others/Sac_Acquy.md
hugo new posts/Others/LLM_Local.md
hugo new posts/Others/Samsung_Dex.md
hugo new posts/Others/Basic_Knowledge.md
hugo new posts/Others/But_do_pH.md
hugo new posts/Others/Samsung_Switch.md
hugo new posts/Others/Acquy_UPS.md
hugo new posts/Others/Bom_lop_Mini.md
hugo new posts/Others/Vietnix_Test.md
hugo new posts/Others/Resize_Disk_Win10.md
```

### Embedded - IoT:
- Hardware
```
hugo new posts/IoT/Hardware/UNIHIKER.md
hugo new posts/IoT/Hardware/ESD.md
hugo new posts/IoT/Hardware/Research_CR95.md
hugo new posts/IoT/Hardware/Dump_Firmware_NOR_Flash.md
hugo new posts/IoT/Hardware/Radxa_X4.md
hugo new posts/IoT/Hardware/Kien_truc_may_tinh.md
hugo new posts/IoT/Hardware/Box_RFID.md
hugo new posts/IoT/Hardware/CAN_OBDII.md
hugo new posts/IoT/Hardware/Car_Hacking.md
hugo new posts/IoT/Hardware/Android_Automotive.md
hugo new posts/IoT/Hardware/DMA.md
hugo new posts/IoT/Hardware/OBD2_PIDs.md
hugo new posts/IoT/Hardware/CCTV_Dashcam.md
hugo new posts/IoT/Hardware/WiFi_EIRP.md
hugo new posts/IoT/Hardware/Power_ACC_USB_Type_C.md
hugo new posts/IoT/Hardware/Cau_chi_Oto.md
hugo new posts/IoT/Hardware/Voice_Command.md
hugo new posts/IoT/Hardware/Cloud_Sim.md
hugo new posts/IoT/Hardware/The_nho.md
hugo new posts/IoT/Hardware/Xiaozhi_ESP32.md
hugo new posts/IoT/Hardware/HDR_WDR.md
hugo new posts/IoT/Hardware/CMOS_Sensor.md
hugo new posts/IoT/Hardware/Test_TF-Card.md
hugo new posts/IoT/Hardware/Sim_for_IoT.md
hugo new posts/IoT/Hardware/GPS_Signal.md
hugo new posts/IoT/Hardware/He_thong_dieu_khien.md
hugo new posts/IoT/Hardware/IR_Cut_Filter.md
hugo new posts/IoT/Hardware/MCU_Board_Pinout.md
hugo new posts/IoT/Hardware/Dashcam_Power.md
hugo new posts/IoT/Hardware/Camera_A9_Teardown.md
hugo new posts/IoT/Hardware/Solar_Led_Teardown.md
hugo new posts/IoT/Hardware/May_do_buc_xa.md
hugo new posts/IoT/Hardware/Cac_dong_ESP32.md
hugo new posts/IoT/Hardware/FPT_IP_Camera.md
hugo new posts/IoT/Hardware/Ezviz_ONVIF.md
hugo new posts/IoT/Hardware/TFCard_Teardowns.md
hugo new posts/IoT/Hardware/Oscilloscope-DSO_510.md
hugo new posts/IoT/Hardware/Fix_MiLife_E15.md
```
- Software
```
hugo new posts/IoT/Software/PiKVM.md
hugo new posts/IoT/Software/Pi400-Keyboard.md
hugo new posts/IoT/Software/Raspberry-OpenAuto.md
hugo new posts/IoT/Software/Rust-lang.md
hugo new posts/IoT/Software/Docklight.md
hugo new posts/IoT/Software/UART_Embassy.md
hugo new posts/IoT/Software/Lifetime_Embassy.md
hugo new posts/IoT/Software/Rust-lang/Results_Rust.md
hugo new posts/IoT/Software/Shared_Access_Embassy.md
hugo new posts/IoT/Software/Read_Write_UART_STM32Fx.md
hugo new posts/IoT/Software/Rust_for_ARM.md
hugo new posts/IoT/Software/Desktop_App.md
hugo new posts/IoT/Software/EMQK_Broker.md
hugo new posts/IoT/Software/Speedtest_ARMv7l.md
hugo new posts/IoT/Software/Mesh_Roaming.md
hugo new posts/IoT/Software/openHABian.md
hugo new posts/IoT/Software/Fast_Roaming.md
hugo new posts/IoT/Software/PicoClaw.md
hugo new posts/IoT/Software/Android_RDP.md
hugo new posts/IoT/Software/Raspberry_Cam.md
hugo new posts/IoT/Software/USB_SDR.md
hugo new posts/IoT/Software/Debloat_TV.md
```

### CyberSecurity:
```
hugo new posts/CyberSecurity/News.md
hugo new posts/CyberSecurity/Tools.md
hugo new posts/CyberSecurity/RedTeam.md
hugo new posts/CyberSecurity/CyberSecurity_Small_Businesses.md
hugo new posts/CyberSecurity/CTF_Hardware.md
hugo new posts/CyberSecurity/BlueTeam.md
hugo new posts/CyberSecurity/Kali_for_ARM.md
hugo new posts/CyberSecurity/Mon_hoc_ATTT.md
hugo new posts/CyberSecurity/OT_Security_Lab.md
hugo new posts/CyberSecurity/Network_Basic.md
```
- Technical
```
hugo new posts/CyberSecurity/Technical/NIS2.md
hugo new posts/CyberSecurity/Technical/Firewall_CheckList.md
hugo new posts/CyberSecurity/Technical/DFLab_VNCERT.md
hugo new posts/CyberSecurity/Technical/OSINT.md
hugo new posts/CyberSecurity/Technical/TheHive.md
hugo new posts/CyberSecurity/Technical/Tails_OS.md
hugo new posts/CyberSecurity/Technical/ParamSpider.md
hugo new posts/CyberSecurity/Technical/RE_Tool_BinaryNinjaFree.md
hugo new posts/CyberSecurity/Technical/Protect_Camera.md
hugo new posts/CyberSecurity/Technical/NFC_PWA.md
hugo new posts/CyberSecurity/Technical/Fault_Injection.md
hugo new posts/CyberSecurity/Technical/convoC2.md
hugo new posts/CyberSecurity/Technical/BLE_Sniffer.md
hugo new posts/CyberSecurity/Technical/SSh_ARMv7.md
hugo new posts/CyberSecurity/Technical/Security_Hardware_Tools.md
hugo new posts/CyberSecurity/Technical/Pentest_API_Tools.md
hugo new posts/CyberSecurity/Technical/Ghost_ESP.md
hugo new posts/CyberSecurity/Technical/IP_Scanner.md
hugo new posts/CyberSecurity/Technical/Exif_Tool.md
hugo new posts/CyberSecurity/Technical/CLI_Fortigate.md
hugo new posts/CyberSecurity/Technical/Win_CMD_for_CyberSecurity.md
hugo new posts/CyberSecurity/Technical/Android_Hacking_Tools.md
hugo new posts/CyberSecurity/Technical/CCTV_Hacking.md
hugo new posts/CyberSecurity/Technical/IoT_Security_Tools.md
hugo new posts/CyberSecurity/Technical/CTF_Sherlock.md
```

### System-DevOps
```
hugo new posts/System-DevOps/Permission_Linux.md
hugo new posts/System-DevOps/Huly.md
hugo new posts/System-DevOps/OpenMediaVault.md
hugo new posts/System-DevOps/ClamAV.md
hugo new posts/System-DevOps/Tailscale.md
hugo new posts/System-DevOps/n8n.md
hugo new posts/System-DevOps/RAID.md
hugo new posts/System-DevOps/Virtual_System.md
hugo new posts/System-DevOps/Automation_Tools.md
hugo new posts/System-DevOps/Web_Crawler.md
hugo new posts/System-DevOps/Backup_Tools.md
hugo new posts/System-DevOps/Fabric_AI.md
hugo new posts/System-DevOps/NAS_FTP.md
hugo new posts/System-DevOps/DevOps.md
hugo new posts/System-DevOps/MinIO.md
hugo new posts/System-DevOps/SafeLine.md
hugo new posts/System-DevOps/Firewall_System.md
hugo new posts/System-DevOps/Fleet_Platform.md
hugo new posts/System-DevOps/Linux_Basic.md
hugo new posts/System-DevOps/Bruno.md
hugo new posts/System-DevOps/Phone_Farm.md
hugo new posts/System-DevOps/WebVM.md
hugo new posts/System-DevOps/OpenClaw.md
hugo new posts/System-DevOps/Proxy_Caddy.md
hugo new posts/System-DevOps/RAG_Model.md
hugo new posts/System-DevOps/OpenBot.md
```
