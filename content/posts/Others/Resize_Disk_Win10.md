+++
title = 'Resize Disk Win10'
date = 2026-12-05T18:19:25+07:00
description = 'Tăng dung lượng ổ cứng trên Windows-10'
tags = ['Windows', 'Disk']
draft = true
+++

Mình có tạo một máy ảo gọi là **Win10-VM**. Ban đầu dung lượng ổ `C` mình chỉ để có 100GB thôi, và giờ đã cạn dung lượng.

Nên mình **tăng thêm 30GB** dung lượng SSD cho máy ảo **Win10-VM** này.

![Hình 1](/image/Others/Resize_Disk_Win10/Hinh_1.png)

Trên ESXi mình điền lại thông tin ổ cứng thành **130GB**, sau đó nhấn **Save**

Quay lại **Win10-VM**, mình cần tải một công cụ để có thể gộp ổ tăng dung lượng.

Phần mềm mình chọn là [DiskGenius](https://www.diskgenius.com/), tải về và cài đặt.

Mở phần mềm, phải chuột vào ổ `C` -> **Extend partition**.

![Hình 2](/image/Others/Resize_Disk_Win10/Hinh_2.png)

![Hình 3](/image/Others/Resize_Disk_Win10/Hinh_3.png)

Dùng hết tất cả 30GB, nhấn OK theo hướng dẫn là xong.

Khi hoàn tất, nó sẽ yêu cầu mình restart lại máy, tiến hành restart.

### Kết quả
- Sau khi restart, mình kiểm tra lại dung lượng.
- Vậy là đã tăng dung lượng thành công.

![Hình 4](/image/Others/Resize_Disk_Win10/Hinh_4.png)



