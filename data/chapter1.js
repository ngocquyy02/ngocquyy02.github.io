/* ==========================================================================
 * Giáo trình Network Security Engineer — Dữ liệu Chương 1: Networking Fundamentals (Bài 1–9)
 * Tệp dữ liệu tách riêng để dễ bảo trì. Nạp bằng <script src="data/chapter1.js"></script>
 * Cấu trúc mỗi bài: id, docTitle, desc, sections[8] (blocks: p/h/ul/ol/table/pre/code/cap),
 * exercises[12] (tag LT/VD/TH/TS/NC, q, a) và answerMode.
 * Đáp án từng câu: Bài 1–9 theo giáo trình gốc; Bài 10–33 theo tệp
 * "Đáp án bài 10 - 33 đã tách.docx" (mỗi câu một đáp án riêng, không gộp nhóm).
 * ========================================================================== */
window.CURRICULUM_DATA = window.CURRICULUM_DATA || {};
window.CURRICULUM_DATA[1] = [
 {
  "id": 1,
  "chapter": 1,
  "docTitle": "TỔNG QUAN MẠNG MÁY TÍNH, LAN, WAN, TOPOLOGY VÀ THIẾT BỊ MẠNG",
  "desc": "Nền tảng về kiến trúc kết nối, phân loại mạng, cấu trúc hình học và vai trò của từng thiết bị mạng.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Giải thích được bản chất của mạng máy tính và các thành phần cốt lõi (End Device, Intermediary Device, Network Media).",
       "Phân biệt chính xác LAN, WAN, MAN, PAN về phạm vi địa lý, quyền quản trị, băng thông và độ trễ.",
       "Phân tích ưu, nhược điểm của các Topology (Star, Bus, Ring, Mesh, Hybrid) và phân biệt Physical với Logical Topology.",
       "Hiểu đúng chức năng và ranh giới hoạt động của Hub, Switch, Router, Firewall và Access Point trong mạng doanh nghiệp.",
       "Biết cách thiết kế sơ đồ mạng văn phòng cơ bản, lựa chọn thiết bị phù hợp và kiểm tra kết nối nền tảng."
      ]
     }
    ]
   },
   {
    "num": "02",
    "docHeading": "Khái niệm và bản chất",
    "blocks": [
     {
      "t": "h",
      "html": "<strong>2.1. Mạng máy tính là gì?</strong>"
     },
     {
      "t": "p",
      "html": "Mạng máy tính (Computer Network) là tập hợp hai hay nhiều thiết bị tính toán được kết nối với nhau thông qua môi trường truyền dẫn (có dây hoặc không dây) nhằm trao đổi dữ liệu và chia sẻ tài nguyên (máy in, tệp tin, máy chủ ứng dụng, kết nối Internet). Về bản chất, mạng giải quyết bài toán: làm thế nào để một bit dữ liệu từ thiết bị A đến đúng thiết bị B một cách tin cậy, nhanh chóng và có thể mở rộng."
     },
     {
      "t": "h",
      "html": "<strong>2.2. Ba nhóm thành phần của một mạng</strong>"
     },
     {
      "t": "ol",
      "items": [
       "Thiết bị đầu cuối (End Devices / Hosts): Là nguồn hoặc đích của dữ liệu (PC, Laptop, Server, IP Phone, Camera IP). Mỗi host có giao diện mạng (NIC) để gắn vào mạng.",
       "Thiết bị trung gian (Intermediary Devices): Chuyển tiếp, định tuyến, lọc và bảo vệ lưu lượng giữa các host (Switch, Router, Firewall, Wireless Access Point).",
       "Môi trường truyền dẫn (Network Media): Đường dẫn vật lý mang tín hiệu, gồm cáp đồng xoắn đôi (UTP/STP chuẩn TIA/EIA-568), cáp quang (Single-mode / Multi-mode) và sóng vô tuyến (Wi-Fi theo IEEE 802.11)."
      ]
     },
     {
      "t": "h",
      "html": "<strong>2.3. Phân loại mạng theo phạm vi địa lý</strong>"
     },
     {
      "t": "table",
      "headers": [
       "<strong>Loại mạng</strong>",
       "<strong>Phạm vi</strong>",
       "<strong>Quyền quản trị</strong>",
       "<strong>Đặc điểm kỹ thuật tiêu biểu</strong>"
      ],
      "rows": [
       [
        "PAN (Personal Area Network)",
        "Vài mét (quanh cá nhân)",
        "Cá nhân",
        "Bluetooth, Zigbee; tốc độ thấp, năng lượng thấp."
       ],
       [
        "LAN (Local Area Network)",
        "Một phòng, tầng, tòa nhà, campus",
        "Nội bộ tổ chức/doanh nghiệp",
        "Tốc độ cao (1/10/25/40/100 Gbps), độ trễ thấp, thường dùng Ethernet & Wi-Fi."
       ],
       [
        "MAN (Metropolitan Area Network)",
        "Một thành phố / khu đô thị",
        "Nhà cung cấp dịch vụ (ISP) hoặc chính quyền",
        "Kết nối nhiều LAN qua cáp quang Metro Ethernet."
       ],
       [
        "WAN (Wide Area Network)",
        "Liên tỉnh, quốc gia, toàn cầu",
        "Thuê bao từ ISP / Telco",
        "Chi phí đường truyền cao hơn, độ trễ lớn hơn LAN; dùng MPLS, Leased Line, Broadband, VPN."
       ]
      ]
     },
     {
      "t": "h",
      "html": "<strong>2.4. Topology (Cấu trúc hình học mạng)</strong>"
     },
     {
      "t": "p",
      "html": "Cần phân biệt hai khái niệm: Physical Topology (sơ đồ đi dây và bố trí vật lý thiết bị) và Logical Topology (con đường thực tế mà dữ liệu đi qua giữa các node). Ví dụ: một mạng Switch đi dây hình sao (Physical Star) nhưng về logic khi hoạt động có thể chia sẻ chung một miền quảng bá."
     },
     {
      "t": "table",
      "headers": [
       "<strong>Topology</strong>",
       "<strong>Nguyên lý kết nối</strong>",
       "<strong>Ưu điểm</strong>",
       "<strong>Nhược điểm / Ứng dụng</strong>"
      ],
      "rows": [
       [
        "Star (Hình sao)",
        "Mọi thiết bị nối về thiết bị trung tâm (Switch)",
        "Dễ mở rộng, cô lập lỗi 1 host dễ dàng",
        "Single Point of Failure tại trung tâm; chuẩn thực tế của LAN."
       ],
       [
        "Bus (Đường trục)",
        "Dùng chung 1 cáp trục duy nhất",
        "Ít dây, rẻ (thời kỳ đầu)",
        "Đứt cáp trục sập toàn mạng, va chạm tín hiệu cao (lỗi thời)."
       ],
       [
        "Ring (Vòng)",
        "Nối khép kín thành vòng",
        "Đường truyền xác định",
        "Lỗi 1 mắt xích ảnh hưởng vòng (cần Dual Ring như FDDI)."
       ],
       [
        "Full Mesh",
        "Mọi node nối trực tiếp nhau: n(n-1)/2 liên kết",
        "Dự phòng tối đa, không có điểm lỗi đơn",
        "Tốn kém cáp/port; chỉ dùng ở Core/WAN quan trọng."
       ],
       [
        "Partial Mesh / Hybrid",
        "Kết hợp Star ở Access và Mesh ở Core/WAN",
        "Cân bằng chi phí và độ dự phòng",
        "Mô hình chuẩn trong doanh nghiệp hiện đại."
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động chi tiết của các thiết bị mạng",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "<strong>Hub: </strong>Repeater / Hub (Layer 1 - Physical): Chỉ khuếch đại và lặp lại tín hiệu điện sang mọi cổng khác. Mọi cổng của Hub nằm chung một Collision Domain (miền đụng độ) và một Broadcast Domain. Đã lỗi thời trong mạng doanh nghiệp.",
       "<strong>Switch: </strong>Switch (Layer 2 - Data Link): Đọc địa chỉ MAC trong Ethernet frame để chuyển tiếp đúng cổng đích thay vì phát tràn ra tất cả các cổng. Mỗi cổng Switch là một Collision Domain riêng biệt, nhưng mặc định tất cả các cổng cùng thuộc một Broadcast Domain (trừ khi chia VLAN).",
       "<strong>Router: </strong>Router (Layer 3 - Network): Kết nối các mạng IP khác nhau, đọc địa chỉ IP đích trong packet và tra bảng định tuyến (Routing Table) để chọn đường đi tốt nhất. Mỗi giao diện Router là một ranh giới tách biệt Broadcast Domain.",
       "<strong>Firewall: </strong>Firewall (Layer 3/4/7): Kiểm soát lưu lượng ra/vào giữa các vùng mạng (LAN, DMZ, Internet) dựa trên chính sách bảo mật (IP, port, trạng thái kết nối, ứng dụng). Tường lửa thế hệ mới (NGFW) tích hợp kiểm tra sâu gói tin (DPI) và IPS.",
       "<strong>Access Point: </strong>Access Point (AP): Cầu nối không dây giữa thiết bị Wi-Fi (STA) và mạng có dây LAN (chuyển đổi frame 802.11 sang 802.3)."
      ]
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "                    [ Internet / ISP ]\n                            |\n                       (WAN Link)\n                            |\n                   +-----------------+\n                   |  Router (Edge)  |  <-- Tách Broadcast Domain, định tuyến ra ngoài\n                   +-----------------+\n                            |\n                   +-----------------+\n                   |    Firewall     |  <-- Lọc lưu lượng, bảo vệ biên\n                   +-----------------+\n                            |\n                  +-------------------+\n                  | Core/Dist Switch  | <-- Chuyển mạch tốc độ cao\n                  +-------------------+\n                    /       |        \\\n                   /        |         \\\n          +--------+   +--------+   +--------+\n          | SW-Acc1|   | SW-Acc2|   |  WLC   |--> [Access Point] ))) (Laptop/Phone)\n          +--------+   +--------+   +--------+\n           /      \\       |\n        [PC1]   [PC2]  [Server]",
      "label": "<strong>Hình 1.1: Sơ đồ mạng doanh nghiệp quy mô vừa (Hybrid: Star ở Access, phân tầng Core/Access)</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Trong thực tế, doanh nghiệp phân tách mạng thành các lớp chức năng rõ ràng: Access (cắm PC, IP Phone, AP), Distribution/Core (tổng hợp lưu lượng, định tuyến nội bộ tốc độ cao) và Edge/Perimeter (Router biên + Firewall kết nối WAN/Internet). Doanh nghiệp có nhiều chi nhánh sẽ kết nối các LAN chi nhánh lại qua WAN (MPLS hoặc Site-to-Site VPN qua Internet)."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Chuẩn bị: </strong>Môi trường: Cisco Packet Tracer (hoặc GNS3/EVE-NG). Thiết bị: 1 Router Cisco 2911 (hoặc 1941), 1 Switch Cisco 2960, 2 PC (PC1, PC2), cáp thẳng (Copper Straight-Through)."
     },
     {
      "t": "ul",
      "items": [
       "Bước 1: Kéo thả 1 Router, 1 Switch, 2 PC. Nối PC1 (Fa0) -&gt; SW1 (Fa0/1), PC2 (Fa0) -&gt; SW1 (Fa0/2), SW1 (Gi0/1) -&gt; R1 (Gi0/0) bằng cáp Copper Straight-Through.",
       "Bước 2: Đặt IP tĩnh trên PC1 (192.168.10.10/24, Gateway 192.168.10.1) và PC2 (192.168.10.20/24, Gateway 192.168.10.1).",
       "Bước 3: Cấu hình cơ bản trên Router R1 để kích hoạt cổng Gateway."
      ]
     },
     {
      "t": "code",
      "code": "Router> enable\nRouter# configure terminal\nRouter(config)# hostname R1-HQ\nR1-HQ(config)# interface gigabitEthernet 0/0\nR1-HQ(config-if)# description LAN-HQ-Gateway\nR1-HQ(config-if)# ip address 192.168.10.1 255.255.255.0\nR1-HQ(config-if)# no shutdown\nR1-HQ(config-if)# end\nR1-HQ# copy running-config startup-config",
      "label": "<strong>Cấu hình Router R1-HQ (Cisco IOS)</strong>"
     },
     {
      "t": "ul",
      "items": [
       "Bước 4: Kiểm tra từ PC1 mở Command Prompt, chạy ping 192.168.10.20 và ping 192.168.10.1. Kết quả mong đợi: 4/4 gói Reply (0% loss). Trên R1 chạy 'show ip interface brief' thấy Gi0/0 có Status = up, Protocol = up."
      ]
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Sau khi cắm dây và đặt IP đúng trên PC1 và PC2, hai máy ping thấy nhau bình thường nhưng KHÔNG ping được Default Gateway 192.168.10.1."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân gốc: </strong>Kiểm tra 'show ip interface brief' trên R1-HQ thấy Gi0/0 ở trạng thái 'administratively down / down'."
     },
     {
      "t": "p",
      "html": "<strong>Cách khắc phục: </strong>Trên Router Cisco, các cổng mặc định bị tắt (shutdown) để bảo mật. Chỉ cần vào interface gigabitEthernet 0/0 và gõ lệnh 'no shutdown'. Nếu trạng thái là 'up / down', cần kiểm tra lại cáp vật lý, tốc độ/duplex hoặc thiết bị đầu kia."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Tấn công vật lý &amp; Rogue Device: Bất kỳ ai cắm laptop lạ hoặc Rogue Access Point vào cổng Switch đang mở đều có thể nghe lén hoặc truy cập mạng nội bộ. Biện pháp: Tắt cổng không dùng (shutdown), dùng Port Security và 802.1X.",
       "Không phân tách vùng mạng (Flat Network): Nếu tất cả thiết bị cắm chung 1 Switch không phân đoạn, một máy nhiễm mã độc có thể lan truyền tự do. Biện pháp: Chia VLAN, đặt Firewall kiểm soát giữa các vùng.",
       "Quản trị không an toàn: Để cấu hình mặc định, không đặt mật khẩu console/enable hoặc dùng Telnet (truyền rõ). Biện pháp: Hardening thiết bị và dùng SSH."
      ]
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt ngắn gọn ba thành phần cốt lõi của một mạng máy tính.",
    "a": "End Devices (nguồn/đích), Intermediary Devices (chuyển tiếp/kiểm soát), Network Media (môi trường truyền dẫn)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Tại sao trong thực tế doanh nghiệp hiện đại người ta thay thế hoàn toàn Hub bằng Switch?",
    "a": "Hub phát tràn (broadcast) Layer 1 gây đụng độ (collision) và chia sẻ băng thông chung; Switch chuyển tiếp dựa trên MAC (Layer 2), mỗi cổng 1 Collision Domain riêng và hỗ trợ Full-Duplex."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Phân biệt Physical Topology và Logical Topology. Cho ví dụ.",
    "a": "Physical là cách bố trí dây cáp/thiết bị; Logical là đường đi dữ liệu thực tế. Ví dụ LAN đi dây Star nhưng chạy logic broadcast chung."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Sự khác nhau cơ bản giữa Collision Domain và Broadcast Domain là gì?",
    "a": "Collision Domain là vùng các frame có thể đụng độ điện trên cùng môi trường; Broadcast Domain là vùng nhận cùng gói tin broadcast Layer 2."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Vì sao thiết bị Router lại cần thiết để kết nối hai mạng LAN khác nhau?",
    "a": "Router làm việc ở Layer 3 (IP), tách biệt Broadcast Domain và định tuyến giữa các mạng logic khác nhau."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một công ty có 1 trụ sở 3 tầng (150 nhân viên) và 2 chi nhánh ở tỉnh khác. Hãy chỉ rõ những phần nào là LAN, phần nào là WAN.",
    "a": "Hệ thống trong từng tòa nhà trụ sở và từng chi nhánh là LAN; đường kết nối giữa trụ sở với 2 chi nhánh và kết nối Internet là WAN."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Một mạng có 1 Switch 24 cổng (chưa chia VLAN) nối với 20 PC và 1 cổng nối vào Router. Hỏi có bao nhiêu Collision Domain và bao nhiêu Broadcast Domain?",
    "a": "21 Collision Domain (mỗi cổng Switch đang nối thiết bị là 1 domain) và 1 Broadcast Domain (toàn bộ cổng Switch mặc định cùng 1 VLAN 1, dừng lại tại giao diện Router)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Nếu có 6 Router lõi cần kết nối Full Mesh để đạt dự phòng tối đa, cần bao nhiêu đường liên kết (link) vật lý?",
    "a": "Công thức n(n-1)/2 = 6×5/2 = 15 đường liên kết."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Thực hiện bài Lab trên Packet Tracer, bổ sung thêm PC3 (192.168.10.30/24) vào cổng Fa0/3 của SW1 và chứng minh bằng lệnh ping từ PC3 đến R1.",
    "a": "Cắm cáp thẳng PC3(Fa0)-&gt;SW1(Fa0/3), gán IP 192.168.10.30/24 GW 192.168.10.1, ping 192.168.10.1 nhận Reply."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Trên Router R1, cấu hình banner motd cảnh báo truy cập trái phép và lưu cấu hình vào NVRAM.",
    "a": "'banner motd #Canh bao: Chi danh cho nguoi co tham quyen!#' rồi 'copy running-config startup-config'."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "PC1 nối vào SW1 bằng cáp chéo cũ và đèn cổng sáng cam/tắt, lệnh show ip int brief trên thiết bị không báo up. Nêu 3 bước kiểm tra Layer 1 đầu tiên.",
    "a": "(1) Kiểm tra nguồn điện/cổng có bị shutdown không; (2) Thay cáp thẳng đúng chuẩn TIA/EIA-568 (hoặc bật Auto-MDIX); (3) Kiểm tra card mạng (NIC) PC1 và port Switch."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Đề xuất sơ đồ kết nối dự phòng (giảm thiểu Single Point of Failure) cho một văn phòng có 1 Firewall, 2 Core Switch và 2 đường truyền Internet từ 2 ISP khác nhau.",
    "a": "Dùng 2 Firewall chạy HA (Active/Passive hoặc Active/Active), mỗi Firewall nối 2 ISP (hoặc qua Switch biên), nối chéo xuống 2 Core Switch theo mô hình Partial Mesh để mất bất kỳ 1 ISP, 1 Firewall hoặc 1 Core Switch nào mạng vẫn hoạt động."
   }
  ],
  "answerMode": "individual",
  "answerNote": ""
 },
 {
  "id": 2,
  "chapter": 1,
  "docTitle": "MÔ HÌNH OSI, TCP/IP VÀ QUÁ TRÌNH TRUYỀN DỮ LIỆU",
  "desc": "Hiểu bản chất phân tầng, cơ chế đóng gói (Encapsulation) và giải mã (Decapsulation) của dữ liệu qua mạng.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Giải thích được lý do ra đời của kiến trúc phân tầng (Layered Architecture) trong truyền thông mạng.",
       "Nắm vững chức năng và đơn vị dữ liệu (PDU) của 7 tầng mô hình OSI và 4 tầng mô hình TCP/IP.",
       "Ánh xạ chính xác các giao thức phổ biến (HTTP, TLS, TCP, UDP, IP, Ethernet) vào từng tầng.",
       "Mô tả từng bước quá trình Encapsulation ở bên gửi và Decapsulation ở bên nhận."
      ]
     }
    ]
   },
   {
    "num": "02",
    "docHeading": "Khái niệm và bản chất",
    "blocks": [
     {
      "t": "p",
      "html": "Truyền thông mạng là bài toán phức tạp gồm cả phần cứng (tín hiệu điện, quang) lẫn phần mềm (trình duyệt, mã hóa). Kiến trúc phân tầng chia nhỏ bài toán thành các tầng độc lập, mỗi tầng chỉ lo một nhiệm vụ cụ thể và cung cấp dịch vụ cho tầng ngay trên nó. Lợi ích: chuẩn hóa liên hãng (Cisco, Dell, Microsoft nói chuyện được với nhau), dễ bảo trì và cô lập lỗi khi Troubleshooting."
     },
     {
      "t": "table",
      "headers": [
       "<strong>Tầng OSI</strong>",
       "<strong>Tên tầng</strong>",
       "<strong>Đơn vị PDU</strong>",
       "<strong>Chức năng cốt lõi</strong>",
       "<strong>Ánh xạ TCP/IP</strong>"
      ],
      "rows": [
       [
        "7",
        "Application",
        "Data",
        "Giao diện ứng dụng mạng (HTTP, DNS, SMTP, SSH)",
        "Application"
       ],
       [
        "6",
        "Presentation",
        "Data",
        "Biểu diễn dữ liệu, nén, mã hóa (TLS/SSL, JPEG)",
        "Application"
       ],
       [
        "5",
        "Session",
        "Data",
        "Thiết lập, duy trì, đóng phiên giao tiếp",
        "Application"
       ],
       [
        "4",
        "Transport",
        "Segment / Datagram",
        "Truyền đầu cuối, Port, kiểm soát lỗi (TCP/UDP)",
        "Transport"
       ],
       [
        "3",
        "Network",
        "Packet",
        "Địa chỉ logic (IP) và định tuyến (Routing)",
        "Internet"
       ],
       [
        "2",
        "Data Link",
        "Frame",
        "Địa chỉ vật lý (MAC), đóng khung Ethernet, kiểm tra FCS",
        "Network Access"
       ],
       [
        "1",
        "Physical",
        "Bit",
        "Tín hiệu điện, quang, vô tuyến, cáp, connector",
        "Network Access"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Encapsulation & Decapsulation",
    "blocks": [
     {
      "t": "p",
      "html": "Khi bạn truy cập một trang web, dữ liệu ứng dụng đi từ trên xuống dưới ở máy gửi. Mỗi tầng sẽ gắn thêm một Header chứa thông tin điều khiển của tầng đó (riêng Data Link gắn cả Header và Trailer/FCS). Quá trình này gọi là Encapsulation (Đóng gói). Khi đi qua mạng và tới máy đích, dữ liệu đi từ dưới lên trên, mỗi tầng gỡ Header của mình để đọc và chuyển phần còn lại lên tầng trên (Decapsulation)."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  BÊN GỬI (Encapsulation)                        BÊN NHẬN (Decapsulation)\n  [ Application Data ]                           [ Application Data ]\n         |  (+ TCP Header: Src/Dst Port)                ^  (Gỡ TCP Header)\n  [ TCP | Data ]  (Segment)                      [ TCP | Data ]\n         |  (+ IP Header: Src/Dst IP)                   ^  (Gỡ IP Header)\n  [ IP | TCP | Data ]  (Packet)                  [ IP | TCP | Data ]\n         |  (+ Eth Hdr: MAC  &  Trailer: FCS)           ^  (Kiểm tra FCS, gỡ Eth)\n  [ Eth | IP | TCP | Data | FCS ]  (Frame)       [ Eth | IP | TCP | Data | FCS ]\n         |                                              ^\n  01011010010101...  ----( Cáp / Sóng )---->     01011010010101...",
      "label": "<strong>Hình 2.1: Quá trình đóng gói (xuống) và giải mã (lên) giữa hai thiết bị đầu cuối</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Mô hình OSI là ngôn ngữ chung để kỹ sư mạng giao tiếp và xử lý sự cố theo phương pháp Bottom-Up (từ Layer 1 lên 7) hoặc Top-Down. Đồng thời, các thiết bị bảo mật cũng phân loại theo tầng: Packet Filtering Firewall (Layer 3/4), Stateful Firewall (Layer 4), Next-Gen Firewall / WAF (Layer 7)."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Chuẩn bị: </strong>Công cụ: Cisco Packet Tracer (chế độ Simulation). Mục tiêu: Quan sát trực tiếp từng lớp Encapsulation/Decapsulation."
     },
     {
      "t": "ul",
      "items": [
       "Bước 1: Dùng sơ đồ Bài 1, thêm 1 Server nối vào SW1 (Fa0/4), đặt IP 192.168.10.100/24, Gateway 192.168.10.1. Bật dịch vụ HTTP trên Server.",
       "Bước 2: Chuyển góc dưới bên phải Packet Tracer sang chế độ Simulation. Trong Edit Filters, chỉ tick chọn TCP và HTTP.",
       "Bước 3: Trên PC1 mở Web Browser, truy cập http://192.168.10.100. Nhấn Capture/Forward từng bước.",
       "Bước 4: Nhấp vào phong bì gói tin tại PC1 và tại Server. Kết quả mong đợi: Tab Outbound PDU Details hiển thị đầy đủ các lớp Ethernet II (MAC), IP (192.168.10.10 -&gt; 192.168.10.100), TCP (Dst Port 80) và HTTP Data."
      ]
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Người dùng báo không mở được web nội bộ http://intranet.company.local."
     },
     {
      "t": "p",
      "html": "<strong>Quy trình xác định: </strong>Áp dụng OSI Bottom-Up: (L1) Đèn cổng sáng bình thường; (L2) PC nhận MAC switch/gateway; (L3) ping IP 192.168.10.100 thành công; (L4) dùng lệnh telnet/Test-NetConnection tới port 80 bị từ chối/timeout -&gt; Dịch vụ web trên server đang tắt hoặc bị firewall chặn port 80."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Mỗi tầng đều có lỗ hổng riêng theo nguyên lý Defense in Depth (Phòng thủ theo chiều sâu): Layer 1 (cắt cáp, nghe lén), Layer 2 (ARP Spoofing, MAC Flooding), Layer 3 (IP Spoofing, DDoS), Layer 4 (SYN Flood), Layer 7 (SQL Injection, XSS, Phishing). Hiểu OSI giúp đặt đúng công cụ bảo vệ vào từng tầng."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Nêu 2 lợi ích lớn nhất của kiến trúc mạng phân tầng.",
    "a": "Chuẩn hóa liên hãng (interoperability) và dễ bảo trì/cô lập lỗi."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Kể tên đúng đơn vị dữ liệu PDU tương ứng với Layer 4, 3, 2 và 1 của mô hình OSI.",
    "a": "L4 = Segment/Datagram; L3 = Packet; L2 = Frame; L1 = Bit."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Tầng nào chịu trách nhiệm mã hóa TLS/SSL trong mô hình OSI? Trong mô hình TCP/IP?",
    "a": "Layer 6 (Presentation) trong OSI; tầng Application trong TCP/IP."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Tại sao Layer 2 (Data Link) cần cả Header lẫn Trailer (FCS)?",
    "a": "Trailer chứa FCS (Frame Check Sequence / CRC) để kiểm tra lỗi truyền tải bit sau khi nhận hết frame."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Khi dữ liệu đi qua một Router, những tầng nào của mô hình OSI được Router xử lý?",
    "a": "Layer 1, 2 và 3 (mở đến IP Header để tra bảng định tuyến, rồi đóng gói lại Layer 2 mới)."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Bạn ping được đến IP 8.8.8.8 nhưng không truy cập được https://google.com. Vấn đề nhiều khả năng nằm ở tầng nào?",
    "a": "Tầng Application (dịch vụ DNS phân giải tên miền hoặc HTTP/HTTPS trên L7)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Trong một gói tin Ethernet gửi từ PC1 ở LAN A sang Server ở LAN B qua 2 Router, trường địa chỉ nào thay đổi ở mỗi chặng (hop) và trường nào giữ nguyên?",
    "a": "Source/Destination MAC thay đổi ở mỗi chặng (hop-by-hop); Source/Destination IP giữ nguyên (end-to-end, trừ khi có NAT)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Một firewall chỉ cho phép hoặc chặn dựa trên IP và Port thì hoạt động ở những tầng nào?",
    "a": "Layer 3 (IP) và Layer 4 (Port)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Mở Packet Tracer Simulation, tạo gói ICMP (ping) từ PC1 tới PC2, chụp/ghi lại giá trị Type của Ethernet Header và Protocol của IP Header.",
    "a": "Ethernet Type = 0x0800 (IPv4); IP Protocol = 1 (ICMP)."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Trên Windows/Linux, dùng lệnh ping 127.0.0.1 để kiểm tra thành phần nào của chồng giao thức TCP/IP?",
    "a": "Kiểm tra hoạt động của chồng giao thức TCP/IP nội bộ trên máy (Loopback interface)."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Cắm cáp mạng thấy có link (L1 OK), ping gateway OK (L3 OK), telnet port 443 OK (L4 OK) nhưng trình duyệt báo lỗi chứng chỉ bảo mật. Sự cố nằm ở tầng nào?",
    "a": "Layer 6 (Presentation / TLS certificate validation) hoặc Layer 7."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích vì sao một Packet Filtering Firewall (L3/L4) không thể chặn được một cuộc tấn công SQL Injection đi qua port 443.",
    "a": "Do Firewall L3/L4 chỉ đọc IP và Port 443 hợp lệ, không giải mã (SSL/TLS inspection) và không đọc nội dung payload ở Layer 7 nơi câu lệnh SQL độc hại nằm."
   }
  ],
  "answerMode": "individual",
  "answerNote": ""
 },
 {
  "id": 3,
  "chapter": 1,
  "docTitle": "ETHERNET, MAC ADDRESS, ARP VÀ NGUYÊN LÝ HOẠT ĐỘNG CỦA SWITCH",
  "desc": "Cơ chế chuyển mạch Layer 2, cấu trúc địa chỉ vật lý 48-bit và giao thức phân giải địa chỉ ARP.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu cấu trúc Ethernet II Frame và ý nghĩa các trường chính (Dst MAC, Src MAC, EtherType, FCS).",
       "Đọc hiểu địa chỉ MAC 48-bit (OUI và NIC-specific) và phân biệt Unicast, Broadcast, Multicast MAC.",
       "Giải thích chính xác cơ chế hoạt động của giao thức ARP (RFC 826).",
       "Nắm vững 3 hành động cốt lõi của Switch: Learning (Học), Forwarding/Filtering (Chuyển tiếp/Lọc) và Flooding (Phát tràn)."
      ]
     }
    ]
   },
   {
    "num": "02",
    "docHeading": "Khái niệm và bản chất",
    "blocks": [
     {
      "t": "p",
      "html": "Trong mạng LAN nội bộ, các thiết bị giao tiếp trực tiếp với nhau thông qua chuẩn Ethernet (IEEE 802.3). Mọi giao diện mạng đều có một địa chỉ vật lý gọi là MAC Address dài 48 bit (6 byte), thường viết dưới dạng 12 ký tự Hex (ví dụ: 00:1A:2B:3C:4D:5E hoặc 001A.2B3C.4D5E). 24 bit đầu là OUI (Organizationally Unique Identifier) định danh nhà sản xuất; 24 bit sau do hãng cấp duy nhất cho thiết bị."
     },
     {
      "t": "p",
      "html": "Khi PC1 biết IP đích (ví dụ 192.168.10.20) nhưng chưa biết MAC đích để đóng gói Ethernet Frame, nó cần giao thức ARP (Address Resolution Protocol) để hỏi toàn mạng LAN: 'Ai đang giữ IP 192.168.10.20, hãy trả lời MAC cho tôi'."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động chi tiết",
    "blocks": [
     {
      "t": "h",
      "html": "<strong>3.1. Cơ chế ARP (cùng mạng LAN)</strong>"
     },
     {
      "t": "ul",
      "items": [
       "Bước 1: PC1 kiểm tra ARP Cache cục bộ. Không thấy IP 192.168.10.20 -&gt; phát gói ARP Request tới địa chỉ Broadcast FF:FF:FF:FF:FF:FF.",
       "Bước 2: Mọi máy trong LAN nhận ARP Request. Máy nào không có IP đó sẽ hủy gói. PC2 thấy đúng IP của mình -&gt; gửi ARP Reply (Unicast) chứa MAC của PC2 trả lại cho PC1.",
       "Bước 3: PC1 lưu cặp (IP - MAC) vào ARP Cache (có thời gian sống aging time) và bắt đầu gửi dữ liệu."
      ]
     },
     {
      "t": "h",
      "html": "<strong>3.2. Nguyên lý Switch (CAM Table / MAC Address Table)</strong>"
     },
     {
      "t": "ul",
      "items": [
       "Learning: Khi nhận một frame trên cổng X, Switch đọc Source MAC và ghi vào bảng MAC (cổng X &lt;-&gt; Source MAC, kèm VLAN và timer mặc định 300s trên Cisco).",
       "Forwarding / Filtering: Switch tra Destination MAC trong bảng. Nếu thấy ở cổng Y (khác X) -&gt; chỉ đẩy ra cổng Y (Forwarding). Nếu thấy ở chính cổng X -&gt; hủy frame (Filtering).",
       "Flooding: Nếu là Unknown Unicast (chưa có trong bảng) hoặc Broadcast (FF:FF:FF:FF:FF:FF) -&gt; đẩy ra TẤT CẢ các cổng khác trong cùng VLAN (trừ cổng nhận vào)."
      ]
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  Ethernet II Frame:\n  +---------------+---------------+-----------+------------------+---------+\n  | Dest MAC (6B) | Src MAC (6B)  | Type (2B) | Data (46-1500B)  | FCS(4B) |\n  +---------------+---------------+-----------+------------------+---------+\n  EtherType: 0x0800 = IPv4 | 0x0806 = ARP | 0x86DD = IPv6 | 0x8100 = 802.1Q\n\n  Ví dụ bảng MAC trên SW1:\n  VLAN   MAC Address       Type      Ports\n  ----   -----------       -------   -----\n  1      0001.4211.aaaa    DYNAMIC   Fa0/1   (PC1)\n  1      0001.4211.bbbb    DYNAMIC   Fa0/2   (PC2)",
      "label": "<strong>Hình 3.1: Cấu trúc Ethernet II Frame và bảng MAC Address của Switch</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Chuyển mạch dựa trên phần cứng ASIC của Switch giúp truyền tải lưu lượng LAN ở tốc độ dây (wire-speed) với độ trễ cực thấp (micro-giây). Kỹ sư mạng thường xuyên dùng bảng MAC để truy vết chính xác một máy nhiễm mã độc đang cắm ở cổng vật lý nào trên Switch."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Chuẩn bị: </strong>Môi trường: Packet Tracer (SW1 nối PC1 Fa0/1, PC2 Fa0/2)."
     },
     {
      "t": "code",
      "code": "# Trên PC1 (xóa ARP cũ rồi ping PC2 để kích hoạt ARP)\nC:\\> arp -d\nC:\\> ping 192.168.10.20\nC:\\> arp -a\n\n# Trên Switch SW1 kiểm tra bảng MAC\nSW1> enable\nSW1# show mac address-table dynamic",
      "label": "<strong>Lệnh kiểm tra ARP và bảng MAC trên PC &amp; Cisco Switch</strong>"
     },
     {
      "t": "p",
      "html": "<strong>Kết quả mong đợi: </strong>Trên PC1, lệnh 'arp -a' hiển thị ánh xạ 192.168.10.20 -&gt; địa chỉ MAC của PC2 (type dynamic). Trên SW1, 'show mac address-table dynamic' hiển thị MAC PC1 gắn với Fa0/1 và MAC PC2 gắn với Fa0/2."
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Một PC vừa đổi sang cắm ở cổng khác hoặc đổi IP nhưng không liên lạc được với Server cùng LAN."
     },
     {
      "t": "p",
      "html": "<strong>Cách kiểm tra &amp; xử lý: </strong>Kiểm tra 'arp -a' trên PC thấy IP đích bị trùng hoặc ánh xạ sai MAC cũ (hoặc có thiết bị trùng IP trong mạng gây ARP flap). Kiểm tra 'show mac address-table' xem một MAC có nhảy liên tục giữa hai cổng (flapping) không."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "ARP Spoofing / Poisoning: ARP không có xác thực (stateless). Kẻ tấn công gửi ARP Reply giả mạo để gán MAC của mình cho IP Gateway, thực hiện tấn công Man-in-the-Middle (MitM). Biện pháp: Bật Dynamic ARP Inspection (DAI) trên Switch kết hợp DHCP Snooping.",
       "MAC Flooding: Kẻ tấn công bơm hàng nghìn frame với Source MAC giả làm tràn bảng MAC (CAM Table), ép Switch hoạt động như Hub (flood mọi lưu lượng). Biện pháp: Bật Port Security giới hạn số lượng MAC tối đa trên mỗi cổng Access."
      ]
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Địa chỉ MAC dài bao nhiêu bit? 24 bit đầu gọi là gì và có ý nghĩa gì?",
    "a": "48 bit (6 byte); 24 bit đầu là OUI định danh nhà sản xuất."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Phân biệt ARP Request và ARP Reply về cách gửi (Broadcast hay Unicast).",
    "a": "ARP Request gửi Broadcast (FF:FF:FF:FF:FF:FF); ARP Reply gửi Unicast về người hỏi."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Liệt kê 3 chức năng cơ bản của một Switch Layer 2 khi xử lý Ethernet Frame.",
    "a": "Learning, Forwarding/Filtering, Flooding (và tránh loop nhờ STP)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Trong Ethernet II Frame, trường EtherType = 0x0806 cho biết dữ liệu bên trong là gì?",
    "a": "Giao thức ARP."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Khi nào Switch thực hiện hành động Flooding?",
    "a": "Khi gặp Unknown Unicast (Dst MAC chưa có trong bảng) hoặc Broadcast/Multicast (mặc định)."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "PC1 (192.168.10.10/24) muốn gửi dữ liệu tới 8.8.8.8 (khác mạng). PC1 sẽ gửi ARP Request để hỏi MAC của IP nào?",
    "a": "Hỏi MAC của Default Gateway (ví dụ 192.168.10.1), KHÔNG hỏi trực tiếp MAC của 8.8.8.8."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Switch có bảng MAC trống nhận frame từ PC1 (MAC A, cổng Fa0/1) gửi tới PC2 (MAC B). Switch sẽ làm gì?",
    "a": "Học MAC A ở Fa0/1 vào bảng MAC, sau đó vì chưa biết MAC B nên Flood frame ra tất cả các cổng khác (trừ Fa0/1) trong cùng VLAN."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Cho 1 MAC Broadcast là FF:FF:FF:FF:FF:FF. Khi Switch nhận frame có Dst MAC này, nó xử lý thế nào?",
    "a": "Chuyển tiếp (flood) ra tất cả các cổng còn lại trong cùng VLAN."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Trên PC Windows/Linux, chạy lệnh xem bảng ARP hiện tại và xác định cột hiển thị IP, MAC và Type.",
    "a": "'arp -a' hiển thị Internet Address (IP), Physical Address (MAC), Type (dynamic/static)."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Trên Switch Cisco, chạy lệnh 'show mac address-table count' (nếu hỗ trợ) hoặc 'show mac address-table dynamic' để kiểm tra số lượng MAC đang học.",
    "a": "Quan sát MAC của từng thiết bị ứng với interface Fa0/1, Fa0/2..."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Chạy 'arp -a' thấy hai địa chỉ IP khác nhau (ví dụ Gateway .1 và một máy .50) lại có CÙNG MỘT địa chỉ MAC. Điều này cảnh báo sự cố/tấn công gì?",
    "a": "Dấu hiệu rõ ràng của tấn công ARP Spoofing/Poisoning (MitM), máy .50 có thể đang giả mạo làm Gateway."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích vì sao tấn công MAC Flooding có thể khiến dữ liệu của nạn nhân bị kẻ tấn công nghe lén trên cùng một Switch.",
    "a": "Khi bảng CAM/MAC bị đầy bởi MAC giả, Switch không học được MAC thật của nạn nhân nữa -&gt; chuyển sang trạng thái Fail-Open và Flood Unknown Unicast ra mọi cổng, giúp kẻ tấn công bắt được lưu lượng."
   }
  ],
  "answerMode": "individual",
  "answerNote": ""
 },
 {
  "id": 4,
  "chapter": 1,
  "docTitle": "IPv4, IPv6, PUBLIC IP, PRIVATE IP VÀ SUBNETTING",
  "desc": "Nền tảng đánh địa chỉ logic Layer 3, phân chia mạng con bằng CIDR/VLSM và chuyển dịch lên IPv6.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu cấu trúc địa chỉ IPv4 (32-bit), Network ID, Host ID và Subnet Mask.",
       "Phân biệt chính xác Public IP và Private IP (theo RFC 1918) cùng vai trò của NAT.",
       "Thực hiện thành thạo kỹ thuật chia mạng con (Subnetting / CIDR / VLSM) cho doanh nghiệp.",
       "Hiểu cấu trúc IPv6 (128-bit), quy tắc rút gọn địa chỉ và lý do cần IPv6."
      ]
     }
    ]
   },
   {
    "num": "02",
    "docHeading": "Khái niệm và bản chất",
    "blocks": [
     {
      "t": "p",
      "html": "Địa chỉ IP (Internet Protocol) là địa chỉ logic ở Layer 3 dùng để định danh duy nhất một host trên toàn mạng và hỗ trợ định tuyến (routing). IPv4 dài 32 bit (chia làm 4 octet, viết thập phân có dấu chấm từ 0–255), cho tối đa 2^32 ≈ 4,3 tỷ địa chỉ — không đủ cho thế giới hiện đại. Vì vậy, nhân loại sử dụng hai giải pháp song song: (1) Private IP + NAT và (2) IPv6 (128 bit, 2^128 địa chỉ)."
     },
     {
      "t": "table",
      "headers": [
       "<strong>Dải Private IP (RFC 1918)</strong>",
       "<strong>Ký hiệu CIDR</strong>",
       "<strong>Số lượng địa chỉ</strong>",
       "<strong>Ứng dụng thực tế</strong>"
      ],
      "rows": [
       [
        "10.0.0.0 – 10.255.255.255",
        "10.0.0.0/8",
        "16.777.216",
        "Tập đoàn lớn, Cloud VPC, Data Center"
       ],
       [
        "172.16.0.0 – 172.31.255.255",
        "172.16.0.0/12",
        "1.048.576",
        "Doanh nghiệp vừa, Docker/Container networks"
       ],
       [
        "192.168.0.0 – 192.168.255.255",
        "192.168.0.0/16",
        "65.536",
        "Văn phòng nhỏ, mạng gia đình (SOHO)"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Subnetting (VLSM) & IPv6",
    "blocks": [
     {
      "t": "h",
      "html": "<strong>3.1. Công thức chia mạng con IPv4</strong>"
     },
     {
      "t": "ul",
      "items": [
       "Số bit Host còn lại: h = 32 - prefix (ví dụ /26 -&gt; h = 6).",
       "Tổng số IP trong 1 subnet: 2^h. Số IP dùng cho Host hợp lệ: 2^h - 2 (trừ Network Address và Broadcast Address).",
       "Bước nhảy (Block Size): 256 - giá trị octet của Subnet Mask tại vị trí đang chia. Ví dụ /26 = 255.255.255.192 -&gt; bước nhảy = 256 - 192 = 64."
      ]
     },
     {
      "t": "h",
      "html": "<strong>3.2. Cấu trúc và rút gọn IPv6</strong>"
     },
     {
      "t": "p",
      "html": "IPv6 dài 128 bit, viết thành 8 nhóm 4 ký tự Hex cách nhau bởi dấu hai chấm (:). Hai quy tắc rút gọn (RFC 5952): (1) Bỏ các số 0 đứng đầu mỗi nhóm; (2) Thay một dãy các nhóm toàn số 0 liên tiếp bằng dấu '::' (chỉ được dùng DUY NHẤT 1 lần trong một địa chỉ)."
     },
     {
      "t": "p",
      "html": "Ví dụ: 2001:0db8:0000:0000:0000:ff00:0042:8329 rút gọn thành 2001:db8::ff00:42:8329."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế: Chia VLSM từ 192.168.10.0/24",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Phòng ban</strong>",
       "<strong>Số Host cần</strong>",
       "<strong>Prefix / Mask</strong>",
       "<strong>Network ID</strong>",
       "<strong>Dải Host hợp lệ</strong>",
       "<strong>Broadcast</strong>"
      ],
      "rows": [
       [
        "Kinh doanh",
        "100",
        "/25 (255.255.255.128)",
        "192.168.10.0",
        ".1 – .126",
        "192.168.10.127"
       ],
       [
        "Kỹ thuật",
        "50",
        "/26 (255.255.255.192)",
        "192.168.10.128",
        ".129 – .190",
        "192.168.10.191"
       ],
       [
        "Kế toán",
        "20",
        "/27 (255.255.255.224)",
        "192.168.10.192",
        ".193 – .222",
        "192.168.10.223"
       ],
       [
        "Link WAN",
        "2",
        "/30 (255.255.255.252)",
        "192.168.10.224",
        ".225 – .226",
        "192.168.10.227"
       ]
      ]
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Thiết kế IP Planning có cấu trúc (chia VLSM theo phòng ban/chi nhánh) giúp tránh lãng phí IP, dễ gom đường định tuyến (Route Summarization) và đơn giản hóa việc viết Firewall ACL (ví dụ: chặn cả subnet Khách truy cập subnet Kế toán chỉ với 1 dòng rule)."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "R1-HQ# configure terminal\nR1-HQ(config)# ipv6 unicast-routing\nR1-HQ(config)# interface gigabitEthernet 0/0\nR1-HQ(config-if)# ip address 192.168.10.1 255.255.255.128\nR1-HQ(config-if)# ipv6 address 2001:db8:10::1/64\nR1-HQ(config-if)# no shutdown\nR1-HQ(config-if)# end\nR1-HQ# show ip interface brief\nR1-HQ# show ipv6 interface brief",
      "label": "<strong>Cấu hình Dual-Stack (IPv4 + IPv6) trên Router Cisco R1-HQ</strong>"
     },
     {
      "t": "p",
      "html": "<strong>Kết quả mong đợi: </strong>Cổng Gi0/0 hiển thị đồng thời địa chỉ IPv4 192.168.10.1/25 và IPv6 2001:DB8:10::1 (kèm địa chỉ Link-Local FE80::)."
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>PC1 có IP 192.168.10.130/26, Gateway 192.168.10.1 -&gt; KHÔNG ping được Gateway."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>192.168.10.130/26 thuộc subnet 192.168.10.128/26 (dải .129–.190), nên Gateway phải nằm CÙNG subnet (ví dụ 192.168.10.129). Không thể dùng 192.168.10.1 (nằm ngoài subnet) làm Default Gateway."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Việc dùng Private IP kết hợp NAT giúp che giấu cấu trúc địa chỉ nội bộ khỏi Internet (nhưng KHÔNG thay thế được Firewall). Đối với IPv6, vì mọi thiết bị thường có Global Unicast Address định tuyến trực tiếp, việc bật Firewall kiểm soát luồng vào (inbound) và vô hiệu hóa IPv6 trên các interface không dùng để tránh bỏ sót lỗ hổng (Shadow IPv6) là bắt buộc."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Địa chỉ IPv4 và IPv6 lần lượt dài bao nhiêu bit?",
    "a": "IPv4 = 32 bit; IPv6 = 128 bit."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Kể tên 3 dải địa chỉ Private IPv4 theo chuẩn RFC 1918.",
    "a": "10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Địa chỉ 127.0.0.1 và 169.254.x.x (APIPA) dùng để làm gì?",
    "a": "127.0.0.1 là Loopback tự kiểm tra; 169.254.x.x là Link-Local tự cấp khi không liên lạc được DHCP."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Trong một subnet IPv4, hai địa chỉ nào không được phép gán cho host?",
    "a": "Network Address (bit host toàn 0) và Broadcast Address (bit host toàn 1)."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao địa chỉ IPv6 chỉ được dùng ký hiệu '::' tối đa một lần?",
    "a": "Dùng 2 lần sẽ không thể xác định được mỗi chỗ đại diện cho bao nhiêu nhóm 0."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một mạng con có ký hiệu 10.20.30.0/26. Xác định Subnet Mask, Network ID, Broadcast và số host hợp lệ.",
    "a": "/26 = 255.255.255.192; Net = 10.20.30.0; Broadcast = 10.20.30.63; Host = 62 (từ .1 đến .62)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Rút gọn địa chỉ IPv6 sau theo chuẩn RFC 5952: FE80:0000:0000:0000:0202:B3FF:FE1E:8329.",
    "a": "fe80::202:b3ff:fe1e:8329."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Cho địa chỉ 172.16.5.70/28. Địa chỉ này là Network, Broadcast hay Host? Thuộc subnet nào?",
    "a": "/28 có bước nhảy 16 -&gt; các subnet .0, .16, .32, .48, .64, .80. Vậy .70 là Host hợp lệ thuộc subnet 172.16.5.64/28 (.65–.78, broadcast .79)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Chia mạng 192.168.50.0/24 thành 4 subnet bằng nhau, ghi rõ Subnet Mask và dải Network ID của cả 4 subnet.",
    "a": "4 subnet bằng nhau -&gt; /26 (255.255.255.192): .0/26, .64/26, .128/26, .192/26."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Cấu hình Dual-Stack trên Gi0/1 của Router với IPv4 10.0.1.1/24 và IPv6 2001:db8:1::1/64.",
    "a": "Bật 'ipv6 unicast-routing', vào int gi0/1 gõ 'ip address 10.0.1.1 255.255.255.0', 'ipv6 address 2001:db8:1::1/64', 'no shutdown'."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Kỹ sư đặt IP cho 2 Router nối trực tiếp nhau là 10.1.1.3/30 và 10.1.1.4/30 nhưng không ping thấy nhau. Tại sao?",
    "a": "Với /30 (bước nhảy 4): .0-.3 (.3 là Broadcast của subnet .0/30) và .4-.7 (.4 là Network của subnet .4/30). Cả hai đều không phải địa chỉ host hợp lệ; phải đổi sang .1 và .2 (hoặc .5 và .6)."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Thiết kế bảng IP VLSM tối ưu cho 3 yêu cầu từ dải 192.168.100.0/24: 60 host (Wi-Fi), 28 host (Camera), 2 host (Point-to-Point).",
    "a": "Wi-Fi (60 host) = /26 (192.168.100.0/26, .1-.62); Camera (28 host) = /27 (192.168.100.64/27, .65-.94); P2P (2 host) = /30 (192.168.100.96/30, .97-.98)."
   }
  ],
  "answerMode": "individual",
  "answerNote": ""
 },
 {
  "id": 5,
  "chapter": 1,
  "docTitle": "TCP, UDP, ICMP VÀ CÁC GIAO THỨC MẠNG PHỔ BIẾN",
  "desc": "Bản chất của giao tiếp tin cậy và phi kết nối ở Layer 4, bắt tay 3 bước TCP và bảng Port chuẩn.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Phân biệt rõ đặc điểm và trường hợp sử dụng của TCP (RFC 9293) và UDP (RFC 768).",
       "Mô tả chính xác quá trình bắt tay 3 bước (TCP 3-Way Handshake) và kết thúc phiên (FIN/ACK).",
       "Hiểu vai trò của ICMP (ping, traceroute) và các port phổ biến của tầng ứng dụng."
      ]
     }
    ]
   },
   {
    "num": "02",
    "docHeading": "Khái niệm và bản chất",
    "blocks": [
     {
      "t": "p",
      "html": "Ở tầng Transport (Layer 4), hệ điều hành dùng số Port (16 bit, từ 0–65535) để phân biệt nhiều ứng dụng cùng chạy trên một địa chỉ IP (gọi là Multiplexing/Demultiplexing). Port chia làm 3 nhóm: Well-Known (0–1023), Registered (1024–49151) và Dynamic/Ephemeral (49152–65535)."
     },
     {
      "t": "table",
      "headers": [
       "<strong>Tiêu chí</strong>",
       "<strong>TCP (Transmission Control Protocol)</strong>",
       "<strong>UDP (User Datagram Protocol)</strong>"
      ],
      "rows": [
       [
        "Bản chất",
        "Hướng kết nối (Connection-oriented)",
        "Phi kết nối (Connectionless)"
       ],
       [
        "Độ tin cậy",
        "Tin cậy: xác nhận (ACK), gửi lại gói mất, sắp xếp thứ tự",
        "Best-effort: không xác nhận, không gửi lại"
       ],
       [
        "Tốc độ & Overhead",
        "Chậm hơn, header tối thiểu 20 byte",
        "Nhanh, độ trễ thấp, header chỉ 8 byte"
       ],
       [
        "Ứng dụng tiêu biểu",
        "HTTP/HTTPS, SSH, FTP, SMTP, truyền tệp",
        "DNS query, VoIP, Video Streaming, DHCP, NTP"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: TCP 3-Way Handshake & ICMP",
    "blocks": [
     {
      "t": "pre",
      "code": "   Client                                          Server (Port 443)\n     |                                                |\n     | ----(1) SYN, Seq=x --------------------------> |  (Yêu cầu mở kết nối)\n     | <---(2) SYN-ACK, Seq=y, Ack=x+1 -------------- |  (Đồng ý & xác nhận)\n     | ----(3) ACK, Seq=x+1, Ack=y+1 ---------------> |  (Xác nhận -> ESTABLISHED)\n     |                                                |\n     | <========== Trao đổi dữ liệu ================> |",
      "label": "<strong>Hình 5.1: Quá trình bắt tay 3 bước TCP (3-Way Handshake)</strong>"
     },
     {
      "t": "p",
      "html": "ICMP (Internet Control Message Protocol, Layer 3) không truyền dữ liệu người dùng mà gửi thông điệp kiểm tra và báo lỗi. Công cụ ping sử dụng ICMP Type 8 (Echo Request) và Type 0 (Echo Reply). Công cụ traceroute/tracert lợi dụng trường TTL tăng dần từ 1 để nhận về ICMP Time Exceeded (Type 11) từ từng Router trung gian."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Bảng các giao thức và Port phổ biến",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Giao thức</strong>",
       "<strong>Transport / Port</strong>",
       "<strong>Chức năng chính</strong>"
      ],
      "rows": [
       [
        "FTP",
        "TCP 20 (Data), 21 (Control)",
        "Truyền tệp (không mã hóa)"
       ],
       [
        "SSH / Telnet",
        "TCP 22 / TCP 23",
        "Quản trị dòng lệnh từ xa (SSH mã hóa; Telnet truyền rõ)"
       ],
       [
        "SMTP",
        "TCP 25 (hoặc 587)",
        "Gửi thư điện tử"
       ],
       [
        "DNS",
        "UDP 53 (query) / TCP 53 (zone transfer)",
        "Phân giải tên miền sang địa chỉ IP"
       ],
       [
        "DHCP",
        "UDP 67 (Server), 68 (Client)",
        "Cấp phát địa chỉ IP tự động"
       ],
       [
        "HTTP / HTTPS",
        "TCP 80 / TCP 443",
        "Truyền tải web (HTTPS mã hóa bằng TLS)"
       ],
       [
        "RDP",
        "TCP 3389",
        "Điều khiển màn hình từ xa trên Windows"
       ]
      ]
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Mọi rule trên Firewall (ACL) đều dựa trên cặp Transport/Port này để cho phép đúng dịch vụ (Least Privilege): ví dụ cho phép nhân viên ra Internet qua TCP 443, UDP 53, chặn hoàn toàn Telnet (TCP 23) và chỉ cho quản trị viên SSH (TCP 22) từ VLAN quản trị."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Trên Windows Command Prompt / PowerShell:\nping -n 4 8.8.8.8\ntracert 8.8.8.8\nnetstat -ano | findstr ESTABLISHED\n\n# Trên Linux / macOS:\nping -c 4 8.8.8.8\ntraceroute 8.8.8.8\nss -tulnp",
      "label": "<strong>Kiểm tra ICMP và các kết nối TCP/UDP đang mở trên máy thật</strong>"
     },
     {
      "t": "p",
      "html": "<strong>Kết quả mong đợi: </strong>Lệnh netstat/ss liệt kê các phiên TCP đang ở trạng thái ESTABLISHED kèm Port nguồn (ephemeral) và Port đích (ví dụ :443)."
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Người dùng báo SSH (port 22) vào máy chủ Linux bị treo (Connection timed out) dù ping IP máy chủ vẫn thành công."
     },
     {
      "t": "p",
      "html": "<strong>Hướng xử lý: </strong>Ping OK chứng tỏ L1–L3 thông suốt. Kiểm tra dịch vụ sshd trên server ('systemctl status sshd') và Firewall cục bộ/mạng xem có chặn TCP 22 không (dùng 'ss -tulnp | grep 22')."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "SYN Flood (DoS): Kẻ tấn công gửi ồ ạt gói TCP SYN mà không trả lời bước 3 (ACK), làm cạn kiệt hàng đợi nửa mở (half-open connections) của server. Biện pháp: Bật SYN Cookies và giới hạn tốc độ (Rate Limiting) trên Firewall.",
       "Quét cổng (Port Scanning): Công cụ như Nmap dò tìm các port TCP/UDP đang mở để xác định dịch vụ có lỗ hổng. Biện pháp: Đóng mọi port không cần thiết, dùng IDS/IPS cảnh báo quét cổng."
      ]
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt sự khác nhau cốt lõi giữa TCP và UDP.",
    "a": "TCP hướng kết nối, tin cậy (có ACK/truyền lại/sắp thứ tự), chậm hơn; UDP phi kết nối, best-effort, nhanh và overhead thấp."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Nêu 3 bước của quá trình bắt tay 3 bước TCP (TCP 3-Way Handshake).",
    "a": "(1) Client gửi SYN; (2) Server trả SYN-ACK; (3) Client trả ACK -&gt; trạng thái ESTABLISHED."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Cho biết ICMP là gì và công cụ ping sử dụng 2 thông điệp ICMP nào?",
    "a": "Giao thức kiểm tra/báo lỗi Layer 3; ping dùng Echo Request (Type 8) và Echo Reply (Type 0)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Nêu số Port và giao thức Transport của SSH, HTTPS, DNS và DHCP.",
    "a": "SSH = TCP 22; HTTPS = TCP 443; DNS = UDP/TCP 53; DHCP = UDP 67/68."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Vì sao ứng dụng gọi thoại trực tuyến (VoIP) thường ưu tiên UDP thay vì TCP?",
    "a": "VoIP cần độ trễ cực thấp (real-time); việc chờ gửi lại gói bị mất của TCP sẽ gây giật/trễ tiếng nặng hơn là bỏ qua vài frame âm thanh nhỏ."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Khi trình duyệt mở trang web HTTPS, Port nguồn (Source Port) trên máy tính thuộc nhóm nào? Port đích là bao nhiêu?",
    "a": "Port nguồn thuộc nhóm Ephemeral/Dynamic (49152–65535); Port đích là TCP 443."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Nếu Firewall chặn toàn bộ ICMP, liệu người dùng có còn truy cập được web HTTPS (TCP 443) không? Giải thích.",
    "a": "Vẫn truy cập bình thường vì HTTPS chạy trên TCP 443, độc lập với ICMP (tuy nhiên chặn hết ICMP có thể ảnh hưởng tính năng Path MTU Discovery)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Công cụ traceroute hoạt động dựa trên trường nào trong IP Header để phát hiện từng Router trên đường đi?",
    "a": "Trường TTL (Time To Live)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Mở PowerShell hoặc Terminal, chạy lệnh xem các kết nối TCP đang hoạt động (netstat -ano hoặc ss -t) và chỉ ra ít nhất 1 phiên tới port 443.",
    "a": "Đối chiếu output lệnh netstat/ss thấy Remote Address có đuôi :443 và State = ESTABLISHED."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Chạy lệnh ping đến Default Gateway của máy bạn (4 gói) và ghi lại độ trễ trung bình (Average RTT).",
    "a": "Quan sát dòng thống kê Average/rtt avg (thường &lt; 5ms trong LAN)."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Server web đang chạy tốt nhưng khách hàng từ bên ngoài không mở được https://company.com (ping IP thành công). Bạn cần kiểm tra ngay những yếu tố Layer 4 nào?",
    "a": "Kiểm tra Firewall biên/host có mở inbound TCP 443 không, dịch vụ web có đang lắng nghe (LISTEN) trên 0.0.0.0:443 hay không."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích cơ chế tấn công TCP SYN Flood và tại sao kỹ thuật SYN Cookies giúp phòng chống hiệu quả.",
    "a": "SYN Flood gửi hàng loạt SYN không hoàn tất bước ACK làm đầy bảng trạng thái (backlog) của server. SYN Cookies mã hóa thông tin phiên ngay trong số Sequence Number (ISN) gửi về trong SYN-ACK, không cấp phát bộ nhớ trên server cho đến khi nhận được gói ACK hợp lệ từ client."
   }
  ],
  "answerMode": "individual",
  "answerNote": ""
 },
 {
  "id": 6,
  "chapter": 1,
  "docTitle": "VLAN, TRUNKING, INTER-VLAN ROUTING VÀ STP",
  "desc": "Phân tách Broadcast Domain logic, gắn nhãn 802.1Q, định tuyến giữa các VLAN và chống lặp Layer 2.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Giải thích được bản chất của VLAN và lý do doanh nghiệp cần chia VLAN thay vì dùng một mạng phẳng (Flat Network).",
       "Phân biệt chính xác Access Port và Trunk Port (chuẩn IEEE 802.1Q) cùng vai trò của Native VLAN.",
       "Hiểu và triển khai được hai mô hình Inter-VLAN Routing phổ biến: Router-on-a-Stick và Layer 3 Switch (SVI).",
       "Nắm vững nguyên lý hoạt động của STP (IEEE 802.1D / RSTP 802.1w) để chống vòng lặp (Layer 2 Loop)."
      ]
     }
    ]
   },
   {
    "num": "02",
    "docHeading": "Khái niệm và bản chất",
    "blocks": [
     {
      "t": "p",
      "html": "VLAN (Virtual LAN) là kỹ thuật chia một Switch vật lý thành nhiều mạng LAN logic độc lập. Mỗi VLAN là một Broadcast Domain riêng biệt và thường tương ứng với một subnet IP riêng. Nhờ đó, máy tính phòng Kế toán (VLAN 10) và phòng Kinh doanh (VLAN 20) dù cắm chung một Switch vẫn bị cô lập hoàn toàn ở Layer 2 — giảm lưu lượng Broadcast rác và tăng cường bảo mật."
     },
     {
      "t": "p",
      "html": "Trunking (chuẩn IEEE 802.1Q) cho phép truyền lưu lượng của nhiều VLAN qua CÙNG một đường cáp vật lý nối giữa hai Switch (hoặc giữa Switch và Router) bằng cách chèn thêm một thẻ Tag 4-byte (chứa VLAN ID 12-bit, hỗ trợ 1–4094) vào Ethernet Frame. Riêng Native VLAN (mặc định VLAN 1) không bị gắn tag khi đi qua Trunk."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động chi tiết",
    "blocks": [
     {
      "t": "h",
      "html": "<strong>3.1. Inter-VLAN Routing</strong>"
     },
     {
      "t": "ul",
      "items": [
       "Router-on-a-Stick: Một giao diện vật lý trên Router chia thành nhiều Subinterface (ví dụ Gi0/0.10, Gi0/0.20), mỗi subinterface gắn encapsulation dot1Q tương ứng với từng VLAN. Dễ triển khai cho văn phòng nhỏ nhưng dễ nghẽn băng thông trên 1 link vật lý.",
       "Layer 3 Switch (SVI - Switched Virtual Interface): Tạo các giao diện ảo (interface vlan 10, interface vlan 20) trực tiếp trên Switch Layer 3 và bật lệnh 'ip routing'. Chuyển tiếp bằng phần cứng ASIC ở tốc độ dây (wire-speed) — chuẩn cho doanh nghiệp."
      ]
     },
     {
      "t": "h",
      "html": "<strong>3.2. STP (Spanning Tree Protocol - Chống lặp Layer 2)</strong>"
     },
     {
      "t": "p",
      "html": "Khi nối dự phòng giữa các Switch thành vòng tròn, các gói Broadcast không có trường TTL nên sẽ quay vòng vô tận (Broadcast Storm) làm sập toàn mạng. STP (802.1D) / RSTP (802.1w) tự động bầu chọn một Root Bridge (Switch có Bridge ID = Priority + MAC nhỏ nhất), tính đường ngắn nhất tới Root Bridge và khóa (Blocking/Discarding) một số cổng dư thừa để tạo thành sơ đồ hình cây không vòng lặp. Khi đường chính đứt, cổng dự phòng tự động mở lại."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "                    +----------------------+\n                    |   R1 (Subinterfaces) |\n                    | Gi0/0.10: .10.1/24   |\n                    | Gi0/0.20: .20.1/24   |\n                    +----------+-----------+\n                               |  802.1Q Trunk (VLAN 10, 20)\n                    +----------+-----------+\n                    |      SW1 (Access)    |\n                    +----+------------+----+\n            Fa0/1 (V10)  |            |  Fa0/2 (V20)\n                    [PC-KeToan]  [PC-KinhDoanh]\n                  192.168.10.10   192.168.20.10",
      "label": "<strong>Hình 6.1: Mô hình Router-on-a-Stick với VLAN 10 và VLAN 20</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Mạng doanh nghiệp tiêu chuẩn luôn tách VLAN theo chức năng: VLAN Management (quản trị thiết bị), VLAN Users (nhân viên theo phòng ban), VLAN Voice (IP Phone), VLAN Servers, VLAN Guest (khách truy cập Wi-Fi) và VLAN Native riêng không dùng VLAN 1."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Trên Switch SW1:\nSW1(config)# vlan 10\nSW1(config-vlan)# name KeToan\nSW1(config)# vlan 20\nSW1(config-vlan)# name KinhDoanh\nSW1(config)# interface fa0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 10\nSW1(config)# interface fa0/2\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 20\nSW1(config)# interface gi0/1\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk allowed vlan 10,20\n\n# Trên Router R1 (Router-on-a-Stick):\nR1(config)# interface gi0/0\nR1(config-if)# no shutdown\nR1(config)# interface gi0/0.10\nR1(config-subif)# encapsulation dot1Q 10\nR1(config-subif)# ip address 192.168.10.1 255.255.255.0\nR1(config)# interface gi0/0.20\nR1(config-subif)# encapsulation dot1Q 20\nR1(config-subif)# ip address 192.168.20.1 255.255.255.0",
      "label": "<strong>Cấu hình VLAN, Trunk 802.1Q và Router-on-a-Stick trên Cisco IOS</strong>"
     },
     {
      "t": "p",
      "html": "<strong>Kết quả mong đợi: </strong>PC-KeToan (192.168.10.10) ping thành công PC-KinhDoanh (192.168.20.10) đi qua Router R1. Lệnh 'show vlan brief' hiển thị đúng VLAN 10/20 và 'show interfaces trunk' hiển thị Gi0/1 ở trạng thái trunking."
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Các máy trong VLAN 10 và VLAN 20 không ping thấy nhau qua Router R1 dù cấu hình IP đúng."
     },
     {
      "t": "p",
      "html": "<strong>Cách kiểm tra &amp; xử lý: </strong>Kiểm tra 'show interfaces trunk' trên SW1 thấy cổng Gi0/1 chưa được chuyển sang Trunk hoặc thiếu VLAN 10/20 trong danh sách allowed vlan; trên R1 kiểm tra xem interface vật lý Gi0/0 đã 'no shutdown' chưa và lệnh 'encapsulation dot1Q &lt;vlan&gt;' có khớp đúng ID không."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "VLAN Hopping (Switch Spoofing &amp; Double Tagging): Kẻ tấn công giả mạo tín hiệu DTP để biến cổng Access thành Trunk hoặc lồng 2 thẻ 802.1Q để nhảy sang VLAN khác. Biện pháp: Tắt DTP ('switchport nonegotiate'), gán cứng mode access, đổi Native VLAN khỏi VLAN 1 và chỉ allow VLAN cần thiết trên Trunk.",
       "Tấn công STP (Rogue Root Bridge): Kẻ tấn công gửi gói BPDU giả có Priority = 0 để cướp quyền Root Bridge nhằm chuyển hướng lưu lượng qua máy mình. Biện pháp: Bật BPDU Guard và Root Guard trên các cổng Access."
      ]
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "VLAN giải quyết 2 vấn đề lớn nào của mạng LAN phẳng (Flat Network)?",
    "a": "Cô lập miền Broadcast (giảm tải mạng) và phân đoạn bảo mật theo nhóm người dùng/phòng ban."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Phân biệt Access Port và Trunk Port.",
    "a": "Access chỉ mang 1 VLAN duy nhất (untagged, nối host); Trunk mang nhiều VLAN (tagged 802.1Q, nối Switch-Switch/Router)."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Thẻ 802.1Q Tag dài bao nhiêu byte và trường VLAN ID dài bao nhiêu bit?",
    "a": "Thẻ 802.1Q dài 4 byte; VLAN ID dài 12 bit (hỗ trợ tối đa 4094 VLAN sử dụng được)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Tại sao lại cần giao thức STP (Spanning Tree Protocol) trong mạng Layer 2 có dự phòng?",
    "a": "Ngăn vòng lặp Layer 2 (Broadcast Storm, bảng MAC flapping, bản sao frame trùng lặp)."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "So sánh ưu điểm của Inter-VLAN Routing bằng Layer 3 Switch (SVI) so với Router-on-a-Stick.",
    "a": "L3 Switch chuyển mạch phần cứng ASIC tốc độ dây, không bị nghẽn cổ chai trên 1 link vật lý như Router-on-a-Stick."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một Switch có 2 VLAN (10 và 20). Hỏi không có Router/L3 Switch thì máy ở VLAN 10 có ping được máy ở VLAN 20 không? Vì sao?",
    "a": "Không thể ping được vì VLAN tách biệt hoàn toàn ở Layer 2 (hai Broadcast Domain độc lập), muốn giao tiếp bắt buộc phải qua thiết bị Layer 3 định tuyến."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Giữa hai Switch có 3 đường cáp nối song song. Switch A có Priority 32768, MAC 0001.1111.aaaa; Switch B có Priority 24576, MAC 0001.2222.bbbb. Switch nào là Root Bridge?",
    "a": "Switch B làm Root Bridge vì có Bridge Priority nhỏ hơn (24576 &lt; 32768)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Tại sao người ta khuyến cáo đổi Native VLAN trên đường Trunk sang một VLAN không sử dụng (ví dụ VLAN 999)?",
    "a": "Giảm rủi ro tấn công VLAN Hopping (Double Tagging) và tránh rò rỉ lưu lượng quản trị trên VLAN 1 mặc định."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết lệnh tạo VLAN 30 tên 'Servers' và gán cổng Fa0/10 vào VLAN 30 ở chế độ Access trên Cisco IOS.",
    "a": "'vlan 30', 'name Servers', 'int fa0/10', 'switchport mode access', 'switchport access vlan 30'."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Viết lệnh cấu hình kiểm tra bảng VLAN và trạng thái cổng Trunk trên Switch Cisco.",
    "a": "'show vlan brief' và 'show interfaces trunk'."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Cổng nối giữa SW1 và SW2 liên tục báo lỗi 'Native VLAN mismatch'. Nguyên nhân và cách khắc phục?",
    "a": "Hai đầu đường Trunk cấu hình Native VLAN khác ID nhau -&gt; phải cấu hình 'switchport trunk native vlan &lt;cùng ID&gt;' giống nhau ở cả hai đầu."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích cơ chế bảo vệ của tính năng 'spanning-tree bpduguard enable' trên các cổng cắm PC của người dùng.",
    "a": "Khi một cổng Access (nơi chỉ nên cắm PC) nhận được gói tin BPDU (từ switch lạ hoặc kẻ tấn công), BPDU Guard lập tức đưa cổng vào trạng thái err-disabled để bảo vệ cấu trúc STP."
   }
  ],
  "answerMode": "individual",
  "answerNote": ""
 },
 {
  "id": 7,
  "chapter": 1,
  "docTitle": "ROUTING: STATIC ROUTING, DEFAULT ROUTE, OSPF VÀ BGP",
  "desc": "Cách Router quyết định đường đi, bảng định tuyến, định tuyến tĩnh và các giao thức định tuyến động.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu cách Router tra bảng định tuyến theo nguyên tắc Longest Prefix Match và Administrative Distance (AD).",
       "Cấu hình chính xác Static Route và Default Route (0.0.0.0/0).",
       "Nắm vững nguyên lý hoạt động của OSPF (Link-State, Area 0, Cost) trong mạng doanh nghiệp.",
       "Hiểu vai trò và bản chất của BGP (Path-Vector, AS) ở biên mạng kết nối Internet."
      ]
     }
    ]
   },
   {
    "num": "02",
    "docHeading": "Khái niệm và bản chất",
    "blocks": [
     {
      "t": "p",
      "html": "Routing (Định tuyến) là quá trình chuyển tiếp gói tin IP từ mạng này sang mạng khác dựa trên bảng định tuyến (Routing Table). Router chỉ lưu 2 thông tin chính cho mỗi tuyến: Mạng đích (Destination Prefix) và Hướng đi tiếp (Next-Hop IP hoặc Exit Interface). Khi nhận gói tin, Router luôn ưu tiên quy tắc Longest Prefix Match (khớp dài nhất/cụ thể nhất, ví dụ /26 thắng /24). Nếu có nhiều giao thức cùng học một prefix giống hệt nhau, Router chọn giao thức có Administrative Distance (AD) thấp hơn."
     },
     {
      "t": "table",
      "headers": [
       "<strong>Nguồn học tuyến</strong>",
       "<strong>AD mặc định (Cisco)</strong>",
       "<strong>Phạm vi sử dụng</strong>"
      ],
      "rows": [
       [
        "Connected (C)",
        "0",
        "Mạng cắm trực tiếp trên cổng Router"
       ],
       [
        "Static Route (S)",
        "1",
        "Cấu hình thủ công, mạng nhỏ hoặc đường dự phòng"
       ],
       [
        "eBGP",
        "20",
        "Định tuyến giữa các hệ tự trị (AS) khác nhau trên Internet"
       ],
       [
        "OSPF (O)",
        "110",
        "Định tuyến động nội bộ (IGP) phổ biến nhất trong doanh nghiệp"
       ],
       [
        "RIP",
        "120",
        "Giao thức cũ (Distance-Vector, giới hạn 15 hop)"
       ],
       [
        "iBGP",
        "200",
        "BGP chạy bên trong cùng một AS"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động chi tiết",
    "blocks": [
     {
      "t": "h",
      "html": "<strong>3.1. Static Routing &amp; Default Route</strong>"
     },
     {
      "t": "p",
      "html": "Static Route do quản trị viên khai báo cố định. Default Route (0.0.0.0/0) là tuyến 'bắt tất cả' (Gateway of Last Resort), dùng để đẩy mọi lưu lượng không rõ đích (như truy cập Internet) ra Router biên/ISP."
     },
     {
      "t": "h",
      "html": "<strong>3.2. OSPF (Open Shortest Path First - RFC 2328)</strong>"
     },
     {
      "t": "p",
      "html": "Là giao thức Link-State (IGP). Các Router trong cùng một Area trao đổi LSA (Link-State Advertisement) để xây dựng bản đồ mạng giống hệt nhau (LSDB), sau đó chạy thuật toán Dijkstra (SPF) tính đường đi có tổng Cost nhỏ nhất (Cost = Reference Bandwidth / Interface Bandwidth). Mọi mạng OSPF đa vùng đều phải kết nối về Area 0 (Backbone Area)."
     },
     {
      "t": "h",
      "html": "<strong>3.3. BGP (Border Gateway Protocol - RFC 4271)</strong>"
     },
     {
      "t": "p",
      "html": "Là giao thức định tuyến cốt lõi của Internet, hoạt động trên TCP port 179. BGP coi mỗi tổ chức/ISP là một AS (Autonomous System) và chọn đường dựa trên các thuộc tính chính sách (AS-Path, Local Preference, MED...) thay vì chỉ dựa vào tốc độ như OSPF."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [LAN A: 192.168.1.0/24]--[ R1 ]---(10.0.12.0/30)---[ R2 ]--[LAN B: 192.168.2.0/24]\n                                                        |\n                                                   (ISP / Internet)\n  OSPF Area 0 chạy trên R1 <-> R2 để tự học LAN A và LAN B.\n  Default Route trên R2 trỏ ra ISP (0.0.0.0/0).",
      "label": "<strong>Hình 7.1: Kết hợp OSPF nội bộ và Default Route ra Internet</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Trong mạng doanh nghiệp: dùng OSPF để tự động hội tụ đường đi giữa các VLAN/chi nhánh nội bộ; dùng Default Route (Static) hoặc eBGP tại Router biên khi doanh nghiệp thuê 2 đường Internet từ 2 ISP khác nhau (Dual-Homing) có sở hữu dải IP Public và ASN riêng."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Trên R1 (giả sử Gi0/0 nối LAN A 192.168.1.1/24, Gi0/1 nối R2 10.0.12.1/30):\nR1(config)# ip route 0.0.0.0 0.0.0.0 10.0.12.2        ! Default route sang R2\nR1(config)# router ospf 1\nR1(config-router)# router-id 1.1.1.1\nR1(config-router)# network 192.168.1.0 0.0.0.255 area 0\nR1(config-router)# network 10.0.12.0 0.0.0.3 area 0\nR1(config-router)# passive-interface gigabitEthernet 0/0\n\n# Kiểm tra:\nR1# show ip ospf neighbor\nR1# show ip route",
      "label": "<strong>Cấu hình Default Route và OSPF Single-Area trên Cisco IOS</strong>"
     },
     {
      "t": "p",
      "html": "<strong>Kết quả mong đợi: </strong>'show ip ospf neighbor' hiển thị R2 ở trạng thái FULL. 'show ip route' hiển thị tuyến O (OSPF) học được 192.168.2.0/24 và tuyến S* (Static Default Route)."
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Hai Router R1 và R2 nối trực tiếp nhưng không thiết lập được quan hệ láng giềng OSPF (không thấy FULL)."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra các điều kiện bắt buộc để lên OSPF Neighbor: (1) Cùng Area ID; (2) Cùng Subnet/Mask trên link nối; (3) Hello/Dead timer khớp nhau; (4) Không trùng Router-ID; (5) Không đặt nhầm 'passive-interface' trên cổng nối Router kia; (6) Khớp xác thực/MTU."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "OSPF Route Injection: Nếu không xác thực, kẻ tấn công có thể giả mạo bản tin OSPF để chèn tuyến giả (Blackhole hoặc MitM). Biện pháp: Bật xác thực OSPF (MD5/SHA-256) và cấu hình 'passive-interface' trên mọi cổng hướng về người dùng.",
       "BGP Hijacking: Kẻ xấu quảng bá sai dải IP của tổ chức khác trên Internet. Biện pháp: Triển khai RPKI (Resource Public Key Infrastructure) để xác thực nguồn gốc tuyến BGP."
      ]
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt nguyên tắc Longest Prefix Match và Administrative Distance (AD).",
    "a": "Longest Prefix Match chọn prefix cụ thể nhất (mask dài nhất); AD dùng để chọn nguồn tin cậy hơn khi CÙNG 1 prefix."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Kể tên AD mặc định trên Cisco của Connected, Static, OSPF và eBGP.",
    "a": "Connected = 0; Static = 1; OSPF = 110; eBGP = 20."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Default Route có địa chỉ mạng và Subnet Mask là gì? Khi nào nó được dùng?",
    "a": "0.0.0.0/0 (0.0.0.0 0.0.0.0), dùng khi gói tin không khớp bất kỳ tuyến cụ thể nào khác."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "OSPF thuộc loại giao thức định tuyến nào (Distance-Vector hay Link-State)? Nó dùng metric gì?",
    "a": "Link-State; dùng metric là Cost (dựa trên băng thông)."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao BGP chạy trên nền TCP port 179 và khác gì với OSPF?",
    "a": "BGP là giao thức EGP/Path-Vector chạy giữa các AS trên Internet, chọn đường theo chính sách (policy), dùng TCP 179 để trao đổi tin cậy."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Trong bảng định tuyến có 3 tuyến: 10.1.0.0/16 (Static), 10.1.1.0/24 (OSPF) và 0.0.0.0/0 (Static). Gói tin có đích 10.1.1.5 sẽ đi theo tuyến nào?",
    "a": "Đi theo 10.1.1.0/24 (OSPF) vì quy tắc Longest Prefix Match (/24 thắng /16 và /0)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Viết lệnh Static Route trên R1 để tới mạng 172.16.20.0/24 qua Next-Hop 10.0.12.2.",
    "a": "'ip route 172.16.20.0 255.255.255.0 10.0.12.2'."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Cho biết Wildcard Mask tương ứng với Subnet Mask 255.255.255.192 (/26).",
    "a": "0.0.0.63 (lấy 255.255.255.255 trừ 255.255.255.192)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết lệnh kiểm tra bảng định tuyến và danh sách láng giềng OSPF trên Router Cisco.",
    "a": "'show ip route' và 'show ip ospf neighbor'."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Cấu hình passive-interface cho cổng LAN Gi0/0 trong tiến trình OSPF 1 để không gửi gói Hello ra máy người dùng.",
    "a": "'router ospf 1' -&gt; 'passive-interface gigabitEthernet 0/0'."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Lệnh 'show ip ospf neighbor' thấy kẹt ở trạng thái EXSTART/EXCHANGE giữa 2 Router. Lỗi phổ biến nhất là gì?",
    "a": "Lệch MTU (Maximum Transmission Unit) giữa hai cổng nối trực tiếp."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Tại sao khi triển khai doanh nghiệp có 2 ISP khác nhau để chạy dự phòng IP Public, người ta phải dùng eBGP thay vì chỉ Static Route?",
    "a": "Chỉ có eBGP mới cho phép quảng bá dải IP Public của doanh nghiệp sang cả 2 ISP và tự động hội tụ/chuyển mạch khi 1 ISP đứt cáp mà không cần đổi IP dịch vụ."
   }
  ],
  "answerMode": "individual",
  "answerNote": ""
 },
 {
  "id": 8,
  "chapter": 1,
  "docTitle": "NETWORK SERVICES: DHCP, DNS, NAT, PAT, NTP VÀ SNMP",
  "desc": "Các dịch vụ hạ tầng thiết yếu giúp hệ thống mạng doanh nghiệp vận hành tự động, kết nối Internet và giám sát.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu quy trình cấp phát IP tự động DORA của DHCP (UDP 67/68) và vai trò DHCP Relay.",
       "Giải thích cách DNS phân giải tên miền sang IP (đệ quy/lặp) và các bản ghi phổ biến (A, AAAA, CNAME, MX, PTR).",
       "Phân biệt chính xác Static NAT, Dynamic NAT và PAT (NAT Overload).",
       "Hiểu vai trò của NTP (đồng bộ thời gian cho Log/Bảo mật) và SNMP (giám sát thiết bị mạng)."
      ]
     }
    ]
   },
   {
    "num": "02",
    "docHeading": "Khái niệm và bản chất",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Dịch vụ</strong>",
       "<strong>Port chuẩn</strong>",
       "<strong>Vai trò cốt lõi trong mạng doanh nghiệp</strong>"
      ],
      "rows": [
       [
        "DHCP",
        "UDP 67 (Server) / 68 (Client)",
        "Cấp tự động IP, Subnet Mask, Default Gateway, DNS Server"
       ],
       [
        "DNS",
        "UDP/TCP 53",
        "Phân giải tên miền (example.com) thành địa chỉ IP và ngược lại"
       ],
       [
        "NAT / PAT",
        "Hoạt động ở L3/L4",
        "Dịch Private IP nội bộ sang Public IP để truy cập Internet"
       ],
       [
        "NTP",
        "UDP 123",
        "Đồng bộ đồng hồ chuẩn (UTC) trên mọi Router/Switch/Firewall/Server"
       ],
       [
        "SNMP",
        "UDP 161 (Query) / 162 (Trap)",
        "Thu thập thông số giám sát (CPU, RAM, traffic, trạng thái cổng)"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động chi tiết",
    "blocks": [
     {
      "t": "h",
      "html": "<strong>3.1. DHCP — Quy trình DORA</strong>"
     },
     {
      "t": "ol",
      "items": [
       "Discover (Broadcast): Client mới cắm mạng phát gói tìm DHCP Server.",
       "Offer (Unicast/Broadcast): Server đề nghị một IP còn trống kèm lease time.",
       "Request (Broadcast): Client chính thức xin thuê IP đó (và báo cho các DHCP server khác biết).",
       "Acknowledge - ACK (Unicast/Broadcast): Server xác nhận và lưu bảng cấp phát."
      ]
     },
     {
      "t": "h",
      "html": "<strong>3.2. NAT và PAT (RFC 3022)</strong>"
     },
     {
      "t": "ul",
      "items": [
       "Static NAT: Ánh xạ 1–1 cố định (1 Private IP &lt;-&gt; 1 Public IP), dùng để xuất bản Server (Web/Mail) ra ngoài.",
       "Dynamic NAT: Ánh xạ linh hoạt từ 1 nhóm Private IP sang 1 nhóm (pool) Public IP.",
       "PAT (Port Address Translation / NAT Overload): Hàng trăm/nghìn Private IP dùng CHUNG 1 Public IP bằng cách phân biệt qua số Source Port duy nhất ở Layer 4."
      ]
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế (PAT)",
    "blocks": [
     {
      "t": "pre",
      "code": "  [PC1: 192.168.10.10:50100] ---+\n                                +--> [Router biên: NAT/PAT] ---> [Internet: 8.8.8.8:443]\n  [PC2: 192.168.10.20:50100] ---+     (Public IP: 203.0.113.5)\n\n  Bảng dịch NAT (NAT Table):\n  Inside Local              Inside Global\n  192.168.10.10:50100  <->  203.0.113.5:50100\n  192.168.10.20:50100  <->  203.0.113.5:50101  (Đổi port để không đụng độ!)",
      "label": "<strong>Hình 8.1: Cơ chế PAT (NAT Overload) dịch nhiều máy nội bộ qua 1 Public IP</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Khi DHCP Server đặt ở VLAN Servers trung tâm, Router/L3 Switch ở các VLAN nhân viên phải cấu hình DHCP Relay ('ip helper-address &lt;IP DHCP&gt;') để chuyển tiếp gói Discover Broadcast thành Unicast tới Server. NTP là yêu cầu bắt buộc trong điều tra số (Forensics) và SIEM vì nếu log lệch giờ sẽ không thể ghép nối sự kiện tấn công."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Cấu hình PAT (NAT Overload) trên Router biên R1:\nR1(config)# interface gi0/0\nR1(config-if)# ip nat inside\nR1(config)# interface gi0/1\nR1(config-if)# ip nat outside\nR1(config)# access-list 1 permit 192.168.10.0 0.0.0.255\nR1(config)# ip nat inside source list 1 interface gi0/1 overload\n\n# Kiểm tra:\nR1# show ip nat translations",
      "label": "<strong>Cấu hình PAT trên Router Cisco IOS</strong>"
     },
     {
      "t": "p",
      "html": "<strong>Kết quả mong đợi: </strong>PC trong mạng 192.168.10.0/24 ping ra ngoài; lệnh 'show ip nat translations' hiển thị các dòng ánh xạ Inside Local sang Inside Global (IP cổng Gi0/1)."
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Người dùng cắm dây mạng nhưng PC nhận IP 169.254.x.x (APIPA), không vào được mạng."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>PC không liên lạc được với DHCP Server. Kiểm tra: (1) Dịch vụ DHCP/Pool có bị hết IP (exhausted) không; (2) Router giữa các VLAN đã có lệnh 'ip helper-address' trỏ đúng IP Server chưa; (3) Firewall/ACL có chặn UDP 67/68 không."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Rogue DHCP Server: Kẻ tấn công dựng DHCP giả cấp Default Gateway/DNS độc hại cho nạn nhân. Biện pháp: Bật DHCP Snooping (chỉ cổng uplink là trusted).",
       "DNS Spoofing / Cache Poisoning: Giả mạo kết quả phân giải tên miền. Biện pháp: Sử dụng DNSSEC và DNS-over-HTTPS/TLS (DoH/DoT).",
       "SNMP không an toàn: SNMPv1/v2c dùng community string truyền rõ (như 'public'/'private'). Biện pháp: Luôn dùng SNMPv3 (có xác thực và mã hóa)."
      ]
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Nêu 4 bước của quy trình cấp phát IP tự động DHCP (DORA).",
    "a": "Discover -&gt; Offer -&gt; Request -&gt; Acknowledge."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Phân biệt bản ghi DNS loại A, AAAA, CNAME và MX.",
    "a": "A (tên miền -&gt; IPv4); AAAA (tên miền -&gt; IPv6); CNAME (bí danh trỏ tên miền khác); MX (chỉ định máy chủ Mail)."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Phân biệt Static NAT và PAT (NAT Overload).",
    "a": "Static NAT dịch 1–1 cố định; PAT dịch nhiều Private IP sang 1 Public IP bằng số Port."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Tại sao giao thức NTP (UDP 123) lại đặc biệt quan trọng trong an ninh mạng?",
    "a": "Đảm bảo đồng bộ thời gian chính xác trên mọi log Firewall/IDS/Server để phục vụ điều tra sự cố (Incident Response/Forensics) và xác thực chứng chỉ/Kerberos."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Phiên bản SNMP nào nên được sử dụng trong doanh nghiệp hiện nay và vì sao?",
    "a": "SNMPv3 vì hỗ trợ xác thực và mã hóa, thay vì truyền rõ community string như v1/v2c."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một văn phòng có 150 máy tính nhưng chỉ thuê 1 địa chỉ IP Public từ ISP. Cần triển khai loại NAT nào?",
    "a": "PAT (NAT Overload)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Khi PC nhận IP 169.254.12.34, điều đó nói lên trạng thái gì của dịch vụ DHCP?",
    "a": "PC không nhận được phản hồi từ DHCP Server nên tự gán địa chỉ APIPA (Link-Local)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "DHCP Server đặt ở VLAN 100 (10.0.100.10). Cần gõ lệnh gì trên interface VLAN 10 (Gateway của nhân viên) để máy VLAN 10 xin được IP?",
    "a": "'ip helper-address 10.0.100.10'."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Trên Windows/Linux, dùng lệnh 'nslookup google.com' (hoặc 'dig google.com') để kiểm tra DNS Server đang dùng và IP phân giải được.",
    "a": "Output hiển thị Server DNS và địa chỉ IP trả về (A/AAAA)."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Trên Router Cisco, lệnh nào dùng để kiểm tra bảng ánh xạ NAT đang hoạt động?",
    "a": "'show ip nat translations'."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Kỹ sư cấu hình PAT xong nhưng PC nội bộ không ra Internet được; kiểm tra 'show ip nat translations' trống trơn. Nêu 2 lỗi cấu hình hay gặp nhất.",
    "a": "(1) Quên đánh dấu 'ip nat inside' / 'ip nat outside' hoặc đặt ngược cổng; (2) ACL match sai dải IP nội bộ hoặc thiếu từ khóa 'overload'."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích cách DHCP Snooping ngăn chặn đồng thời cả tấn công Rogue DHCP Server và hỗ trợ tính năng Dynamic ARP Inspection (DAI).",
    "a": "DHCP Snooping chặn mọi gói tin phản hồi DHCP (Offer/ACK) từ các cổng untrusted (chống Rogue DHCP), đồng thời xây dựng bảng ánh xạ tin cậy (IP–MAC–Port–VLAN) gọi là DHCP Snooping Binding Table để DAI đối chiếu chống ARP Spoofing."
   }
  ],
  "answerMode": "individual",
  "answerNote": ""
 },
 {
  "id": 9,
  "chapter": 1,
  "docTitle": "WIRELESS NETWORKING, WAN VÀ KẾT NỐI GIỮA CÁC CHI NHÁNH",
  "desc": "Chuẩn Wi-Fi IEEE 802.11, bảo mật không dây WPA2/WPA3, công nghệ WAN và VPN kết nối liên chi nhánh.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu các chuẩn Wi-Fi phổ biến (Wi-Fi 5/6/6E/7), băng tần (2.4 / 5 / 6 GHz) và quy hoạch kênh không chồng lấn.",
       "Phân biệt rõ cơ chế bảo mật WEP, WPA, WPA2 và WPA3 (Personal vs Enterprise).",
       "Hiểu các công nghệ kết nối WAN doanh nghiệp: Leased Line, MPLS, Broadband và SD-WAN.",
       "Nắm vững cách dùng Site-to-Site IPsec VPN để kết nối an toàn giữa Trụ sở chính và các Chi nhánh qua Internet."
      ]
     }
    ]
   },
   {
    "num": "02",
    "docHeading": "Khái niệm và bản chất",
    "blocks": [
     {
      "t": "p",
      "html": "Mạng không dây (WLAN - IEEE 802.11) sử dụng sóng vô tuyến làm môi trường truyền dẫn. Do sóng Wi-Fi truyền tự do trong không gian (Half-Duplex, dùng cơ chế CSMA/CA tránh va chạm thay vì CSMA/CD), bất kỳ ai trong vùng phủ sóng đều có thể bắt gói tin hoặc gây nhiễu."
     },
     {
      "t": "table",
      "headers": [
       "<strong>Băng tần</strong>",
       "<strong>Đặc điểm vùng phủ &amp; tốc độ</strong>",
       "<strong>Kênh không chồng lấn (20 MHz)</strong>"
      ],
      "rows": [
       [
        "2.4 GHz",
        "Xuyên tường tốt, xa hơn nhưng tốc độ thấp và dễ nhiễu",
        "Chỉ 3 kênh: 1, 6 và 11"
       ],
       [
        "5 GHz",
        "Tốc độ cao, ít nhiễu hơn nhưng vùng phủ ngắn hơn 2.4 GHz",
        "Nhiều kênh (20+ kênh tùy quy định quốc gia)"
       ],
       [
        "6 GHz (Wi-Fi 6E/7)",
        "Băng thông rất lớn, độ trễ thấp, thiết bị mới hỗ trợ",
        "Rất nhiều kênh rộng 80/160/320 MHz"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế bảo mật Wi-Fi & Công nghệ WAN",
    "blocks": [
     {
      "t": "h",
      "html": "<strong>3.1. Chuẩn bảo mật Wi-Fi</strong>"
     },
     {
      "t": "ul",
      "items": [
       "WEP &amp; WPA (TKIP): Đã lỗi thời, bẻ khóa dễ dàng — tuyệt đối KHÔNG sử dụng.",
       "WPA2-Personal (PSK / AES-CCMP): Dùng chung 1 mật khẩu; phù hợp gia đình/văn phòng nhỏ.",
       "WPA2/WPA3-Enterprise (802.1X + RADIUS): Mỗi nhân viên đăng nhập bằng tài khoản riêng — chuẩn bắt buộc trong doanh nghiệp.",
       "WPA3 (SAE): Chống tấn công dò mật khẩu ngoại tuyến (offline dictionary attack) và hỗ trợ Protected Management Frames (PMF)."
      ]
     },
     {
      "t": "h",
      "html": "<strong>3.2. Công nghệ WAN kết nối chi nhánh</strong>"
     },
     {
      "t": "ul",
      "items": [
       "Leased Line / Metro Ethernet: Đường truyền riêng cam kết băng thông (SLA), độ trễ thấp nhưng chi phí cao.",
       "MPLS: Mạng WAN của ISP gắn nhãn (label) tối ưu cho thoại/video giữa nhiều chi nhánh, bảo mật ở lớp nhà mạng nhưng đắt đỏ.",
       "Site-to-Site IPsec VPN (qua Internet): Mã hóa toàn bộ lưu lượng giữa 2 Router/Firewall qua Internet công cộng — chi phí thấp, bảo mật cao.",
       "SD-WAN: Công nghệ WAN hiện đại quản lý tập trung, tự động điều hướng lưu lượng thông minh qua nhiều đường (MPLS + Internet + 4G/5G)."
      ]
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [HQ LAN: 10.1.0.0/16] === [FW-HQ] ===( IPsec VPN Tunnel )=== [FW-Branch] === [Branch: 10.2.0.0/16]\n                                              |\n                                       ( Internet công cộng )",
      "label": "<strong>Hình 9.1: Kết nối Trụ sở chính (HQ) và Chi nhánh qua Site-to-Site IPsec VPN</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Trong văn phòng lớn, các Access Point (Lightweight AP) được quản lý tập trung qua WLC (Wireless LAN Controller) hoặc Cloud Dashboard để đồng bộ SSID, roaming mượt mà và tự động tối ưu kênh/công suất phát. Với chi nhánh, doanh nghiệp hiện đại thường kết hợp 2 đường Internet Broadband + SD-WAN/IPsec VPN để vừa tiết kiệm chi phí vừa có dự phòng cao."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Chuẩn bị: </strong>Mô phỏng kết nối WLAN cơ bản (Packet Tracer): 1 WLC/Wireless Router, 1 Laptop, 1 Smartphone."
     },
     {
      "t": "ul",
      "items": [
       "Bước 1: Mở Wireless Router -&gt; GUI -&gt; Wireless -&gt; Basic Wireless Settings: đặt SSID = CORP-WIFI, Channel = 6 (2.4 GHz).",
       "Bước 2: Vào Wireless Security -&gt; chọn WPA2 Personal -&gt; Encryption: AES -&gt; Passphrase: mật khẩu mạnh tối thiểu 12 ký tự.",
       "Bước 3: Trên Laptop/Smartphone vào Wireless, quét và kết nối CORP-WIFI bằng đúng mật khẩu. Kiểm tra nhận IP qua DHCP và ping thành công Gateway."
      ]
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Nhân viên báo Wi-Fi trong văn phòng đông người hay bị rớt kết nối và tốc độ rất chậm dù cột sóng đầy."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Nguyên nhân thường gặp: Nhiều Access Point gần nhau cùng phát trên 1 kênh 2.4 GHz (ví dụ cùng kênh 6) gây nhiễu đồng kênh (Co-Channel Interference) hoặc chồng lấn kênh (dùng kênh 2, 3, 4). Khắc phục: Quy hoạch lại kênh 1–6–11 trên 2.4 GHz và ưu tiên chuyển thiết bị sang băng tần 5 GHz (Band Steering)."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Evil Twin / Rogue AP: Kẻ tấn công phát sóng Wi-Fi giả có cùng tên SSID doanh nghiệp để lừa người dùng kết nối và đánh cắp mật khẩu. Biện pháp: Bật WIDS/WIPS phát hiện Rogue AP và dùng WPA2/WPA3-Enterprise (xác thực chứng chỉ server).",
       "Deauthentication Attack: Kẻ tấn công gửi frame quản trị giả ép client ngắt kết nối Wi-Fi để bắt gói bắt tay (4-way handshake). Biện pháp: Bật chuẩn 802.11w / PMF (Protected Management Frames) có sẵn trên WPA3."
      ]
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Tại sao Wi-Fi (IEEE 802.11) sử dụng CSMA/CA thay vì CSMA/CD như Ethernet có dây?",
    "a": "Sóng vô tuyến là môi trường chia sẻ Half-Duplex và thiết bị không thể vừa phát vừa nghe để phát hiện va chạm trực tiếp trên không trung nên phải dùng CSMA/CA (tránh va chạm)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Kể tên 3 kênh không chồng lấn trên băng tần 2.4 GHz (chuẩn 20 MHz).",
    "a": "Kênh 1, 6 và 11."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Phân biệt WPA2-Personal và WPA2-Enterprise.",
    "a": "WPA2-Personal dùng 1 mật khẩu chung (PSK); WPA2-Enterprise xác thực từng người dùng qua máy chủ RADIUS (802.1X)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Nêu 2 ưu điểm chính của chuẩn bảo mật WPA3 so với WPA2.",
    "a": "Thay PSK bằng SAE (chống dò mật khẩu ngoại tuyến) và bắt buộc PMF (802.11w, chống tấn công deauth)."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "So sánh ngắn gọn MPLS và Site-to-Site IPsec VPN khi kết nối các chi nhánh.",
    "a": "MPLS có SLA và độ trễ ổn định nhưng đắt đỏ; IPsec VPN chạy trên Internet giá rẻ hơn nhiều nhưng phụ thuộc chất lượng đường Internet."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một văn phòng đặt 3 Access Point 2.4 GHz cạnh nhau trên cùng một tầng. Nên cấu hình kênh nào cho từng AP để tránh nhiễu?",
    "a": "Lần lượt kênh 1, kênh 6 và kênh 11."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Công ty muốn kết nối 20 chi nhánh nhỏ với chi phí tối ưu và bảo mật qua Internet sẵn có. Nên chọn công nghệ WAN nào?",
    "a": "Site-to-Site IPsec VPN (hoặc SD-WAN tích hợp IPsec VPN)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Khi một nhân viên nghỉ việc, dùng WPA2-Personal (PSK) gây ra rủi ro và bất tiện gì so với WPA2-Enterprise?",
    "a": "Với PSK, nhân viên cũ vẫn biết mật khẩu chung nên phải đổi mật khẩu trên toàn bộ AP và tất cả thiết bị còn lại; với Enterprise, chỉ cần vô hiệu hóa đúng tài khoản đó trên AD/RADIUS."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Trên máy tính cá nhân (Windows: 'netsh wlan show interfaces' / macOS/Linux: 'iwconfig' hoặc cài đặt Wi-Fi), kiểm tra băng tần, kênh (channel) và chuẩn bảo mật (WPA2/WPA3) của mạng Wi-Fi đang kết nối.",
    "a": "Xem các dòng Radio type, Band (2.4/5 GHz), Channel và Authentication (WPA2/WPA3-Personal/Enterprise)."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Thiết kế trên Packet Tracer 1 Wireless Router phát SSID 'CORP-SECURE' chuẩn WPA2-AES và kết nối 2 thiết bị không dây.",
    "a": "Cấu hình SSID = CORP-SECURE, Security = WPA2 Personal (AES), kết nối 2 client và ping kiểm tra."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Sau khi bật mật khẩu Wi-Fi mới trên AP, một số laptop cũ không kết nối được trong khi điện thoại mới kết nối bình thường. Nêu 2 nguyên nhân khả dĩ.",
    "a": "(1) Card Wi-Fi cũ không hỗ trợ WPA3 hoặc băng tần 5/6 GHz mới; (2) Laptop còn lưu profile mật khẩu cũ bị xung đột."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích tại sao SD-WAN lại giúp tăng tính sẵn sàng (High Availability) cho doanh nghiệp có cả đường MPLS và đường Internet Broadband.",
    "a": "SD-WAN liên tục đo chất lượng (độ trễ, packet loss, jitter) của cả hai đường; khi đường MPLS suy giảm hoặc đứt, SD-WAN tự động chuyển lưu lượng quan trọng (như VoIP/ERP) sang đường Internet/VPN mà người dùng gần như không bị gián đoạn."
   }
  ],
  "answerMode": "individual",
  "answerNote": ""
 }
];
