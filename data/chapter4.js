/* ==========================================================================
 * Giáo trình Network Security Engineer — Dữ liệu Chương 4: Practical Projects (Bài 30–33)
 * Tệp dữ liệu tách riêng để dễ bảo trì. Nạp bằng <script src="data/chapter4.js"></script>
 * Cấu trúc mỗi bài: id, docTitle, desc, sections[8] (blocks: p/h/ul/ol/table/pre/code/cap),
 * exercises[12] (tag LT/VD/TH/TS/NC, q, a) và answerMode.
 * Đáp án từng câu: Bài 1–9 theo giáo trình gốc; Bài 10–33 theo tệp
 * "Đáp án bài 10 - 33 đã tách.docx" (mỗi câu một đáp án riêng, không gộp nhóm).
 * ========================================================================== */
window.CURRICULUM_DATA = window.CURRICULUM_DATA || {};
window.CURRICULUM_DATA[4] = [
 {
  "id": 30,
  "chapter": 4,
  "docTitle": "DỰ ÁN: XÂY DỰNG MẠNG DOANH NGHIỆP HOÀN CHỈNH",
  "desc": "Tích hợp Router, Switch, VLAN, Trunking, Inter-VLAN Routing, DHCP, DNS và OSPF.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Thiết kế và quy hoạch địa chỉ IP cho một mạng doanh nghiệp đa VLAN.",
       "Triển khai đồng bộ Switch (VLAN, Trunk), Router (Router-on-a-Stick / SVI, DHCP, OSPF) và kiểm chứng kết nối."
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
      "html": "Một dự án hạ tầng mạng thực tế đòi hỏi sự liên kết chính xác giữa Layer 2 (VLAN, 802.1Q Trunk, STP) và Layer 3 (Subnetting, Default Gateway, Routing, DHCP/DNS). Mọi sai sót ở khâu quy hoạch IP ban đầu sẽ làm phức tạp hóa việc cấu hình ACL và mở rộng sau này."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Quy hoạch bảng IP chuẩn",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>VLAN</strong>",
       "<strong>Tên phòng ban</strong>",
       "<strong>Subnet</strong>",
       "<strong>Gateway</strong>",
       "<strong>Dịch vụ DHCP</strong>"
      ],
      "rows": [
       [
        "10",
        "STAFF (Nhân viên)",
        "10.10.10.0/24",
        "10.10.10.1",
        "Cấp từ R1/Core (exclude .1-.10)"
       ],
       [
        "20",
        "FINANCE (Kế toán)",
        "10.10.20.0/24",
        "10.10.20.1",
        "Cấp từ R1/Core (exclude .1-.10)"
       ],
       [
        "30",
        "SERVERS (DNS/File)",
        "10.10.30.0/24",
        "10.10.30.1",
        "IP tĩnh (10.10.30.10 = DNS)"
       ],
       [
        "99",
        "MGMT (Quản trị)",
        "10.10.99.0/24",
        "10.10.99.1",
        "IP tĩnh cho thiết bị mạng"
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
      "code": "                    [ ISP / Internet ]\n                            |\n                         [ R1 ] (OSPF, DHCP, NAT, Inter-VLAN)\n                            | (802.1Q Trunk: VLAN 10,20,30,99)\n                         [ SW1 ] (Access Switch)\n                      /     |     \\\n             [PC-Staff] [PC-Fin] [SRV-DNS: 10.10.30.10]",
      "label": "<strong>Hình 30.1: Sơ đồ logic dự án mạng doanh nghiệp cơ bản</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Quy trình triển khai chuẩn: (1) Vẽ sơ đồ &amp; bảng IP -&gt; (2) Cấu hình nền tảng L2 -&gt; (3) Cấu hình L3 &amp; dịch vụ -&gt; (4) Kiểm thử thông mạng (ping, nslookup) -&gt; (5) Sao lưu cấu hình."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# 1. Trên SW1: Tạo VLAN và cấu hình Trunk lên R1\nSW1(config)# vlan 10,20,30,99\nSW1(config)# interface gi0/1\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk allowed vlan 10,20,30,99\n\n# 2. Trên R1: Router-on-a-Stick + DHCP Pool cho VLAN 10\nR1(config)# interface gi0/0.10\nR1(config-subif)# encapsulation dot1Q 10\nR1(config-subif)# ip address 10.10.10.1 255.255.255.0\nR1(config)# ip dhcp excluded-address 10.10.10.1 10.10.10.10\nR1(config)# ip dhcp pool VLAN10-STAFF\nR1(dhcp-config)# network 10.10.10.0 255.255.255.0\nR1(dhcp-config)# default-router 10.10.10.1\nR1(dhcp-config)# dns-server 10.10.30.10",
      "label": "<strong>Cấu hình cốt lõi trên SW1 và R1 (Cisco IOS)</strong>"
     },
     {
      "t": "p",
      "html": "<strong>Kết quả mong đợi: </strong>Máy trạm ở VLAN 10 tự động nhận IP trong dải 10.10.10.11–254, ping được Gateway 10.10.10.1 và phân giải được tên miền nội bộ qua 10.10.30.10."
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Máy trạm VLAN 10 không nhận được IP DHCP (rơi vào dải APIPA 169.254.x.x)."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra: (1) Cổng SW1–R1 đã lên trunk và cho phép VLAN 10 chưa; (2) Sub-interface Gi0/0.10 đã cấu hình đúng 'encapsulation dot1Q 10' và chưa bị shutdown chưa; (3) Trên Cisco IOS, lệnh 'show ip dhcp binding' có cấp IP chưa."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Ngay khi mạng thông suốt, cần tách VLAN Quản trị (99) khỏi VLAN người dùng, tắt cổng Access không dùng và bật Port Security cơ bản."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Tại sao nên loại trừ (exclude) một dải IP đầu subnet khi cấu hình DHCP Pool?",
    "a": "Để dành sẵn một dải IP tĩnh cố định cho Default Gateway, Server và các thiết bị mạng (tránh trùng IP)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Trong mô hình Router-on-a-Stick, giao thức nào chịu trách nhiệm gắn thẻ VLAN trên đường Trunk?",
    "a": "Giao thức IEEE 802.1Q (dot1Q)."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Chức năng của lệnh 'default-router' trong cấu hình DHCP Pool là gì?",
    "a": "Cấp địa chỉ IP của Default Gateway cho các máy trạm nhận DHCP."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Tại sao các máy chủ (DNS, File Server) luôn nên đặt IP tĩnh thay vì DHCP động?",
    "a": "Để địa chỉ dịch vụ luôn cố định, giúp người dùng và hệ thống khác truy cập ổn định không bị đổi IP."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Khi nào nên dùng OSPF thay cho Static Routing trong mạng doanh nghiệp?",
    "a": "Khi mạng có nhiều chi nhánh/nhiều Router hoặc cần đường dự phòng tự động hội tụ lại khi có sự cố đứt link."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một công ty muốn thêm VLAN 40 (GUEST: 10.10.40.0/24). Liệt kê 3 bước cấu hình chính trên SW1 và R1.",
    "a": "1. Tạo VLAN 40 trên SW1.<br>2. Thêm VLAN 40 vào 'switchport trunk allowed vlan' trên đường Trunk.<br>3. Tạo sub-interface Gi0/0.40 (encap dot1Q 40) và cấu hình DHCP Pool cho VLAN 40 trên R1."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Nếu máy trạm nhận được IP 10.10.10.15 nhưng không truy cập được máy chủ 10.10.30.10, kiểm tra gì đầu tiên?",
    "a": "Ping Default Gateway 10.10.10.1 trước, sau đó kiểm tra routing/sub-interface VLAN 30 và ACL."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Cho biết vai trò của VLAN 99 (Management) trong thiết kế dự án.",
    "a": "Tách riêng lưu lượng quản trị thiết bị mạng (SSH, SNMP, Syslog) khỏi lưu lượng người dùng để tăng bảo mật."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết cấu hình sub-interface Gi0/0.20 trên R1 cho VLAN 20 (10.10.20.1/24).",
    "a": "interface gi0/0.20<br> encapsulation dot1Q 20<br> ip address 10.10.20.1 255.255.255.0"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Viết lệnh kiểm tra danh sách các địa chỉ IP đã được DHCP cấp trên R1.",
    "a": "show ip dhcp binding"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Cổng Trunk nối SW1–R1 có VLAN 10 hoạt động nhưng VLAN 20 không thông. Nêu 2 nguyên nhân hay gặp.",
    "a": "VLAN 20 chưa được thêm vào danh sách 'allowed vlan' trên Trunk, hoặc lệch số VLAN trong lệnh 'encapsulation dot1Q' trên sub-interface."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Đề xuất cách nâng cấp mô hình Router-on-a-Stick lên Layer 3 Switch khi số lượng người dùng tăng gấp 5 lần.",
    "a": "Dùng Layer 3 Switch với các SVI (interface vlan) để thực hiện Inter-VLAN Routing ở tốc độ phần cứng, tránh nghẽn cổ chai trên 1 đường uplink lên Router."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 31,
  "chapter": 4,
  "docTitle": "DỰ ÁN: TRIỂN KHAI HỆ THỐNG BẢO MẬT NHIỀU LỚP",
  "desc": "Tích hợp Firewall, ACL, NAT, DMZ, Site-to-Site IPsec VPN và cảm biến IDS/IPS.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Triển khai kiến trúc bảo mật biên hoàn chỉnh gồm Firewall, DMZ, NAT và ACL.",
       "Kết nối an toàn hai chi nhánh qua IPsec VPN (IKEv2) và giám sát bằng NIDS."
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
      "html": "Dự án bảo mật áp dụng nguyên lý Defense in Depth: mỗi lớp (ACL, NAT, Firewall, DMZ, VPN, IDS/IPS) giải quyết một nhóm rủi ro khác nhau, đảm bảo không có một điểm lỗi đơn lẻ nào làm sụp đổ toàn bộ hệ thống."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Luồng kiểm soát chính",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Thành phần</strong>",
       "<strong>Vị trí</strong>",
       "<strong>Chính sách bảo mật cốt lõi</strong>"
      ],
      "rows": [
       [
        "Firewall / Zones",
        "Biên HQ (Trust/DMZ/Untrust)",
        "Chặn mặc định (Implicit Deny), chỉ mở port cần thiết"
       ],
       [
        "NAT / PAT",
        "Giao diện Outside",
        "Ẩn IP Private nội bộ; Port Forward 443 vào DMZ Web"
       ],
       [
        "DMZ",
        "Phân vùng riêng",
        "Cách ly Web Server khỏi LAN/DB nội bộ"
       ],
       [
        "IPsec VPN",
        "HQ <-> Branch",
        "Mã hóa toàn bộ lưu lượng liên chi nhánh"
       ],
       [
        "IDS/IPS",
        "Cổng SPAN / Inline",
        "Cảnh báo/chặn mẫu tấn công và bất thường"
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
      "code": "  [Internet] --- [FW-HQ (NAT/ACL/VPN)] --- [DMZ: Web Server]\n                      |         |\n               (SPAN) v         v\n                [NIDS Sensor]  [LAN / DB Servers]",
      "label": "<strong>Hình 31.1: Tích hợp Firewall, DMZ, VPN và NIDS trong dự án bảo mật</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Trước khi đưa hệ thống vào vận hành (Go-Live), thực hiện kiểm thử xác minh policy từ cả phía ngoài (Untrust), từ DMZ vào trong và từ LAN nội bộ ra ngoài."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Ví dụ ACL biên & NAT overload (PAT) trên Router/Edge Cisco IOS:\nR1(config)# access-list 10 permit 10.10.10.0 0.0.0.255\nR1(config)# ip nat inside source list 10 interface gi0/1 overload\nR1(config)# interface gi0/0\nR1(config-if)# ip nat inside\nR1(config)# interface gi0/1\nR1(config-if)# ip nat outside\n\n# Kiểm tra bảng dịch NAT:\nR1# show ip nat translations",
      "label": "<strong>Cấu hình PAT cho phép LAN truy cập Internet an toàn qua 1 IP Public</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Người dùng LAN truy cập được Internet nhưng lưu lượng giữa HQ và chi nhánh qua VPN bị dịch NAT sai."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Thiếu cấu hình NAT Exemption (không loại trừ dải IP chi nhánh khỏi ACL NAT). Sửa bằng cách thêm dòng 'deny ip 10.10.0.0 0.0.255.255 10.20.0.0 0.0.255.255' lên trên dòng permit trong ACL NAT."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Đảm bảo mọi rule Firewall mở cho DMZ và VPN đều được bật ghi log (Logging) đẩy về SIEM."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Vai trò của NAT/PAT đối với bảo mật và tiết kiệm IPv4 là gì?",
    "a": "PAT giúp nhiều thiết bị nội bộ dùng chung 1 IP Public (tiết kiệm IPv4) và ẩn dải IP Private bên trong khỏi mạng ngoài."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "NAT Exemption (No-NAT) được dùng khi nào trong hệ thống có IPsec VPN?",
    "a": "Dùng để ngăn lưu lượng đi giữa hai mạng nội bộ qua đường hầm VPN bị dịch nhầm sang IP Public."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Tại sao nên đặt cảm biến NIDS ở cả phía sau Firewall thay vì chỉ trước Firewall?",
    "a": "Đặt sau Firewall giúp giảm nhiễu từ các đợt quét rác ngoài Internet và tập trung phát hiện các lưu lượng độc hại đã lọt qua biên."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Mục đích của việc kiểm thử policy từ vùng DMZ -&gt; Internal sau khi triển khai là gì?",
    "a": "Xác minh các rule chặn mặc định hoạt động đúng, đảm bảo vùng DMZ không thể kết nối tự do vào mạng nội bộ."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Phân biệt quy tắc 'Implicit Deny' và 'Explicit Deny có Log'.",
    "a": "Implicit Deny là dòng chặn ẩn mặc định cuối chính sách (thường không ghi log); Explicit Deny là rule viết tường minh có bật ghi log để phục vụ điều tra."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Viết 1 rule khái niệm cho phép Internet truy cập Web Server ở DMZ qua HTTPS.",
    "a": "Untrust → DMZ (Web Server IP) | TCP 443 | Action: ALLOW (Log)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Khi triển khai Site-to-Site VPN giữa HQ (10.10.0.0/16) và Branch (10.20.0.0/16), dải nào cần miễn NAT?",
    "a": "Miễn NAT cho lưu lượng giữa nguồn 10.10.0.0/16 và đích 10.20.0.0/16."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Cho biết 2 giao thức quản trị an toàn nên dùng thay cho Telnet và HTTP.",
    "a": "SSHv2 (thay Telnet) và HTTPS (thay HTTP)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết lệnh xem bảng dịch NAT đang hoạt động trên Cisco IOS.",
    "a": "show ip nat translations"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Viết câu lệnh đánh dấu cổng Gi0/1 là 'nat outside' và Gi0/0 là 'nat inside'.",
    "a": "interface gi0/1<br> ip nat outside<br>interface gi0/0<br> ip nat inside"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Web Server ở DMZ không ra được Internet để tải bản vá hệ điều hành. Nêu 2 nguyên nhân hay gặp.",
    "a": "Thiếu cấu hình NAT outbound cho dải DMZ, hoặc Firewall policy chưa mở luồng ra Internet (HTTP/HTTPS/DNS) cho IP của Web Server."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Nêu lý do nên tách riêng đường lưu lượng quản trị (Out-of-Band Management) cho Firewall và IDS/IPS.",
    "a": "Bảo vệ mặt phẳng quản trị khỏi bị tấn công qua mạng dữ liệu và vẫn truy cập được thiết bị để xử lý ngay cả khi mạng chính bị nghẽn hoặc sự cố."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 32,
  "chapter": 4,
  "docTitle": "DỰ ÁN: XÂY DỰNG HỆ THỐNG GIÁM SÁT, PHÂN TÍCH VÀ XỬ LÝ SỰ CỐ",
  "desc": "Tích hợp Syslog, SNMPv3, NetFlow, phân tích PCAP và quy trình ứng cứu sự cố mạng.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Thiết lập đồng bộ hóa thời gian (NTP) và thu thập log/metrics/flow tập trung.",
       "Thực hiện điều tra, cô lập và báo cáo sự cố mạng hoàn chỉnh."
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
      "html": "Một hệ thống mạng không có giám sát giống như vận hành doanh nghiệp trong bóng tối. Mục tiêu của dự án là đạt được khả năng quan sát toàn diện (Visibility) để rút ngắn thời gian phát hiện (MTTD) và thời gian khắc phục (MTTR)."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Quy trình giám sát & ứng cứu",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Bước</strong>",
       "<strong>Hoạt động</strong>",
       "<strong>Công cụ chính</strong>"
      ],
      "rows": [
       [
        "1. Thu thập",
        "Đẩy log, chỉ số và metadata luồng về trung tâm",
        "Syslog, SNMPv3, NetFlow"
       ],
       [
        "2. Cảnh báo",
        "Phát hiện ngưỡng CPU/băng thông hoặc mẫu tấn công",
        "NMS (Zabbix/LibreNMS), SIEM"
       ],
       [
        "3. Điều tra",
        "Xác minh nguồn gốc, phân tích luồng và gói tin",
        "Wireshark/tcpdump, Log correlation"
       ],
       [
        "4. Khắc phục",
        "Cô lập sự cố, xử lý gốc rễ và viết báo cáo",
        "ACL/Shutdown port, PICERL Post-mortem"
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
      "code": "  [Thiết bị mạng] --(Syslog/SNMP/NetFlow)--> [Monitor Server] ---> [Alert / Dashboard]\n                                                                          |\n                                                                [SOC / Engineer Triage]",
      "label": "<strong>Hình 32.1: Luồng giám sát và phản ứng sự cố tập trung</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Định kỳ hàng tháng kiểm tra: tỷ lệ đầy ổ cứng log server, độ lệch thời gian NTP và diễn tập xử lý 1 kịch bản sự cố giả định (Tabletop Exercise)."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Tổng hợp cấu hình giám sát chuẩn trên Router R1:\nR1(config)# ntp server 10.10.30.10\nR1(config)# service timestamps log datetime msec localtime show-timezone\nR1(config)# logging host 10.10.30.50\nR1(config)# logging trap informational\n\n# Kiểm tra đồng bộ NTP:\nR1# show ntp status",
      "label": "<strong>Đồng bộ NTP và đẩy log tập trung về máy chủ giám sát</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Cổng uplink tăng băng thông đột biến 98% nhưng SNMP không cho biết nguyên nhân cụ thể."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Mở giao diện NetFlow Collector để xác định Top Talker (IP nguồn/đích và cổng chiếm nhiều byte nhất), sau đó đối chiếu với Syslog/Firewall."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Bảo vệ chặt máy chủ SIEM/Syslog/NMS bằng xác thực mạnh, phân quyền RBAC và tách VLAN quản trị riêng để tránh bị kẻ tấn công xóa log khi xảy ra sự cố."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Giải thích ý nghĩa hai chỉ số MTTD và MTTR trong vận hành bảo mật.",
    "a": "MTTD (Mean Time to Detect): thời gian trung bình để phát hiện sự cố. MTTR (Mean Time to Respond/Recover): thời gian trung bình để khắc phục sự cố."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Tại sao cả 3 công cụ Syslog, SNMP và NetFlow đều cần thiết song song?",
    "a": "Vì chúng bổ trợ nhau: Syslog báo sự kiện, SNMP báo chỉ số sức khỏe/băng thông, NetFlow chỉ rõ luồng IP nào gây tải."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Mục đích của diễn tập Tabletop Exercise đối với đội ngũ vận hành mạng là gì?",
    "a": "Rèn phản xạ xử lý theo playbook và phát hiện sớm các lỗ hổng trong quy trình phối hợp trước khi có sự cố thật."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Lệnh 'show ntp status' giúp kiểm tra yếu tố quan trọng nào?",
    "a": "Kiểm tra thiết bị đã đồng bộ thời gian chính xác với máy chủ NTP hay chưa."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao phải phân quyền truy cập chặt đối với máy chủ lưu trữ log?",
    "a": "Để ngăn kẻ tấn công hoặc người không có thẩm quyền truy cập, chỉnh sửa hoặc xóa mất bằng chứng sự cố."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Đường truyền Internet bị nghẽn do 1 máy nội bộ tải dữ liệu lớn. Dùng công cụ nào để tìm nhanh IP đó?",
    "a": "Dùng NetFlow Collector để xem Top Talker."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Trong trường hợp máy chủ giám sát bị đầy ổ đĩa, giải pháp vận hành dài hạn là gì?",
    "a": "Áp dụng chính sách xoay vòng/lưu trữ log (Log Rotation / Retention Policy) kết hợp cảnh báo dung lượng đĩa sớm."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Khi phát hiện sự cố kết nối bất thường lúc 3 giờ sáng, bước đầu tiên là gì?",
    "a": "Xác minh cảnh báo (có phải sự cố thật hay bảo trì định kỳ) và khoanh vùng phạm vi ảnh hưởng."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết chuỗi lệnh cấu hình NTP và Syslog đẩy về IP 10.10.30.50 trên Cisco IOS.",
    "a": "ntp server 10.10.30.10<br>service timestamps log datetime msec localtime show-timezone<br>logging host 10.10.30.50<br>logging trap informational"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Kiểm tra độ lệch đồng hồ (time sync) trên hệ điều hành của bạn (w32tm /query /status hoặc timedatectl).",
    "a": "Trên Windows chạy: w32tm /query /status (Linux: timedatectl status) để xem trạng thái đồng bộ NTP."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "NMS báo mất kết nối SNMP tới toàn bộ Switch ở tầng 2 dù người dùng vẫn có mạng. Nêu 2 kiểm tra nhanh.",
    "a": "Kiểm tra sai SNMP community/authPriv, ACL chặn cổng UDP 161 hoặc máy chủ NMS vừa thay đổi địa chỉ IP."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Nêu lý do cần lưu bản sao log bất biến (immutable storage) phục vụ kiểm toán và pháp lý.",
    "a": "Ngăn chặn việc sửa đổi hoặc xóa dấu vết log (kể cả từ tài khoản quản trị bị chiếm quyền), đảm bảo tính toàn vẹn cho kiểm toán và pháp lý."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 33,
  "chapter": 4,
  "docTitle": "CAPSTONE: THIẾT KẾ, TRIỂN KHAI VÀ BẢO VỆ TOÀN BỘ MẠNG DOANH NGHIỆP",
  "desc": "Dự án tổng hợp kết hợp Trụ sở chính (HQ), DMZ, Chi nhánh, VPN, Giám sát và Dự phòng HA.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Tổng hợp toàn bộ kiến thức Chương 1–3 để thiết kế một kiến trúc doanh nghiệp hoàn chỉnh (HQ + Chi nhánh).",
       "Hoàn thiện hồ sơ kỹ thuật gồm sơ đồ logic, quy hoạch IP, ma trận chính sách bảo mật và kế hoạch kiểm thử."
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
      "html": "Dự án Capstone mô phỏng yêu cầu thực tế của một doanh nghiệp có Trụ sở chính (HQ) và các Chi nhánh (Branch 1, Branch 2). Thiết kế phải đồng thời thỏa mãn 4 trụ cột: Bảo mật (Security), Sẵn sàng cao (HA/Redundancy), Dễ mở rộng (Scalability) và Dễ vận hành/giám sát (Operability)."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Phân hoạch kiến trúc tổng thể",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Khu vực</strong>",
       "<strong>Dải IP tổng</strong>",
       "<strong>Thành phần chính</strong>"
      ],
      "rows": [
       [
        "HQ – Campus LAN",
        "10.10.0.0/16",
        "Core/Dist (HSRP), Access (802.1X/DAI), VLAN Staff/Fin/Guest"
       ],
       [
        "HQ – DMZ",
        "172.16.10.0/24",
        "Web Server, Reverse Proxy/WAF (tách khỏi LAN)"
       ],
       [
        "HQ – Management",
        "10.10.99.0/24",
        "SIEM/Syslog, NMS, RADIUS/TACACS+, Backup Server"
       ],
       [
        "Branch 1",
        "10.20.0.0/16",
        "Edge Router/FW, VLAN Users/Guest, kết nối VPN về HQ"
       ],
       [
        "Branch 2",
        "10.30.0.0/16",
        "Edge Router/FW, VLAN Users/Guest, kết nối VPN về HQ"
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
      "code": "                    [ Internet ]\n                         |\n                 [ FW-HQ (HA Pair) ] --- [ DMZ: WAF / Web ]\n                  /      |        \\\n        (IPsec)  /       |         \\  (IPsec)\n                /        |          \\\n       [Branch 1]  [HQ Core (HSRP)]  [Branch 2]\n                   /     |     \\\n              [LAN]  [Servers] [MGMT/SIEM]",
      "label": "<strong>Hình 33.1: Kiến trúc tổng thể Dự án Capstone (HQ + DMZ + 2 Chi nhánh)</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Bộ hồ sơ bàn giao (Handover Documentation) gồm: (1) Sơ đồ vật lý &amp; logic; (2) Bảng quy hoạch IP/VLAN; (3) Ma trận Firewall Policy; (4) Kết quả kiểm thử (Ping, VPN, Failover, Log); (5) Tệp backup cấu hình cuối cùng."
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
       "Giai đoạn 1 (Hạ tầng): Triển khai VLAN, Trunk, HSRP/VRRP, OSPF và DHCP/DNS tại HQ và các chi nhánh.",
       "Giai đoạn 2 (Bảo mật): Dựng DMZ, cấu hình Firewall Policy/ACL, NAT/PAT, bật Hardening L2 (DHCP Snooping/DAI) và kết nối IPsec VPN HQ–Branch.",
       "Giai đoạn 3 (Giám sát &amp; Kiểm thử): Đồng bộ NTP, đẩy Syslog/SNMP/NetFlow về MGMT VLAN; kiểm thử rút 1 dây uplink HA (failover), kiểm thử chặn DMZ-&gt;LAN và xác minh lưu lượng VPN mã hóa."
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
      "html": "<strong>Hiện tượng: </strong>Trong bài kiểm thử chuyển đổi dự phòng (Failover Test), khi tắt Active Firewall thì phiên VPN và kết nối Internet của chi nhánh bị rớt."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra: (1) Đường đồng bộ HA (Control/Data link) giữa Active và Standby Firewall có hoạt động không; (2) Virtual IP (VIP) và MAC có được quảng bá lại đúng sang nhánh Standby không."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Sau khi hoàn thành triển khai, cần thực hiện đánh giá lại (Security Review / Hardening Audit) toàn bộ thiết bị theo nguyên tắc Least Privilege và không giữ lại bất kỳ tài khoản/cấu hình test tạm thời nào."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Nêu 4 yêu cầu cốt lõi khi thiết kế kiến trúc mạng doanh nghiệp hoàn chỉnh.",
    "a": "Bảo mật (Security), Sẵn sàng cao (HA/Redundancy), Dễ mở rộng (Scalability) và Dễ vận hành/giám sát (Operability)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Tại sao quy hoạch IP rõ ràng theo từng site (10.10, 10.20, 10.30) lại rất quan trọng trong dự án lớn?",
    "a": "Giúp tránh trùng lặp địa chỉ (overlapping IP) và dễ viết ACL, routing, cũng như chính sách VPN."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Bộ hồ sơ bàn giao (Handover Documentation) tối thiểu cần có những tài liệu nào?",
    "a": "Sơ đồ vật lý &amp; logic, bảng quy hoạch IP/VLAN, ma trận Firewall Policy, báo cáo kết quả kiểm thử và file backup cấu hình cuối cùng."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Mục đích của bài kiểm thử Failover Test trước khi đưa hệ thống vào chạy chính thức?",
    "a": "Xác minh cơ chế dự phòng HA (HSRP/VRRP, Firewall HA, đường uplink) thực sự chuyển đổi mượt khi xảy ra lỗi."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao cần dọn dẹp các rule và tài khoản thử nghiệm trước khi Go-Live?",
    "a": "Để loại bỏ cấu hình dư thừa và thu hẹp bề mặt tấn công theo nguyên tắc Least Privilege."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một chi nhánh thứ 3 mở mới (Branch 3). Đề xuất dải IP tổng phù hợp với quy hoạch ở trên.",
    "a": "Đề xuất dùng dải 10.40.0.0/16 (tiếp nối quy hoạch 10.10, 10.20, 10.30)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Khi nhân viên ở Branch 1 muốn truy cập Web nội bộ tại HQ, luồng đi qua những cơ chế bảo mật nào?",
    "a": "Branch 1 LAN → đường hầm mã hóa IPsec VPN → Firewall Policy tại HQ → HQ LAN/Server."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Cho biết cách bảo vệ thông tin đăng nhập quản trị thiết bị khi triển khai đồng bộ cho cả HQ và chi nhánh.",
    "a": "Sử dụng AAA/TACACS+ tập trung kết hợp SSHv2 và tài khoản dự phòng local mã hóa bằng secret."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Lập bảng gồm 3 kịch bản kiểm thử (Test Case) kèm kết quả mong đợi cho dự án Capstone.",
    "a": "• TC1 (Failover): Rút 1 uplink Active → kết nối không rớt, Standby tiếp quản.<br>• TC2 (DMZ Isolation): Ping/telnet từ DMZ vào DB LAN → bị Firewall chặn và ghi log.<br>• TC3 (VPN): Truyền dữ liệu HQ ↔ Branch → thông suốt và gói tin được mã hóa ESP."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Xác định thứ tự sao lưu cấu hình cuối cùng của toàn bộ hệ thống trước khi kết thúc dự án.",
    "a": "Lưu running-config vào startup-config trên từng thiết bị (Core/Dist/Access → Firewall → Branch Edge) rồi xuất bản sao lưu tập trung về Backup Server/Git."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Sau khi bật dự án, Branch 1 vào được HQ nhưng Branch 2 không vào được dù dùng chung mẫu config VPN. Nêu 2 điểm cần so sánh ngay.",
    "a": "So sánh: (1) Subnet/Interesting Traffic ACL của Branch 2 có bị khai báo sai hoặc trùng không; (2) Peer IP và Pre-Shared Key (PSK) hai đầu có khớp nhau không."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Đề xuất hướng mở rộng kiến trúc Capstone này khi doanh nghiệp bắt đầu dịch chuyển một phần dịch vụ lên Cloud (Hybrid Cloud).",
    "a": "Khởi tạo AWS VPC hoặc Azure VNet với dải CIDR không trùng (ví dụ 10.50.0.0/16), phân tách Public/Private Subnet và nối về HQ qua Site-to-Site VPN hoặc Direct Connect/ExpressRoute."
   }
  ],
  "answerMode": "individual"
 }
];
