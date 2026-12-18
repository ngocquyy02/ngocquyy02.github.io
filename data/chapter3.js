/* ==========================================================================
 * Giáo trình Network Security Engineer — Dữ liệu Chương 3: Network Operations & Security Engineering (Bài 19–29)
 * Tệp dữ liệu tách riêng để dễ bảo trì. Nạp bằng <script src="data/chapter3.js"></script>
 * Cấu trúc mỗi bài: id, docTitle, desc, sections[8] (blocks: p/h/ul/ol/table/pre/code/cap),
 * exercises[12] (tag LT/VD/TH/TS/NC, q, a) và answerMode.
 * Đáp án từng câu: Bài 1–9 theo giáo trình gốc; Bài 10–33 theo tệp
 * "Đáp án bài 10 - 33 đã tách.docx" (mỗi câu một đáp án riêng, không gộp nhóm).
 * ========================================================================== */
window.CURRICULUM_DATA = window.CURRICULUM_DATA || {};
window.CURRICULUM_DATA[3] = [
 {
  "id": 19,
  "chapter": 3,
  "docTitle": "THIẾT KẾ KIẾN TRÚC MẠNG DOANH NGHIỆP: CORE, DISTRIBUTION, ACCESS",
  "desc": "Mô hình phân tầng chuẩn (Hierarchical Design) giúp mạng doanh nghiệp mở rộng linh hoạt và dễ bảo trì.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Phân biệt rõ vai trò của 3 tầng Access, Distribution và Core trong thiết kế Campus.",
       "Biết khi nào nên dùng mô hình 2 tầng (Collapsed Core) và khi nào dùng 3 tầng."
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
       "<strong>Tầng</strong>",
       "<strong>Vai trò cốt lõi</strong>",
       "<strong>Chức năng điển hình</strong>"
      ],
      "rows": [
       [
        "Access",
        "Điểm kết nối thiết bị đầu cuối (PC, AP, IP Phone)",
        "Port Security, 802.1X, PoE, gán VLAN"
       ],
       [
        "Distribution",
        "Tổng hợp lưu lượng từ Access & áp dụng chính sách",
        "Inter-VLAN Routing, ACL, QoS, dự phòng HSRP/VRRP"
       ],
       [
        "Core",
        "Xương sống chuyển mạch tốc độ cực cao giữa các khối",
        "Chuyển tiếp nhanh (không lọc ACL phức tạp ở Core)"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Mô hình 2 tầng vs 3 tầng",
    "blocks": [
     {
      "t": "p",
      "html": "Với doanh nghiệp vừa và nhỏ (&lt; 200 thiết bị hoặc 1 tòa nhà nhỏ), tầng Core và Distribution thường gộp chung thành Collapsed Core (2 tầng) để tiết kiệm chi phí. Với tập đoàn hoặc campus nhiều tòa nhà, mô hình 3 tầng tách bạch giúp thay đổi cấu hình ở Access không ảnh hưởng xương sống Core."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "         [ Core Switch 1 ] ==== [ Core Switch 2 ]   (Chuyển mạch tốc độ cao)\n            /         \\          /         \\\n    [ Dist-SW1 ] === [ Dist-SW2 ]                   (Routing, ACL, Policy)\n       /    \\           /    \\\n  [Acc-1] [Acc-2]   [Acc-3] [Acc-4]                 (PC, AP, Camera, 802.1X)",
      "label": "<strong>Hình 19.1: Kiến trúc Campus 3 tầng có dự phòng kép (Redundant Links)</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Kết hợp mô hình Spine-Leaf cho trung tâm dữ liệu (Data Center) để tối ưu lưu lượng East-West giữa các máy chủ ảo hóa và microservices."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Trên Distribution Switch (tạo EtherChannel LACP dự phòng uplink):\nDist1(config)# interface range gi0/1 - 2\nDist1(config-if-range)# channel-group 1 mode active\nDist1(config-if-range)# interface port-channel 1\nDist1(config-if)# switchport mode trunk\nDist1# show etherchannel summary",
      "label": "<strong>Gộp đường liên kết uplink bằng LACP (IEEE 802.3ad)</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Một đường uplink từ Access lên Distribution bị đứt khiến cả tầng mất mạng."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra 'show etherchannel summary' và thiết kế kết nối dự phòng chéo (Dual-Homing) từ Access lên cả Dist-SW1 và Dist-SW2."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Đặt chính sách kiểm soát truy cập người dùng (802.1X, Port Security) ở Access và ACL/Firewall giữa các khối ở Distribution; giữ Core sạch để đảm bảo hiệu năng."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Nêu chức năng chính của 3 tầng Core, Distribution và Access.",
    "a": "Access: kết nối thiết bị đầu cuối (PC, AP, IP Phone). Distribution: tổng hợp lưu lượng, định tuyến Inter-VLAN, ACL/QoS. Core: chuyển mạch xương sống tốc độ cực cao giữa các khối."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Collapsed Core là gì và phù hợp với quy mô nào?",
    "a": "Collapsed Core là mô hình 2 tầng gộp chung Core và Distribution, phù hợp với doanh nghiệp vừa và nhỏ (&lt; 200 thiết bị hoặc 1 tòa nhà nhỏ)."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Tại sao không nên cấu hình các ACL phức tạp trực tiếp trên tầng Core?",
    "a": "Vì lọc ACL phức tạp tốn tài nguyên xử lý và làm giảm tốc độ chuyển tiếp của xương sống Core."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Lợi ích của EtherChannel/LACP trong thiết kế phân tầng là gì?",
    "a": "Tăng băng thông tổng, cân bằng tải và cung cấp dự phòng tự động giữa các đường uplink."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Khác biệt cơ bản giữa lưu lượng North-South và East-West?",
    "a": "North-South là lưu lượng đi ra/vào giữa mạng nội bộ và bên ngoài (Internet). East-West là lưu lượng trao đổi ngang giữa các máy chủ nội bộ với nhau."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một tòa nhà 2 tầng có 120 nhân viên nên chọn mô hình 2 tầng hay 3 tầng?",
    "a": "Chọn mô hình 2 tầng (Collapsed Core) để tối ưu chi phí và đơn giản hóa vận hành."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Khi một Access Switch mất kết nối lên Dist-SW1, thiết kế nào giúp mạng không bị gián đoạn?",
    "a": "Thiết kế dự phòng chéo (Dual-Homing) nối Access Switch lên cả Dist-SW1 và Dist-SW2."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Tính năng PoE (Power over Ethernet) thường được triển khai ở tầng nào?",
    "a": "Triển khai ở tầng Access (để cấp nguồn cho IP Phone, AP, Camera)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết lệnh gộp 2 cổng Gi0/1 và Gi0/2 thành Port-Channel 1 dùng LACP (mode active).",
    "a": "interface range gi0/1 - 2<br> channel-group 1 mode active<br>interface port-channel 1<br> switchport mode trunk"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Viết lệnh kiểm tra trạng thái các Port-Channel trên Cisco IOS.",
    "a": "show etherchannel summary"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Cổng Port-Channel không lên trạng thái (SU) sau khi cấu hình. Nêu 2 lỗi phổ biến.",
    "a": "Lệch tốc độ/duplex hoặc cấu hình VLAN/Trunk mode không khớp nhau giữa hai đầu."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích vì sao kiến trúc Spine-Leaf phù hợp cho Data Center hiện đại hơn 3 tầng truyền thống.",
    "a": "Spine-Leaf đảm bảo độ trễ đồng nhất (mọi server cách nhau đúng 1 hop qua Spine) và tối ưu băng thông cho lưu lượng East-West lớn."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 20,
  "chapter": 3,
  "docTitle": "THIẾT KẾ HỆ THỐNG FIREWALL, DMZ VÀ BẢO MẬT NHIỀU LỚP",
  "desc": "Thiết kế biên mạng an toàn với kiến trúc Dual-Firewall, vùng đệm DMZ và nguyên lý Zero Trust biên.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Phân biệt mô hình Three-Legged Firewall và Dual-Firewall (Back-to-Back DMZ).",
       "Thiết kế luồng lưu lượng tối thiểu (Least Privilege) giữa Internet, DMZ và Internal."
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
      "html": "Kiến trúc Three-Legged dùng 1 cụm Firewall nối 3 vùng (Internet, DMZ, Internal) — tiết kiệm nhưng nếu Firewall bị chiếm quyền thì cả DMZ lẫn Internal cùng rủi ro. Kiến trúc Dual-Firewall (Front-end và Back-end) đặt DMZ ở giữa 2 lớp Firewall độc lập (có thể khác hãng để tăng Defense in Depth)."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Ma trận luồng (Traffic Flow Matrix)",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Nguồn (Source)</strong>",
       "<strong>Đích (Destination)</strong>",
       "<strong>Hành động mặc định</strong>",
       "<strong>Ghi chú</strong>"
      ],
      "rows": [
       [
        "Internet",
        "DMZ (Web/WAF)",
        "Allow TCP 443",
        "Chỉ mở đúng dịch vụ công khai"
       ],
       [
        "Internet",
        "Internal LAN",
        "DENY",
        "Tuyệt đối cấm kết nối trực tiếp"
       ],
       [
        "DMZ",
        "Internal LAN",
        "DENY (chỉ ngoại lệ DB)",
        "Chỉ mở đúng IP/Port ứng dụng cần"
       ],
       [
        "Internal LAN",
        "Internet",
        "Allow có kiểm soát",
        "Qua NGFW / Proxy / URL Filter"
       ]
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
      "code": "  [Internet] --- [FW-External] --- [ DMZ: WAF / Web / Mail ] --- [FW-Internal] --- [LAN / DB]",
      "label": "<strong>Hình 20.1: Mô hình Dual-Firewall (Screened Subnet / Back-to-Back DMZ)</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Kết hợp WAF (Web Application Firewall) đặt trước các Web Server ở DMZ để lọc các tấn công Layer 7 (SQLi, XSS) mà Firewall L3/L4 thông thường không chặn được."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Yêu cầu: </strong>Xây dựng bảng Firewall Policy Matrix gồm tối thiểu 5 rule cho hệ thống thương mại điện tử có vùng Untrust, DMZ (Web Server 10.10.20.10) và Trust (DB Server 10.10.30.10:5432)."
     },
     {
      "t": "ul",
      "items": [
       "Rule 1: Untrust -&gt; DMZ (10.10.20.10) TCP 443 -&gt; ALLOW (Log).",
       "Rule 2: DMZ (10.10.20.10) -&gt; Trust (10.10.30.10) TCP 5432 -&gt; ALLOW (Log).",
       "Rule 3: Any -&gt; Any -&gt; DENY (Implicit Deny + Log)."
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
      "html": "<strong>Hiện tượng: </strong>Web Server ở DMZ nhận kết nối HTTPS bình thường nhưng báo lỗi không đọc được cơ sở dữ liệu nội bộ."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra rule trên FW-Internal xem đã mở đúng cổng DB (5432/3306) từ đúng IP nguồn Web Server tới đúng IP đích DB Server chưa."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Không bao giờ đặt Domain Controller hoặc máy chủ Backup trực tiếp trong vùng DMZ."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt Three-Legged Firewall và Dual-Firewall.",
    "a": "Three-Legged dùng 1 cụm Firewall nối cả 3 vùng (Internet, DMZ, Internal). Dual-Firewall đặt DMZ giữa 2 lớp Firewall độc lập (Front-end và Back-end)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "WAF bảo vệ lớp nào mà Firewall L3/L4 không bảo vệ được?",
    "a": "WAF bảo vệ ở Layer 7 (HTTP/HTTPS), giúp lọc các tấn công ứng dụng web như SQLi và XSS."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Tại sao vùng DMZ cần tách riêng khỏi cả Internet lẫn LAN nội bộ?",
    "a": "Để cô lập các máy chủ công khai; nếu máy chủ ở DMZ bị xâm nhập thì kẻ tấn công không đi thẳng vào mạng nội bộ được."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Tại sao việc bật ghi log (Logging) trên rule Deny là rất quan trọng?",
    "a": "Log Deny giúp phát hiện sớm hành vi dò quét cổng, thăm dò lỗ hổng và hỗ trợ điều tra sự cố."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Lợi ích của việc dùng 2 hãng Firewall khác nhau trong mô hình Dual-Firewall là gì?",
    "a": "Giảm rủi ro cả hai lớp cùng bị khai thác bởi một lỗ hổng 0-day giống nhau."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Lập rule cho phép nhân viên ở Internal truy cập Web Server DMZ để kiểm thử.",
    "a": "Internal (Trust) → DMZ (Web Server IP) | Service: TCP 443 | Action: ALLOW (Log)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Khách hàng từ Internet có cần kết nối trực tiếp vào Database Server không? Vì sao?",
    "a": "Không; chỉ Web Server trong DMZ mới được mở cổng DB cụ thể vào trong nhằm tránh lộ dữ liệu gốc ra Internet."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Khi triển khai cặp Firewall HA Active/Passive, cần cấu hình đồng bộ thành phần nào?",
    "a": "Cần đồng bộ cấu hình (config) và bảng trạng thái phiên (session/state table)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Phác thảo sơ đồ ASCII cho mạng có WAF, Web Server (DMZ) và DB (Internal).",
    "a": "[Internet] --- [FW-External] --- [WAF] --- [Web Server (DMZ)] --- [FW-Internal] --- [DB (Internal)]"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Xác định 4 trường tối thiểu bắt buộc có trong một Firewall Policy Rule chuẩn.",
    "a": "4 trường tối thiểu: Source Zone/IP, Destination Zone/IP, Service/Port, và Action (+ Log)."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Chỉnh sửa rule trên FW-External nhưng không có hiệu lực đối với lưu lượng Internet vào DMZ. Nêu 2 nguyên nhân hay gặp.",
    "a": "Thứ tự rule bị một rule tổng quát phía trên khớp trước, hoặc chưa commit/apply cấu hình (hoặc sai NAT rule)."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích vì sao một DMZ vẫn cần bảo mật nội bộ (kiểm soát East-West giữa các server trong DMZ).",
    "a": "Để ngăn chặn trường hợp một máy chủ (ví dụ Web Server) bị chiếm quyền rồi lây lan sang máy chủ khác cùng nằm trong DMZ (ví dụ Mail Server)."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 21,
  "chapter": 3,
  "docTitle": "BẢO MẬT HỆ THỐNG MẠNG NHIỀU VLAN VÀ NHIỀU CHI NHÁNH",
  "desc": "Áp dụng VLAN ACL, VRF/segmentation và mã hóa liên chi nhánh bằng IPsec VPN/SD-WAN.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Thiết kế phân tách lưu lượng giữa các VLAN nhạy cảm (Finance, HR, Guest, IoT).",
       "Đảm bảo an toàn đường truyền liên chi nhánh bằng IPsec VPN và nguyên tắc kiểm soát tập trung."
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
      "html": "Mạng nhiều VLAN không tự động an toàn nếu Router/L3 Switch cho phép định tuyến tự do giữa tất cả các VLAN. Do đó, cần áp dụng kiểm soát truy cập liên VLAN (Inter-VLAN Filtering) bằng ACL trên SVI hoặc chuyển luồng về Firewall trung tâm."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Hub-and-Spoke vs Mesh VPN",
    "blocks": [
     {
      "t": "p",
      "html": "Mô hình Hub-and-Spoke định tuyến lưu lượng các chi nhánh (Spoke) qua trụ sở chính (Hub) để kiểm tra bảo mật tập trung. Mô hình Mesh/SD-WAN cho phép các chi nhánh kết nối trực tiếp nhau qua tunnel mã hóa giúp giảm độ trễ (đặc biệt cho VoIP/Video)."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [Branch A: VLAN Users/Guest] ===(IPsec)=== [HQ Firewall / Hub] ===(IPsec)=== [Branch B]\n                                                    |\n                                            [VLAN Servers / AD]",
      "label": "<strong>Hình 21.1: Kiểm soát bảo mật tập trung giữa Trụ sở chính và các Chi nhánh</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Nhất quán quy hoạch IP (ví dụ Branch 1 = 10.1.x.0/24, Branch 2 = 10.2.x.0/24) để dễ viết policy chung và tự động hóa giám sát."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Chặn VLAN Guest (10.1.50.0/24) đi sang VLAN Tài chính (10.1.20.0/24):\nCoreSW(config)# ip access-list extended GUEST-BLOCK\nCoreSW(config-ext-nacl)# deny ip 10.1.50.0 0.0.0.255 10.1.20.0 0.0.0.255\nCoreSW(config-ext-nacl)# permit ip any any\nCoreSW(config)# interface vlan 50\nCoreSW(config-if)# ip access-group GUEST-BLOCK in",
      "label": "<strong>Cô lập VLAN Guest khỏi VLAN Tài chính trên L3 Switch</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Chi nhánh mới sau khi dựng IPsec VPN không truy cập được Active Directory ở trụ sở."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra: (1) Subnet chi nhánh có bị trùng (overlapping IP) với HQ không; (2) Route và Firewall Policy hai đầu có mở port DNS/LDAP/Kerberos không."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Tách riêng các thiết bị IoT (Camera, chấm công) vào VLAN riêng không có quyền truy cập Internet trực tiếp hoặc VLAN nhân viên."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Tại sao chia VLAN thôi chưa đủ để bảo mật mạng nội bộ?",
    "a": "Vì Router/L3 Switch mặc định định tuyến tự do giữa tất cả các VLAN nếu không cấu hình ACL hoặc chuyển luồng qua Firewall."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Phân biệt Hub-and-Spoke và Full-Mesh VPN giữa các chi nhánh.",
    "a": "Hub-and-Spoke định tuyến qua trụ sở chính (dễ kiểm soát tập trung). Full-Mesh nối trực tiếp giữa các chi nhánh (giảm độ trễ cho VoIP/Video)."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Lợi ích của việc tách VLAN IoT (camera, cảm biến) riêng biệt là gì?",
    "a": "Vì thiết bị IoT thường yếu bảo mật; cô lập riêng ngăn chúng truy cập vào VLAN nhân viên hoặc Internet trực tiếp."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Hiện tượng Overlapping IP xảy ra khi nào trong kết nối nhiều chi nhánh?",
    "a": "Xảy ra khi hai chi nhánh hoặc chi nhánh với HQ sử dụng trùng dải địa chỉ Private IP."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao nên đặt tên/quy hoạch subnet theo mã chi nhánh?",
    "a": "Giúp dễ viết policy chung, dễ đọc log và thuận tiện cho tự động hóa giám sát."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một chuỗi 10 cửa hàng muốn kiểm tra toàn bộ lưu lượng Internet qua 1 NGFW tại trụ sở. Chọn mô hình nào?",
    "a": "Chọn mô hình Hub-and-Spoke VPN."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Chi nhánh 1 dùng 192.168.1.0/24 và chi nhánh 2 cũng dùng 192.168.1.0/24. Giải pháp xử lý khi nối VPN?",
    "a": "Quy hoạch đổi lại dải IP cho một bên (giải pháp lâu dài) hoặc dùng NAT tạm thời qua VPN."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Cho phép VLAN Nhân sự truy cập Server HR (TCP 443) nhưng chặn sang VLAN Kế toán.",
    "a": "Đặt ACL trên SVI VLAN Nhân sự: permit tcp tới IP Server HR eq 443; deny ip tới subnet VLAN Kế toán; permit các lưu lượng hợp lệ còn lại."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết ACL trên SVI VLAN 40 chặn truy cập vào subnet 10.10.10.0/24 nhưng vẫn cho ra Internet.",
    "a": "ip access-list extended VLAN40-FILTER<br> deny ip any 10.10.10.0 0.0.0.255<br> permit ip any any<br>interface vlan 40<br> ip access-group VLAN40-FILTER in"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Đề xuất sơ đồ đánh địa chỉ IP cho 3 chi nhánh (mỗi chi nhánh có Users, VoIP, Guest).",
    "a": "• Branch 1: Users 10.1.10.0/24 | VoIP 10.1.20.0/24 | Guest 10.1.50.0/24<br>• Branch 2: Users 10.2.10.0/24 | VoIP 10.2.20.0/24 | Guest 10.2.50.0/24<br>• Branch 3: Users 10.3.10.0/24 | VoIP 10.3.20.0/24 | Guest 10.3.50.0/24"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "VLAN Guest vẫn ping được máy in nội bộ ở VLAN Users. Kiểm tra vị trí và hướng ACL trên SVI.",
    "a": "Thường do áp nhầm hướng 'out' thay vì 'in' trên SVI VLAN Guest, hoặc ghi sai subnet/wildcard mask."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Nêu rủi ro nếu một chi nhánh bị mất điện hoặc nhiễm ransomware khi nối trực tiếp vào HQ bằng đường truyền phẳng.",
    "a": "Ransomware có thể lây lan trực tiếp qua WAN/VPN sang máy chủ trụ sở chính nếu không có phân đoạn và Firewall kiểm soát giữa chi nhánh–HQ."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 22,
  "chapter": 3,
  "docTitle": "WIRESHARK VÀ PHÂN TÍCH LƯU LƯỢNG MẠNG",
  "desc": "Kỹ thuật bắt gói tin (Packet Capture), sử dụng Display Filter và đọc luồng giao thức thực tế.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Phân biệt Capture Filter (BPF) và Display Filter trong Wireshark.",
       "Sử dụng thành thạo bộ lọc cơ bản và tính năng Follow TCP Stream."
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
      "html": "Wireshark là công cụ phân tích gói tin (Packet Analyzer) cho phép nhìn thấu từng byte dữ liệu trên dây mạng từ Layer 2 đến Layer 7. Capture Filter giảm tải dung lượng ngay lúc bắt; Display Filter chỉ lọc hiển thị sau khi đã bắt."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Các bộ lọc Wireshark thiết yếu",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Mục đích lọc</strong>",
       "<strong>Display Filter mẫu</strong>"
      ],
      "rows": [
       [
        "Lọc theo địa chỉ IP",
        "ip.addr == 192.168.10.10"
       ],
       [
        "Lọc lưu lượng DNS",
        "dns"
       ],
       [
        "Lọc gói tin TCP SYN (mở kết nối)",
        "tcp.flags.syn == 1 && tcp.flags.ack == 0"
       ],
       [
        "Lọc yêu cầu HTTP",
        "http.request"
       ],
       [
        "Lọc gói ICMP / Ping",
        "icmp"
       ]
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
      "code": "  [3 vùng giao diện Wireshark]:\n  1. Packet List Pane    (Danh sách gói: No, Time, Source, Dest, Protocol, Info)\n  2. Packet Details Pane (Phân rã theo tầng: Frame -> Ethernet -> IP -> TCP -> App)\n  3. Packet Bytes Pane   (Dữ liệu thô dạng Hex & ASCII)",
      "label": "<strong>Hình 22.1: Bố cục 3 khung phân tích chuẩn trong Wireshark</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Dùng Wireshark/tcpdump để xác minh lỗi chậm mạng (retransmission, zero window), kiểm tra dữ liệu truyền rõ (cleartext credentials) và điều tra sự cố bảo mật (PCAP forensics)."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Dùng tcpdump bắt nhanh 50 gói DNS trên Linux:\nsudo tcpdump -i eth0 -n port 53 -c 50 -w dns_capture.pcap\n# Sau đó mở file dns_capture.pcap bằng Wireshark và áp filter: dns",
      "label": "<strong>Bắt gói tin thực tế với tcpdump và phân tích bằng Wireshark</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Ứng dụng web tải rất chậm, mở Wireshark thấy rất nhiều dòng màu đen '[TCP Retransmission]' và '[TCP Dup ACK]'."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Dấu hiệu mất gói tin (packet loss) trên đường truyền hoặc thiết bị trung gian quá tải/lỗi cáp vật lý."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Luôn xin phép và tuân thủ quy định pháp lý/nội bộ trước khi bắt gói tin trong mạng doanh nghiệp vì gói tin có thể chứa dữ liệu nhạy cảm."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt Capture Filter và Display Filter trong Wireshark.",
    "a": "Capture Filter lọc ngay lúc bắt gói (giảm dung lượng file); Display Filter chỉ lọc hiển thị sau khi đã bắt xong."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Nêu 3 khung hiển thị chính của giao diện Wireshark.",
    "a": "Packet List Pane (danh sách gói), Packet Details Pane (phân rã theo tầng giao thức) và Packet Bytes Pane (dữ liệu thô Hex/ASCII)."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Tính năng 'Follow TCP Stream' dùng để làm gì?",
    "a": "Ghép lại toàn bộ nội dung hội thoại giữa client và server trong một phiên TCP để đọc dễ dàng."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Dòng '[TCP Retransmission]' trong Wireshark cảnh báo hiện tượng mạng gì?",
    "a": "Cảnh báo hiện tượng mất gói tin (packet loss) trên đường truyền hoặc thiết bị trung gian quá tải."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao nên ưu tiên bắt gói bằng tcpdump/tshark trên server không có GUI?",
    "a": "Vì nhẹ, tiết kiệm tài nguyên hệ thống và dễ xuất ra file .pcap để tải về máy phân tích bằng Wireshark."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Viết Display Filter lọc lưu lượng TLS Handshake hoặc cổng 443.",
    "a": "tcp.port == 443 hoặc tls.handshake"
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Viết Display Filter chỉ xem các gói HTTP GET từ IP 10.0.0.5.",
    "a": "ip.src == 10.0.0.5 &amp;&amp; http.request.method == \"GET\""
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Khi nghi ngờ có mật khẩu truyền rõ qua Telnet/HTTP, cần nhìn vào khung nào?",
    "a": "Nhìn vào Packet Bytes Pane (hoặc mở tính năng Follow TCP Stream)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Bắt gói ping 4 lần đến 8.8.8.8 và lọc bằng 'icmp', xác định Type của Request và Reply.",
    "a": "ICMP Echo Request có Type = 8; ICMP Echo Reply có Type = 0."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Chạy lệnh tcpdump lưu 100 gói TCP port 80 ra file .pcap.",
    "a": "sudo tcpdump -i eth0 -n tcp port 80 -c 100 -w http_capture.pcap"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Mở file PCAP thấy liên tiếp các gói SYN mà không có SYN-ACK trả về. Cho biết 2 nguyên nhân khả dĩ.",
    "a": "Cổng đích đang đóng/dịch vụ server tắt, hoặc bị Firewall chặn trên đường đi."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích vì sao việc phân tích gói tin HTTPS trên Wireshark mặc định chỉ thấy tên miền (SNI) mà không thấy đường dẫn URL.",
    "a": "Vì sau khi bắt tay TLS xong, toàn bộ payload HTTP (bao gồm đường dẫn URL và dữ liệu) đều bị mã hóa."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 23,
  "chapter": 3,
  "docTitle": "NETWORK MONITORING: SYSLOG, SNMP, NETFLOW VÀ IPFIX",
  "desc": "Xây dựng hệ thống giám sát toàn diện về sự kiện (logs), trạng thái thiết bị (metrics) và lưu lượng (flows).",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Phân biệt rõ vai trò của Syslog (Log), SNMP (Metrics/Trap) và NetFlow/IPFIX (Traffic Flow).",
       "Hiểu 8 mức độ nghiêm trọng của Syslog (Severity 0–7)."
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
       "<strong>Giao thức</strong>",
       "<strong>Port chuẩn</strong>",
       "<strong>Dữ liệu thu thập</strong>"
      ],
      "rows": [
       [
        "Syslog (RFC 5424)",
        "UDP 514 (hoặc TLS 6514)",
        "Sự kiện văn bản (đăng nhập, port up/down, ACL deny)"
       ],
       [
        "SNMPv3",
        "UDP 161 / 162 (Trap)",
        "Chỉ số sức khỏe thiết bị (CPU, RAM, băng thông cổng)"
       ],
       [
        "NetFlow / IPFIX",
        "UDP 2055 / 4739",
        "Metadata luồng (ai nói chuyện với ai, bao nhiêu byte, lúc nào)"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: 8 mức Syslog Severity",
    "blocks": [
     {
      "t": "p",
      "html": "0: Emergency | 1: Alert | 2: Critical | 3: Error | 4: Warning | 5: Notice | 6: Informational | 7: Debugging. Trong môi trường sản xuất (Production), thường cấu hình đẩy mức 0–5 hoặc 0–6 về Syslog Server để tránh quá tải."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [Router / Switch / Firewall]\n     |-- Syslog (514/6514) ---> [ SIEM / Syslog Server ]\n     |-- SNMPv3 (161/162)  ---> [ NMS (Zabbix / PRTG / LibreNMS) ]\n     |-- NetFlow (2055)    ---> [ Flow Collector ]",
      "label": "<strong>Hình 23.1: Kiến trúc thu thập 3 trụ cột giám sát mạng doanh nghiệp</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Ba nguồn dữ liệu bổ trợ cho nhau: SNMP báo 'băng thông uplink tăng 95%', NetFlow chỉ ra 'IP nào đang chiếm băng thông đó', và Syslog cho biết 'ai vừa đổi cấu hình trên Router'."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Cấu hình Syslog + NTP + Timestamp trên Cisco IOS:\nR1(config)# service timestamps log datetime msec localtime show-timezone\nR1(config)# logging host 10.0.100.50\nR1(config)# logging trap informational",
      "label": "<strong>Cấu hình gửi Syslog chuẩn hóa thời gian trên Cisco IOS</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Syslog Server nhận được log nhưng thời gian các thiết bị lệch nhau vài tiếng."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Cấu hình đồng bộ NTP ('ntp server &lt;IP&gt;') trên toàn bộ thiết bị mạng và máy chủ giám sát."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Luôn dùng SNMPv3 (authPriv) và mã hóa Syslog qua TLS (TCP 6514) khi truyền log nhạy cảm qua mạng không tin cậy."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt dữ liệu mà Syslog, SNMP và NetFlow thu thập.",
    "a": "Syslog: sự kiện văn bản (đăng nhập, port up/down). SNMP: chỉ số sức khỏe thiết bị (CPU, RAM, băng thông). NetFlow: metadata luồng (ai nói chuyện với ai, bao nhiêu byte, lúc nào)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Kể tên 8 mức độ nghiêm trọng (Severity) của Syslog từ 0 đến 7.",
    "a": "0: Emergency, 1: Alert, 2: Critical, 3: Error, 4: Warning, 5: Notice, 6: Informational, 7: Debugging."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Tại sao NetFlow/IPFIX chỉ lưu metadata mà không lưu toàn bộ payload như PCAP?",
    "a": "Để gọn nhẹ, giảm dung lượng lưu trữ và có thể lưu lịch sử lâu dài cho mạng lưu lượng lớn."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Điểm khác nhau giữa SNMP Polling (UDP 161) và SNMP Trap (UDP 162)?",
    "a": "Polling là NMS chủ động hỏi thiết bị; Trap là thiết bị chủ động gửi cảnh báo ngay khi có sự cố."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao nên đồng bộ NTP trước khi triển khai Syslog tập trung?",
    "a": "Để dấu thời gian (timestamp) giữa các thiết bị khớp nhau khi tương quan điều tra sự cố."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Đường Internet công ty đột ngột nghẽn 100% băng thông. Công cụ nào giúp tìm nhanh IP đang tải nặng nhất?",
    "a": "Dùng NetFlow / IPFIX."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Muốn nhận cảnh báo ngay lập tức khi nguồn dự phòng (PSU) trên Core Switch bị hỏng, dùng cơ chế SNMP nào?",
    "a": "Dùng SNMP Trap (UDP 162)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Mức độ 'logging trap debugging' (7) trên Production gây rủi ro gì?",
    "a": "Gây tràn dung lượng lưu trữ log và tăng tải CPU không cần thiết trên thiết bị mạng."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết lệnh đẩy Syslog về IP 192.168.100.10 với mức informational trên Cisco IOS.",
    "a": "logging host 192.168.100.10<br>logging trap informational"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Viết lệnh bật timestamp chính xác tới mili-giây cho log trên Cisco IOS.",
    "a": "service timestamps log datetime msec localtime show-timezone"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Không nhận được log nào tại Syslog Server dù Router đã gõ 'logging host'. Nêu 2 kiểm tra đầu tiên.",
    "a": "Kiểm tra kết nối mạng/ACL có chặn UDP 514 không, và kiểm tra dịch vụ syslog listener trên server đã chạy đúng cổng chưa."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích vì sao kết hợp Syslog + NetFlow giúp phát hiện sớm hành vi rò rỉ dữ liệu (Data Exfiltration).",
    "a": "NetFlow phát hiện đột biến dung lượng gửi ra IP lạ (nhất là ngoài giờ), kết hợp Syslog xác minh tài khoản/quyền và phiên thao tác tương ứng."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 24,
  "chapter": 3,
  "docTitle": "PHÂN TÍCH FIREWALL LOGS, IDS/IPS ALERTS VÀ PHÁT HIỆN BẤT THƯỜNG",
  "desc": "Chuyển đổi log thô thành thông tin tình báo (actionable insight) phục vụ giám sát SOC.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Đọc hiểu các trường cốt lõi trong Firewall log và IDS/IPS alert.",
       "Áp dụng quy trình sàng lọc cảnh báo và phát hiện dấu hiệu bất thường."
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
      "html": "Log và Alert là bằng chứng hoạt động của mạng. Một bản ghi Firewall điển hình gồm: Timestamp, Action (Allow/Deny), Source IP/Port, Destination IP/Port, Protocol, Interface/Zone và Rule ID."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Quy trình phân tích cảnh báo",
    "blocks": [
     {
      "t": "p",
      "html": "Khi nhận một cảnh báo bất thường, chuyên viên SOC đánh giá theo 3 bước: (1) Xác thực (True Positive vs False Positive); (2) Tương quan (Correlation với các log khác như AD, Endpoint/EDR, DNS); (3) Xác định mức độ ưu tiên (Triage) và hành động (Chặn/Cô lập hoặc Bỏ qua/Tuning)."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [Firewall Log] --+\n  [IDS Alert]    --+--> [ SIEM / Correlation ] ---> [SOC Analyst Triage] ---> [Response]\n  [DNS / AD Log] --+",
      "label": "<strong>Hình 24.1: Tương quan đa nguồn log để giảm báo động giả</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Tập trung theo dõi các dấu hiệu chính: lượng lớn gói Deny từ 1 IP (dò quét), kết nối ra IP độc hại đã biết, hoặc lưu lượng tải lên (outbound) bất thường vào ban đêm."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Ví dụ lọc nhanh log Firewall dạng text trên Linux để tìm Top Source IP bị DENY:\ngrep \"DENY\" firewall.log | awk '{print $4}' | sort | uniq -c | sort -nr | head -n 10",
      "label": "<strong>Thống kê nhanh các IP bị chặn nhiều nhất bằng dòng lệnh Linux</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>SIEM phát cảnh báo dồn dập (Alert Fatigue) từ một máy quét lỗ hổng nội bộ đã được cấp phép."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Tạo ngoại lệ có kiểm soát (tuning/suppression rule) cho đúng IP máy quét trong khung giờ quét định kỳ thay vì tắt toàn bộ chữ ký cảnh báo."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Lưu trữ log bất biến (read-only/off-host) tối thiểu theo yêu cầu tuân thủ (ví dụ 6–12 tháng) để phục vụ điều tra."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Kể tên 5 trường thông tin quan trọng nhất trong một Firewall Log.",
    "a": "Timestamp, Source IP/Port, Destination IP/Port, Protocol và Action (Allow/Deny)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Alert Fatigue (mệt mỏi cảnh báo) là gì và gây hậu quả gì cho SOC?",
    "a": "Là tình trạng có quá nhiều cảnh báo (đặc biệt là báo giả) khiến chuyên viên SOC quá tải và dễ bỏ sót các cuộc tấn công thật."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Tại sao cần tương quan (correlate) Firewall log với DNS/Endpoint log?",
    "a": "Để xác nhận đúng bối cảnh hoạt động và phân biệt chính xác giữa cảnh báo thật (True Positive) với báo giả (False Positive)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Phân biệt Baseline hành vi bình thường và Anomaly (bất thường).",
    "a": "Baseline là mức/mẫu hoạt động bình thường hằng ngày của hệ thống; Anomaly là sự lệch khỏi mức nền đó."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao không nên xóa log ngay sau khi đóng một cảnh báo?",
    "a": "Cần lưu giữ log để phục vụ kiểm toán, tuân thủ pháp lý và điều tra ngược khi phát hiện tấn công kéo dài."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một máy trạm nhân viên gửi yêu cầu kết nối liên tục mỗi 60 giây ra cùng 1 IP lạ nước ngoài lúc 2 giờ sáng. Dấu hiệu này gợi ý điều gì?",
    "a": "Gợi ý dấu hiệu Beaconing (máy có thể đã nhiễm mã độc liên lạc định kỳ về máy chủ C2)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Trong log thấy 1 IP quét tuần tự qua 1000 port khác nhau của Web Server trong 5 giây. Đây là hành vi gì?",
    "a": "Hành vi quét cổng (Port Scan)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Khi tuning một rule gây báo giả (False Positive), nguyên tắc an toàn là gì?",
    "a": "Tạo ngoại lệ (suppression/tuning) thật hẹp theo đúng IP, khung giờ hoặc ngữ cảnh hợp lệ thay vì tắt toàn bộ chữ ký cảnh báo."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết chuỗi lệnh Linux (grep/awk/sort/uniq) đếm số dòng chứa từ khóa 'DENY' trong file log.",
    "a": "grep \"DENY\" firewall.log | awk '{print $4}' | sort | uniq -c | sort -nr | head -n 10"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Phân tích ngắn gọn ý nghĩa của một dòng log chứa 'ALLOW TCP 10.1.1.15:52010 -&gt; 198.51.100.8:443'.",
    "a": "Firewall đã CHO PHÉP kết nối TCP từ IP nội bộ 10.1.1.15 (cổng nguồn tạm 52010) tới IP bên ngoài 198.51.100.8 qua cổng 443 (HTTPS)."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "SIEM ngừng nhận cảnh báo từ Firewall sau một đợt nâng cấp. Nêu 2 kiểm tra nhanh nhất.",
    "a": "Kiểm tra định dạng log/parser sau nâng cấp có còn tương thích với SIEM không, và kiểm tra kết nối mạng/ACL từ Firewall tới SIEM."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Tại sao các nhóm tấn công thường cố gắng xóa hoặc tắt ghi log ngay sau khi chiếm quyền hệ thống?",
    "a": "Để che giấu dấu vết xâm nhập, kéo dài thời gian ẩn náu và gây khó khăn cho công tác phát hiện/điều tra."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 25,
  "chapter": 3,
  "docTitle": "NETWORK TROUBLESHOOTING VÀ XỬ LÝ SỰ CỐ BẢO MẬT",
  "desc": "Phương pháp luận cô lập lỗi có hệ thống (OSI Bottom-Up / Divide-and-Conquer) và xử lý sự cố mạng.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Áp dụng đúng các phương pháp Troubleshooting chuẩn (Bottom-Up, Top-Down, Divide-and-Conquer).",
       "Sử dụng thành thạo bộ công cụ CLI chuẩn để cô lập nguyên nhân gốc (Root Cause)."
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
      "html": "Troubleshooting không phải là đoán mò. Quy trình chuẩn gồm: (1) Thu thập thông tin &amp; phạm vi ảnh hưởng; (2) Đưa ra giả thuyết; (3) Kiểm chứng từng giả thuyết; (4) Khắc phục &amp; xác minh lại toàn bộ; (5) Ghi chép lại (Post-mortem)."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Lựa chọn phương pháp theo tình huống",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Bottom-Up (Layer 1 -&gt; 7): Tốt khi nghi ngờ lỗi vật lý/cắm dây hoặc cổng tắt.",
       "Top-Down (Layer 7 -&gt; 1): Tốt khi lỗi chỉ xảy ra trên 1 ứng dụng web cụ thể.",
       "Divide-and-Conquer (Bắt đầu từ Layer 3 bằng Ping): Nhanh nhất cho hầu hết sự cố kết nối chung."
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
      "code": "  [Bắt đầu: Ping Gateway?]\n      |-- Fail --> Kiểm tra L1/L2 (Cáp, VLAN, Port, IP/Mask, ARP)\n      |-- OK   --> [Ping Server IP?]\n                     |-- Fail --> Kiểm tra L3 (Routing, Firewall, ACL)\n                     |-- OK   --> [Test Port TCP/UDP?] -> Kiểm tra L4/L7 (Service, DNS, TLS)",
      "label": "<strong>Hình 25.1: Cây quyết định Troubleshooting theo mô hình Divide-and-Conquer</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Trong sự cố bảo mật đang diễn ra (máy nhiễm mã độc), ưu tiên cô lập mạng (Quarantine VLAN / Shutdown port) thay vì tắt nguồn đột ngột để giữ bằng chứng trên RAM."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Chuỗi lệnh kiểm tra nhanh 4 tầng trên Windows PowerShell:\nipconfig /all                                      # L2/L3 (IP, GW, DNS)\nTest-Connection -ComputerName 8.8.8.8 -Count 4     # L3 (ICMP)\nResolve-DnsName example.com                        # L7 (DNS)\nTest-NetConnection -ComputerName example.com -Port 443  # L4 (TCP 443)",
      "label": "<strong>Kiểm tra nhanh từ Layer 2 đến Layer 7 trên Windows PowerShell</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Chỉ duy nhất 1 phòng ban mất Internet sau khi kỹ sư cập nhật ACL trên Core Switch."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Áp dụng 'Follow the Recent Change' — rollback/xem lại thay đổi ACL gần nhất vừa áp dụng cho VLAN của phòng đó."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Khi sửa lỗi khẩn cấp, tuyệt đối tránh thói quen mở tạm 'permit any any' trên Firewall rồi quên đóng lại."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt 3 phương pháp Bottom-Up, Top-Down và Divide-and-Conquer.",
    "a": "Bottom-Up kiểm tra từ L1 → L7 (lỗi vật lý/dây). Top-Down kiểm tra từ L7 → L1 (lỗi 1 ứng dụng cụ thể). Divide-and-Conquer bắt đầu từ L3 (nhanh nhất cho lỗi kết nối chung)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Tại sao bước đầu tiên của Troubleshooting luôn là khoanh vùng phạm vi ảnh hưởng?",
    "a": "Để biết lỗi xảy ra ở 1 máy, 1 VLAN hay toàn mạng, từ đó loại trừ nhanh giả thuyết sai và tiết kiệm thời gian xử lý."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Khi nghi ngờ 1 máy nhiễm mã độc, tại sao nên cô lập mạng thay vì rút điện ngay?",
    "a": "Để tránh mất các bằng chứng quan trọng đang nằm trên bộ nhớ RAM (kết nối mạng, tiến trình đang chạy)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Lệnh nào trên Windows PowerShell kiểm tra được cả kết nối TCP port cụ thể (thay cho telnet)?",
    "a": "Test-NetConnection -ComputerName &lt;IP/Domain&gt; -Port &lt;Port&gt;"
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Mục đích của tài liệu Post-mortem sau khi xử lý sự cố lớn là gì?",
    "a": "Ghi nhận nguyên nhân gốc, diễn biến xử lý và rút kinh nghiệm để ngăn ngừa sự cố tương tự lặp lại."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Cả công ty mất truy cập vào 1 website duy nhất nhưng các web khác bình thường. Nên dùng phương pháp nào?",
    "a": "Dùng phương pháp Top-Down (kiểm tra DNS, ứng dụng/TLS, đích riêng của website đó)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Nếu máy tính ping được 8.8.8.8 nhưng không mở được tên miền, bạn kiểm tra dịch vụ nào đầu tiên?",
    "a": "Kiểm tra dịch vụ phân giải tên miền DNS."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Khi thay đổi Firewall rule để test lỗi, cần tuân thủ quy tắc an toàn nào?",
    "a": "Luôn ghi log/backup cấu hình trước khi sửa và tuyệt đối không để rule 'permit any any' tồn tại sau khi test xong."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Thực hiện chuỗi 4 lệnh kiểm tra L2–L7 trên máy tính cá nhân và ghi lại kết quả.",
    "a": "ipconfig /all<br>Test-Connection -ComputerName 8.8.8.8 -Count 4<br>Resolve-DnsName example.com<br>Test-NetConnection -ComputerName example.com -Port 443"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Dùng lệnh traceroute/tracert tới 8.8.8.8 để xác định chặng đầu tiên (Default Gateway).",
    "a": "Trên Windows chạy: tracert 8.8.8.8 (Linux: traceroute 8.8.8.8); địa chỉ IP ở hop số 1 chính là Default Gateway."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Một VLAN đột nhiên không nhận được IP sau khi thay Switch Access mới. Nêu 3 điểm kiểm tra nhanh.",
    "a": "Kiểm tra: (1) Cổng Trunk và danh sách allowed VLAN; (2) Cấu hình ip helper-address (nếu DHCP khác subnet); (3) Cổng uplink đã đặt DHCP Snooping trust chưa."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Đề xuất quy trình kiểm soát thay đổi (Change Management) tối thiểu để giảm sự cố do cấu hình nhầm.",
    "a": "Gồm 5 bước: backup cấu hình, kiểm thử trước (lab/staging), peer review, thực hiện trong khung giờ bảo trì và có kế hoạch rollback."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 26,
  "chapter": 3,
  "docTitle": "NETWORK INCIDENT RESPONSE VÀ NETWORK FORENSICS",
  "desc": "Quy trình ứng cứu sự cố mạng theo chuẩn NIST SP 800-61 và nguyên tắc bảo toàn bằng chứng số.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu 6 giai đoạn ứng cứu sự cố (PICERL) của NIST/SANS.",
       "Nắm vững nguyên tắc bảo toàn bằng chứng mạng (Chain of Custody &amp; Hashing)."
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
      "html": "Incident Response (IR) là quy trình có cấu trúc nhằm phát hiện, kiềm chế, xử lý và phục hồi sau một sự cố an ninh mạng với thiệt hại nhỏ nhất. Network Forensics là việc thu thập và phân tích lưu lượng/log mạng để tái dựng diễn biến sự cố."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Chu trình PICERL",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Giai đoạn</strong>",
       "<strong>Mục tiêu chính</strong>",
       "<strong>Hành động tiêu biểu</strong>"
      ],
      "rows": [
       [
        "1. Preparation",
        "Chuẩn bị sẵn sàng trước sự cố",
        "Xây playbook, công cụ, backup, danh bạ liên hệ"
       ],
       [
        "2. Identification",
        "Phát hiện & xác nhận sự cố",
        "Phân tích cảnh báo SIEM, xác định phạm vi"
       ],
       [
        "3. Containment",
        "Ngăn sự cố lan rộng",
        "Cô lập VLAN, chặn IP/domain, vô hiệu hóa tài khoản"
       ],
       [
        "4. Eradication",
        "Loại bỏ nguyên nhân gốc",
        "Xóa mã độc, vá lỗ hổng, đổi thông tin xác thực"
       ],
       [
        "5. Recovery",
        "Khôi phục hệ thống an toàn",
        "Restore từ backup sạch, giám sát chặt sau khôi phục"
       ],
       [
        "6. Lessons Learned",
        "Rút kinh nghiệm cải tiến",
        "Họp tổng kết, cập nhật rule và quy trình"
       ]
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
      "code": "  [Prep] -> [Identify] -> [Contain] -> [Eradicate] -> [Recover] -> [Lessons Learned]",
      "label": "<strong>Hình 26.1: Vòng đời ứng cứu sự cố mạng PICERL</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Mọi tệp bằng chứng (PCAP, file log) thu thập được phải lập ngay mã băm (SHA-256) và ghi sổ bàn giao (Chain of Custody) để đảm bảo tính toàn vẹn pháp lý."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Bảo toàn tệp PCAP bằng mã băm SHA-256 ngay khi thu thập:\nsha256sum incident_20261218.pcap > incident_20261218.pcap.sha256\n# Kiểm chứng lại tính toàn vẹn trước khi phân tích:\nsha256sum -c incident_20261218.pcap.sha256",
      "label": "<strong>Tạo và xác minh mã băm bảo toàn bằng chứng PCAP</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Hệ thống đã khôi phục từ backup sau sự cố nhưng chỉ 2 ngày sau lại bị xâm nhập lại."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Bỏ sót bước Eradication (chưa vá lỗ hổng ban đầu hoặc chưa đổi mật khẩu bị lộ trước khi đưa hệ thống online trở lại)."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Chuẩn bị sẵn các playbook riêng cho từng kịch bản phổ biến (ransomware, DDoS, lộ tài khoản) để giảm thời gian phản ứng (MTTR)."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Kể tên đúng thứ tự 6 giai đoạn của quy trình PICERL.",
    "a": "1. Preparation → 2. Identification → 3. Containment → 4. Eradication → 5. Recovery → 6. Lessons Learned."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Chain of Custody (Chuỗi bảo quản bằng chứng) là gì?",
    "a": "Là sổ/quy trình ghi lại ai đã thu thập, lưu giữ, bàn giao và truy cập bằng chứng số theo từng mốc thời gian."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Tại sao phải tính mã băm SHA-256 ngay khi thu thập tệp PCAP/log?",
    "a": "Để chứng minh và kiểm chứng tính toàn vẹn của bằng chứng (không bị chỉnh sửa sau khi thu thập)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Phân biệt Containment ngắn hạn và dài hạn.",
    "a": "Containment ngắn hạn là cô lập tức thời để chặn thiệt hại ngay (ngắt mạng/khóa tài khoản); dài hạn là áp dụng biện pháp tạm ổn định cho đến khi làm sạch hoàn toàn."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Order of Volatility (thứ tự biến động của dữ liệu) nhắc nhở điều gì khi thu thập bằng chứng?",
    "a": "Phải thu thập các dữ liệu dễ mất trước (như RAM, bảng kết nối mạng) trước khi thu thập dữ liệu lưu trên ổ cứng."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một máy chủ nội bộ đang mã hóa tệp tin trái phép. Bước Containment đầu tiên là gì?",
    "a": "Cô lập mạng máy chủ đó ngay lập tức (chuyển vào Quarantine VLAN hoặc shutdown cổng Switch)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Tại sao không nên phân tích trực tiếp trên tệp PCAP gốc?",
    "a": "Luôn phân tích trên bản sao (working copy) để giữ nguyên tệp gốc không bị thay đổi mã băm."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Cuộc họp Lessons Learned nên tập trung vào yếu tố nào?",
    "a": "Tập trung vào cải tiến quy trình, công cụ và khả năng phát hiện — không đổ lỗi cá nhân."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Chạy lệnh tạo và kiểm tra checksum SHA-256 cho một tệp log giả lập.",
    "a": "sha256sum app.log &gt; app.log.sha256<br>sha256sum -c app.log.sha256"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Soạn 3 dòng checklist tối thiểu cho giai đoạn Preparation.",
    "a": "1. Xây dựng sẵn playbook ứng cứu sự cố và danh bạ liên hệ.<br>2. Chuẩn bị công cụ thu thập/phân tích log &amp; PCAP.<br>3. Duy trì bản sao lưu sạch và cấu hình đồng bộ NTP."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "File bằng chứng đưa ra đối chiếu bị sai khác mã SHA-256 so với lúc thu thập. Điều này ảnh hưởng gì?",
    "a": "File đã bị thay đổi hoặc hỏng, làm mất độ tin cậy về mặt kỹ thuật và giá trị pháp lý của bằng chứng."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Nêu lý do nên giữ bản sao lưu offline/immutable để đối phó hiệu quả với ransomware.",
    "a": "Backup offline/immutable không thể bị kẻ tấn công xóa hay mã hóa ngay cả khi chúng chiếm quyền quản trị hệ thống, đảm bảo khả năng khôi phục sạch."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 27,
  "chapter": 3,
  "docTitle": "HIGH AVAILABILITY, BACKUP, DISASTER RECOVERY VÀ QUẢN LÝ CẤU HÌNH",
  "desc": "Đảm bảo tính sẵn sàng liên tục bằng FHRP (HSRP/VRRP), sao lưu cấu hình và quy tắc backup 3-2-1.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu nguyên lý dự phòng Default Gateway bằng FHRP (HSRP / VRRP).",
       "Phân biệt rõ RTO và RPO cùng quy tắc sao lưu 3-2-1."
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
      "html": "High Availability (HA) loại bỏ các điểm lỗi đơn (Single Point of Failure). Các giao thức FHRP (First Hop Redundancy Protocol) như HSRP (Cisco) và VRRP (chuẩn mở RFC 5798) nhóm 2 Router/L3 Switch chia sẻ chung 1 địa chỉ Virtual IP (VIP) làm Default Gateway cho máy trạm."
     },
     {
      "t": "p",
      "html": "Trong Disaster Recovery (DR): RTO (Recovery Time Objective) là thời gian ngừng hoạt động tối đa chấp nhận được; RPO (Recovery Point Objective) là lượng dữ liệu tối đa chấp nhận mất (tính theo thời gian)."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Quy tắc sao lưu 3-2-1",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "3 bản sao dữ liệu (1 bản chính + 2 bản sao lưu).",
       "2 loại phương tiện/lưu trữ khác nhau.",
       "1 bản đặt ở vị trí địa lý tách biệt (off-site / cloud / offline)."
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
      "code": "                    [ PCs (Default GW: VIP 192.168.10.254) ]\n                          /                       \\\n         [R1: Active (Pri 110)]             [R2: Standby (Pri 100)]\n         (Gi0/0: 192.168.10.1)              (Gi0/0: 192.168.10.2)",
      "label": "<strong>Hình 27.1: Dự phòng Default Gateway với HSRP/VRRP</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Kết hợp công cụ quản lý cấu hình tập trung (Git/Oxidized/RANCID) để tự động backup cấu hình Router/Switch/Firewall hàng ngày và dễ dàng so sánh (diff) khi có sự cố."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Trên R1 (Active):\nR1(config-if)# ip address 192.168.10.1 255.255.255.0\nR1(config-if)# standby 10 ip 192.168.10.254\nR1(config-if)# standby 10 priority 110\nR1(config-if)# standby 10 preempt\n\n# Kiểm tra trên R1:\nR1# show standby brief",
      "label": "<strong>Cấu hình HSRP dự phòng Gateway trên Cisco IOS</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Cả R1 và R2 cùng hiển thị trạng thái Active trong HSRP ('split-brain')."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kết nối Layer 2 giữa R1 và R2 bị đứt hoặc ACL chặn gói multicast Hello HSRP (UDP 1985)."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Mã hóa tệp sao lưu cấu hình và lưu trữ an toàn vì trong running-config có thể chứa thông tin nhạy cảm (community string, secret hash, IP nội bộ)."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt HSRP và VRRP.",
    "a": "HSRP là giao thức dự phòng Gateway độc quyền của Cisco; VRRP là chuẩn mở (RFC 5798) chạy được đa hãng."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Định nghĩa ngắn gọn RTO và RPO.",
    "a": "RTO (Recovery Time Objective): thời gian ngừng hoạt động tối đa chấp nhận được. RPO (Recovery Point Objective): lượng dữ liệu mất tối đa chấp nhận được (tính theo thời gian)."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Trình bày quy tắc sao lưu dữ liệu 3-2-1.",
    "a": "3 bản sao dữ liệu, lưu trên 2 loại phương tiện khác nhau, và 1 bản đặt ở vị trí địa lý tách biệt (off-site / cloud / offline)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Lệnh 'standby 10 preempt' trong HSRP có tác dụng gì?",
    "a": "Cho phép Router có Priority cao hơn tự động giành lại vai trò Active khi hoạt động trở lại."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao cần kiểm thử khôi phục (restore test) bản sao lưu định kỳ?",
    "a": "Để chắc chắn bản sao lưu không bị lỗi/hỏng và quy trình khôi phục thực sự đáp ứng được RTO/RPO khi xảy ra sự cố."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Hệ thống thanh toán yêu cầu RPO = 15 phút. Tần suất sao lưu tối thiểu phải là bao lâu?",
    "a": "Tối thiểu phải sao lưu mỗi 15 phút một lần."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Nếu R1 có Priority 120 và R2 có Priority 100 (mặc định), Router nào là Active?",
    "a": "R1 sẽ giữ vai trò Active (vì 120 &gt; 100)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Công ty sao lưu toàn bộ dữ liệu lên 1 ổ NAS đặt cùng phòng server. Điều này vi phạm quy tắc 3-2-1 ở điểm nào?",
    "a": "Vi phạm cả yếu tố 2 loại phương tiện khác nhau lẫn không có bản lưu tách biệt địa lý (off-site)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết lệnh kiểm tra trạng thái HSRP ngắn gọn trên Cisco IOS.",
    "a": "show standby brief"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Viết lệnh sao lưu cấu hình đang chạy vào bộ nhớ khởi động NVRAM.",
    "a": "copy running-config startup-config"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Sau khi R1 khởi động lại xong, traffic vẫn nằm ở R2 thay vì chuyển về R1 mạnh hơn. Kiểm tra thiếu lệnh gì?",
    "a": "Thiếu lệnh 'standby &lt;group&gt; preempt' trên R1."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích lợi ích của việc đưa cấu hình thiết bị mạng vào hệ thống quản lý phiên bản (Git).",
    "a": "Git giúp theo dõi lịch sử thay đổi (audit trail), dễ so sánh khác biệt (diff) giữa các phiên bản và rollback nhanh khi có lỗi."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 28,
  "chapter": 3,
  "docTitle": "CLOUD NETWORKING, AWS VPC, AZURE VNET VÀ HYBRID CLOUD",
  "desc": "Nền tảng mạng đám mây với VPC/VNet, Public/Private Subnet, Security Group và kết nối Hybrid.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu cấu trúc mạng ảo AWS VPC và Azure VNet (CIDR, Subnet, Route Table, Gateway).",
       "Phân biệt Security Group (Stateful) và Network ACL (Stateless) trên Cloud.",
       "Hiểu các mô hình kết nối Hybrid Cloud (Site-to-Site VPN và Direct Connect/ExpressRoute)."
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
      "html": "AWS VPC (Virtual Private Cloud) và Azure VNet là mạng riêng ảo logic của doanh nghiệp trên hạ tầng Cloud công cộng. Các nguyên lý subnetting, routing, NAT và firewall từ mạng truyền thống đều được áp dụng nguyên vẹn dưới dạng định nghĩa bằng phần mềm (SDN)."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Security Group vs NACL (AWS)",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Tiêu chí</strong>",
       "<strong>Security Group (SG)</strong>",
       "<strong>Network ACL (NACL)</strong>"
      ],
      "rows": [
       [
        "Phạm vi áp dụng",
        "Cấp độ giao diện / máy ảo (ENI / EC2)",
        "Cấp độ toàn bộ Subnet"
       ],
       [
        "Trạng thái",
        "Stateful (tự cho phép gói trả về)",
        "Stateless (phải mở cả 2 chiều in/out)"
       ],
       [
        "Quy tắc",
        "Chỉ có rule Allow (Deny mặc định)",
        "Có cả Allow và Deny (xét theo số thứ tự)"
       ]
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
      "code": "  [On-Premises HQ] ===(Site-to-Site VPN / Direct Connect)===> [ AWS VPC: 10.20.0.0/16 ]\n                                                                |-- Public Subnet (ALB / NAT GW)\n                                                                |-- Private Subnet (App / DB)",
      "label": "<strong>Hình 28.1: Mô hình Hybrid Cloud kết nối On-Premises vào AWS VPC</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Đặt Load Balancer và NAT Gateway ở Public Subnet; đặt toàn bộ Application Server và Database ở Private Subnet (không gán Public IP) để giảm tối đa bề mặt tấn công."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Bước 1: Tạo VPC 10.20.0.0/16 trên AWS (hoặc VNet tương đương trên Azure).",
       "Bước 2: Tạo 1 Public Subnet (10.20.1.0/24) gắn Route Table có tuyến 0.0.0.0/0 -&gt; Internet Gateway (IGW).",
       "Bước 3: Tạo 1 Private Subnet (10.20.2.0/24) không có tuyến ra IGW trực tiếp (dùng NAT Gateway nếu cần ra Internet cập nhật gói)."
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
      "html": "<strong>Hiện tượng: </strong>Máy ảo ở Private Subnet không tải được bản vá phần mềm từ Internet."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra: (1) Đã tạo NAT Gateway đặt trong Public Subnet chưa; (2) Route Table của Private Subnet đã có tuyến 0.0.0.0/0 trỏ tới NAT Gateway chưa."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Tuyệt đối tránh mở cổng quản trị SSH (TCP 22) hoặc RDP (TCP 3389) ra 0.0.0.0/0 trên Security Group. Ưu tiên dùng VPN/Bastion hoặc AWS Systems Manager Session Manager."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt Public Subnet và Private Subnet trong AWS VPC.",
    "a": "Public Subnet có tuyến (route) đi thẳng ra Internet Gateway (IGW); Private Subnet không có tuyến trực tiếp ra IGW."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Nêu 3 điểm khác biệt chính giữa Security Group và Network ACL.",
    "a": "1. Phạm vi: SG gắn ở ENI/EC2, NACL gắn ở Subnet.<br>2. Trạng thái: SG là Stateful, NACL là Stateless.<br>3. Rule: SG chỉ có Allow, NACL có cả Allow và Deny."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Vai trò của Internet Gateway (IGW) và NAT Gateway là gì?",
    "a": "IGW cho phép giao tiếp hai chiều với Internet cho Public Subnet; NAT Gateway cho phép Private Subnet đi ra Internet một chiều (ví dụ tải bản vá) mà không lộ IP Private."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "So sánh Site-to-Site VPN và Direct Connect/ExpressRoute khi nối Hybrid Cloud.",
    "a": "Site-to-Site VPN chạy mã hóa qua Internet (triển khai nhanh, chi phí thấp). Direct Connect/ExpressRoute là đường truyền riêng có băng thông và độ trễ ổn định hơn."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao không nên gán Public IP trực tiếp cho Database trên Cloud?",
    "a": "Để giảm bề mặt tấn công; Database phải đặt trong Private Subnet và chỉ cho phép tầng ứng dụng truy cập nội bộ."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Bạn tạo 1 EC2 Web Server và chỉ mở inbound TCP 443 trên Security Group. Có cần mở thêm outbound ephemeral port không?",
    "a": "Không cần, vì Security Group là Stateful nên tự động cho phép lưu lượng trả về."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Trong Azure/AWS, cần tuân thủ nguyên tắc gì về dải CIDR khi nối On-Premises (10.1.0.0/16) với Cloud?",
    "a": "Dải CIDR trên Cloud không được trùng (overlap) với dải mạng On-Premises."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Muốn chặn một IP tấn công cụ thể ở biên toàn bộ Subnet, dùng SG hay NACL?",
    "a": "Dùng NACL (vì Security Group không hỗ trợ rule Explicit Deny)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Phác thảo bảng phân chia 2 Public Subnet và 2 Private Subnet từ VPC 10.50.0.0/16.",
    "a": "• Public Subnet 1: 10.50.1.0/24<br>• Public Subnet 2: 10.50.2.0/24<br>• Private Subnet 1: 10.50.10.0/24<br>• Private Subnet 2: 10.50.20.0/24"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Xác định tuyến cần thêm trong Route Table của Private Subnet để ra Internet một chiều.",
    "a": "Destination: 0.0.0.0/0 → Target: NAT Gateway."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Mở Security Group cổng 443 nhưng không truy cập được vào ứng dụng ở Public Subnet. Nêu 2 kiểm tra nhanh.",
    "a": "Kiểm tra Route Table của Public Subnet đã trỏ 0.0.0.0/0 về IGW chưa, và kiểm tra NACL/dịch vụ web trên máy ảo có đang chạy đúng cổng 443 không."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích mô hình trách nhiệm chia sẻ (Shared Responsibility Model) trong bảo mật mạng Cloud.",
    "a": "Cloud provider chịu trách nhiệm bảo mật hạ tầng vật lý, mạng lõi và ảo hóa; khách hàng chịu trách nhiệm cấu hình VPC, Security Group, NACL, hệ điều hành, dữ liệu và IAM."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 29,
  "chapter": 3,
  "docTitle": "PYTHON, ANSIBLE VÀ NETWORK AUTOMATION",
  "desc": "Tự động hóa vận hành, sao lưu và kiểm tra tuân thủ cấu hình mạng hàng loạt bằng code.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu lợi ích của Network Automation (giảm lỗi con người, tăng tốc độ, đồng bộ cấu hình).",
       "Phân biệt cách tiếp cận của Python (imperative/lập trình) và Ansible (declarative/agentless)."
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
      "html": "Quản trị hàng trăm thiết bị bằng tay qua CLI rất chậm và dễ sai sót. Network Automation biến tác vụ vận hành thành mã nguồn có thể lặp lại và kiểm soát phiên bản (Infrastructure as Code). Python mạnh về xử lý dữ liệu/API (Netmiko, NAPALM, Requests); Ansible chạy không cần cài agent (agentless qua SSH), dùng định dạng YAML dễ đọc và có tính Idempotent (chạy nhiều lần cùng 1 playbook chỉ thay đổi khi khác trạng thái mong muốn)."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Kiến trúc cơ bản của Ansible",
    "blocks": [
     {
      "t": "p",
      "html": "Gồm 3 thành phần: Control Node (máy chạy Ansible), Inventory file (danh sách IP/nhóm thiết bị) và Playbook (file YAML mô tả tác vụ cần thực thi)."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [Control Node: Ansible / Python]\n           |  (SSH / RESTCONF / NETCONF)\n     +-----+-----+-----+\n     |     |     |     |\n   [R1]  [R2]  [SW1] [SW2]",
      "label": "<strong>Hình 29.1: Mô hình tự động hóa Agentless từ Control Node xuống thiết bị mạng</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Ứng dụng phổ biến: tự động backup running-config hàng đêm, kiểm tra compliance (thiết bị nào đang bật Telnet/SNMPv2c) và cập nhật NTP/Syslog/ACL đồng bộ trên toàn bộ chi nhánh."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Ví dụ Python (Netmiko) kiểm tra trạng thái cổng trên Switch/Router (chỉ minh họa):\nfrom netmiko import ConnectHandler\n\ndevice = {\n    \"device_type\": \"cisco_ios\",\n    \"host\": \"192.168.10.1\",\n    \"username\": \"admin\",\n    \"password\": \"<env_password>\",\n}\nwith ConnectHandler(**device) as conn:\n    output = conn.send_command(\"show ip interface brief\")\n    print(output)",
      "label": "<strong>Script Python cơ bản dùng thư viện Netmiko</strong>"
     },
     {
      "t": "code",
      "code": "# Ví dụ Ansible Playbook (backup_ios.yml):\n- name: Backup Cisco IOS running-config\n  hosts: routers\n  gather_facts: false\n  tasks:\n    - name: Save running config\n      cisco.ios.ios_config:\n        backup: true",
      "label": "<strong>Ansible Playbook sao lưu cấu hình tự động</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Script Python/Ansible báo lỗi 'Authentication failed' hoặc 'Connection timed out' tới một số Router."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra: (1) Thiết bị đã bật SSHv2 chưa; (2) Control Node có nằm trong ACL quản trị (VTY access-class) của thiết bị không; (3) Biến thông tin xác thực/khóa SSH có chính xác không."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Tuyệt đối KHÔNG lưu cứng mật khẩu (hardcoded password/API key) trong mã nguồn Python hoặc Git repository. Luôn sử dụng biến môi trường (environment variables), Ansible Vault hoặc Secrets Manager."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Nêu 3 lợi ích chính của Network Automation so với cấu hình thủ công CLI.",
    "a": "Giảm lỗi do con người, tăng tốc độ triển khai hàng loạt và đảm bảo tính nhất quán cấu hình."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Khái niệm Idempotency (tính bất biến khi lặp) trong Ansible có nghĩa là gì?",
    "a": "Chạy lại cùng một playbook nhiều lần sẽ không gây thay đổi dư thừa nếu thiết bị đã đạt đúng trạng thái mong muốn."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Tại sao nói Ansible là công cụ 'agentless' đối với thiết bị mạng?",
    "a": "Vì không cần cài đặt phần mềm agent lên Router/Switch; Ansible điều khiển từ xa qua SSH/NETCONF/RESTCONF."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Kể tên 3 thành phần cơ bản để chạy một Ansible Playbook.",
    "a": "Control Node (máy chạy Ansible), Inventory (danh sách thiết bị/nhóm) và Playbook (file YAML mô tả tác vụ)."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Phân biệt vai trò của thư viện Netmiko và Ansible khi tự động hóa mạng.",
    "a": "Netmiko là thư viện Python lập trình theo hướng mệnh lệnh (imperative) mạnh về xử lý logic/output linh hoạt; Ansible là công cụ khai báo (declarative) dùng YAML dễ đọc để cấu hình hàng loạt."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Bạn cần kiểm tra 50 Switch xem cổng nào còn để 'no shutdown' nhưng không cắm dây. Nên dùng tự động hóa hay gõ tay?",
    "a": "Nên dùng tự động hóa để quét đồng loạt nhanh chóng và chính xác."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Tại sao không được commit trực tiếp file chứa mật khẩu thiết bị lên GitHub?",
    "a": "Vì dễ làm lộ thông tin xác thực quản trị thiết bị mạng; phải dùng biến môi trường hoặc Secrets Manager."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Công cụ nào trong hệ sinh thái Ansible giúp mã hóa file chứa thông tin nhạy cảm?",
    "a": "Ansible Vault."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết đoạn mã Python giả lập đọc danh sách IP từ một list và in lệnh 'show version' tương ứng.",
    "a": "ips = [\"10.0.0.1\", \"10.0.0.2\"]<br>for ip in ips:<br>    print(f\"Connect {ip} -&gt; send: show version\")"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Xác định 3 khóa chính trong một file YAML Inventory cơ bản (nhóm hosts).",
    "a": "3 khóa cơ bản: all, children (nhóm con) và hosts (kèm vars nếu cần)."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Chạy playbook Ansible trên Cisco IOS bị lỗi thiếu 'network_os'. Nêu hướng kiểm tra biến group_vars.",
    "a": "Kiểm tra file trong group_vars/ đã khai báo đúng biến: ansible_network_os: cisco.ios.ios (hoặc ios) và ansible_connection: network_cli."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Tại sao luôn phải chạy thử automation (dry-run / '--check' mode) trong môi trường Lab/Staging trước khi đẩy ra Production?",
    "a": "Để ngăn một lỗi nhỏ trong mã nguồn lan rộng và làm sập đồng loạt hàng trăm thiết bị trên Production."
   }
  ],
  "answerMode": "individual"
 }
];
