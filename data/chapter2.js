/* ==========================================================================
 * Giáo trình Network Security Engineer — Dữ liệu Chương 2: Network Security (Bài 10–18)
 * Tệp dữ liệu tách riêng để dễ bảo trì. Nạp bằng <script src="data/chapter2.js"></script>
 * Cấu trúc mỗi bài: id, docTitle, desc, sections[8] (blocks: p/h/ul/ol/table/pre/code/cap),
 * exercises[12] (tag LT/VD/TH/TS/NC, q, a) và answerMode.
 * Đáp án từng câu: Bài 1–9 theo giáo trình gốc; Bài 10–33 theo tệp
 * "Đáp án bài 10 - 33 đã tách.docx" (mỗi câu một đáp án riêng, không gộp nhóm).
 * ========================================================================== */
window.CURRICULUM_DATA = window.CURRICULUM_DATA || {};
window.CURRICULUM_DATA[2] = [
 {
  "id": 10,
  "chapter": 2,
  "docTitle": "TỔNG QUAN NETWORK SECURITY, THREAT, VULNERABILITY VÀ RISK",
  "desc": "Nền tảng quản trị rủi ro an ninh mạng, tam giác bảo mật CIA và nguyên lý phòng thủ theo chiều sâu.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu và phân biệt chính xác Asset, Threat, Vulnerability, Risk và Exploit.",
       "Áp dụng mô hình CIA Triad (Confidentiality, Integrity, Availability) vào thiết kế mạng doanh nghiệp.",
       "Hiểu nguyên lý Defense in Depth và Least Privilege."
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
       "<strong>Thuật ngữ</strong>",
       "<strong>Định nghĩa bản chất</strong>",
       "<strong>Ví dụ thực tế</strong>"
      ],
      "rows": [
       [
        "Asset (Tài sản)",
        "Thứ có giá trị cần bảo vệ",
        "Cơ sở dữ liệu khách hàng, Core Switch, Firewall"
       ],
       [
        "Threat (Mối đe dọa)",
        "Tác nhân/sự kiện có khả năng gây hại",
        "Hacker, mã độc, lỗi con người, cháy nổ"
       ],
       [
        "Vulnerability (Lỗ hổng)",
        "Điểm yếu trong hệ thống/quy trình",
        "Cổng Telnet mở, firmware lỗi thời, mật khẩu yếu"
       ],
       [
        "Risk (Rủi ro)",
        "Khả năng Threat khai thác Vulnerability gây thiệt hại",
        "Mất dữ liệu do dùng mật khẩu mặc định trên Router biên"
       ],
       [
        "Control (Biện pháp)",
        "Cơ chế giảm thiểu rủi ro",
        "Firewall, MFA, mã hóa TLS, sao lưu dữ liệu"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Mô hình CIA & Đánh giá rủi ro",
    "blocks": [
     {
      "t": "p",
      "html": "Tam giác CIA gồm: Confidentiality (Tính bí mật — chỉ người có quyền mới xem được, bảo vệ bằng mã hóa/kiểm soát truy cập), Integrity (Tính toàn vẹn — dữ liệu không bị sửa đổi trái phép, bảo vệ bằng Hashing/Digital Signature) và Availability (Tính sẵn sàng — dịch vụ hoạt động liên tục, bảo vệ bằng HA/Redundancy/DDoS protection). Rủi ro định tính được ước lượng theo công thức: Risk = Likelihood (Khả năng xảy ra) × Impact (Mức độ ảnh hưởng)."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [Threat] ---(tận dụng)---> [Vulnerability] ---(gây ra)---> [Risk] ---> [Asset]\n                                                               |\n                                                         (Giảm thiểu bằng)\n                                                               v\n                                                       [Security Control]",
      "label": "<strong>Hình 10.1: Mối quan hệ giữa Threat, Vulnerability, Risk và Security Control</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Doanh nghiệp áp dụng Defense in Depth (phòng thủ nhiều lớp: Vật lý -&gt; Mạng -&gt; Host -&gt; Ứng dụng -&gt; Dữ liệu) và quy trình quản lý rủi ro định kỳ: Xác định tài sản -&gt; Đánh giá lỗ hổng -&gt; Triển khai biện pháp (Mitigate, Transfer, Accept, Avoid)."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Yêu cầu: </strong>Thực hiện bảng kiểm kê tài sản (Asset Inventory) và đánh giá rủi ro cho một văn phòng 30 nhân viên (Router biên, Switch Access, Máy chủ File Server, Wi-Fi nhân viên)."
     },
     {
      "t": "ul",
      "items": [
       "Bước 1: Liệt kê 4 tài sản chính và gán mức độ quan trọng (Cao/Trung bình/Thấp) theo CIA.",
       "Bước 2: Xác định 1 Vulnerability cho mỗi tài sản (ví dụ: dùng SNMPv2c, bật Telnet, Wi-Fi PSK yếu).",
       "Bước 3: Đề xuất biện pháp giảm thiểu (Control) tương ứng (chuyển sang SNMPv3, SSH, WPA3/802.1X)."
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
      "html": "<strong>Hiện tượng: </strong>Sau khi ban hành chính sách mật khẩu mạnh và khóa toàn bộ cổng USB/Switch không dùng, nhân viên phàn nàn không thể làm việc nhanh như trước."
     },
     {
      "t": "p",
      "html": "<strong>Hướng xử lý: </strong>An ninh mạng luôn cần cân bằng giữa Security và Usability. Rà soát lại chính sách theo nguyên tắc Least Privilege: mở đúng quyền cần thiết theo vai trò (RBAC) thay vì khóa cứng toàn bộ không phân biệt."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Không thể loại bỏ rủi ro xuống 0% (Zero Risk). Rủi ro còn lại sau khi áp dụng kiểm soát gọi là Residual Risk. Quản lý cấp cao cần phê duyệt mức Residual Risk chấp nhận được."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt Threat và Vulnerability.",
    "a": "Threat (mối đe dọa) là tác nhân hoặc sự kiện có khả năng gây hại (hacker, mã độc, lỗi con người, cháy nổ). Vulnerability (lỗ hổng) là điểm yếu trong hệ thống hoặc quy trình (cổng Telnet mở, firmware lỗi thời, mật khẩu yếu)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Nêu ý nghĩa của 3 trụ cột trong tam giác bảo mật CIA.",
    "a": "Confidentiality (Tính bí mật): chỉ người có quyền mới xem được dữ liệu. Integrity (Tính toàn vẹn): dữ liệu không bị sửa đổi trái phép. Availability (Tính sẵn sàng): dịch vụ và dữ liệu hoạt động liên tục khi cần."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Defense in Depth là gì? Tại sao không nên chỉ dựa vào một Firewall biên?",
    "a": "Defense in Depth (phòng thủ theo chiều sâu) là triển khai nhiều lớp bảo vệ độc lập (Vật lý → Mạng → Host → Ứng dụng → Dữ liệu). Không nên chỉ dựa vào một Firewall biên vì nếu lớp đó bị vượt qua hoặc cấu hình sai, toàn bộ mạng bên trong sẽ lộ ra không có lớp cản nào khác."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Nêu 4 chiến lược xử lý rủi ro phổ biến.",
    "a": "4 chiến lược xử lý rủi ro gồm: Mitigate (giảm thiểu), Avoid (né tránh), Transfer (chuyển giao) và Accept (chấp nhận)."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Residual Risk (rủi ro tồn dư) là gì?",
    "a": "Residual Risk là phần rủi ro còn lại sau khi đã áp dụng các biện pháp kiểm soát (Security Control), vì không thể đưa rủi ro về mức 0%."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một Switch chưa cập nhật bản vá nhưng nằm trong phòng khóa kín không có kết nối mạng ngoài. Đánh giá Threat và Risk.",
    "a": "Khả năng tiếp cận từ tác nhân bên ngoài (Threat) thấp nên Risk ở mức thấp. Tuy nhiên vẫn cần lập lịch vá lỗi theo chu kỳ để phòng rủi ro nội bộ hoặc thay đổi kết nối sau này."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Tấn công DDoS làm sập website thương mại điện tử vi phạm trụ cột nào của CIA?",
    "a": "Vi phạm trụ cột Availability (Tính sẵn sàng)."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Kẻ xấu sửa đổi nội dung hóa đơn đang truyền trên mạng vi phạm trụ cột nào của CIA?",
    "a": "Vi phạm trụ cột Integrity (Tính toàn vẹn)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Lập bảng đánh giá 3 tài sản trong mạng phòng lab của bạn kèm Likelihood và Impact.",
    "a": "Ví dụ 3 tài sản:<br>• Router biên: Vulnerability = bật Telnet; Likelihood = Cao; Impact = Cao → Control: tắt Telnet, dùng SSHv2.<br>• Switch Access: Vulnerability = dùng SNMPv2c; Likelihood = Trung bình; Impact = Trung bình → Control: nâng lên SNMPv3.<br>• File Server: Vulnerability = phân quyền quá rộng; Likelihood = Trung bình; Impact = Cao → Control: áp dụng RBAC/Least Privilege."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Kiểm tra trên máy tính cá nhân các dịch vụ đang mở cổng lắng nghe bằng lệnh netstat -ano hoặc ss -tuln.",
    "a": "Trên Windows chạy: netstat -ano (lọc cổng LISTENING). Trên Linux chạy: ss -tuln để liệt kê toàn bộ cổng TCP/UDP đang mở lắng nghe trên máy."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Nếu hệ thống sao lưu bị nhiễm mã độc cùng lúc với server chính do dùng chung mạng không phân tách, biện pháp khắc phục nào cần ưu tiên?",
    "a": "Ưu tiên tách riêng mạng sao lưu (segmentation) và triển khai bản sao lưu offline/immutable để đảm bảo tính sẵn sàng (Availability) và khả năng khôi phục sạch."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích tại sao nguyên tắc Least Privilege giúp giảm thiểu Blast Radius (phạm vi thiệt hại) khi một tài khoản bị chiếm quyền.",
    "a": "Least Privilege chỉ cấp quyền tối thiểu cần thiết cho công việc, nên nếu một tài khoản bị lộ, kẻ tấn công chỉ chạm được đúng phạm vi tài nguyên rất nhỏ thay vì chiếm quyền lan rộng toàn hệ thống."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 11,
  "chapter": 2,
  "docTitle": "CÁC HÌNH THỨC TẤN CÔNG MẠNG",
  "desc": "Bản chất và biện pháp phòng thủ đối với ARP Spoofing, IP Spoofing, DoS/DDoS và VLAN Hopping.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu bản chất kỹ thuật của các cuộc tấn công hạ tầng phổ biến: ARP Spoofing, IP Spoofing, DoS/DDoS và VLAN Hopping.",
       "Nắm vững các cơ chế phòng thủ chuẩn trên Switch, Router và Firewall."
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
      "html": "Hầu hết các giao thức mạng nền tảng (Ethernet, ARP, IPv4, ICMP) được thiết kế ban đầu với mục tiêu kết nối nhanh và đơn giản, thiếu cơ chế xác thực nguồn gốc. Kẻ tấn công lợi dụng sự thiếu xác thực này ở Layer 2/3/4 để mạo danh, nghe lén hoặc làm cạn kiệt tài nguyên."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động & Phòng thủ",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Hình thức tấn công</strong>",
       "<strong>Cơ chế ở mức khái niệm</strong>",
       "<strong>Biện pháp phòng thủ chính</strong>"
      ],
      "rows": [
       [
        "ARP Spoofing (MitM)",
        "Gửi bản tin ARP giả mạo gán MAC lạ cho IP Gateway/nạn nhân",
        "Dynamic ARP Inspection (DAI) + DHCP Snooping"
       ],
       [
        "IP Spoofing",
        "Giả mạo Source IP trong gói tin nhằm ẩn danh hoặc phản xạ lưu lượng",
        "IP Source Guard (L2), uRPF / BCP 38 (L3 Ingress Filtering)"
       ],
       [
        "DoS / DDoS",
        "Bơm lưu lượng/kết nối vượt ngưỡng làm cạn kiệt băng thông hoặc CPU/RAM",
        "Rate Limiting, SYN Cookies, Scrubbing Center / CDN / Anycast"
       ],
       [
        "VLAN Hopping",
        "Lợi dụng đàm phán DTP (Switch Spoofing) hoặc lồng 2 thẻ 802.1Q (Double Tagging)",
        "Tắt DTP (nonegotiate), đổi Native VLAN, gán cứng mode access"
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
      "code": "  [PC Nạn nhân]  --[ARP Spoofing]-->  [Kẻ tấn công (MitM)]  -->  [Default Gateway]\n  (Phòng thủ: Bật DHCP Snooping + DAI trên Switch Access để kiểm tra cặp IP-MAC hợp lệ)",
      "label": "<strong>Hình 11.1: Mô hình chặn lưu lượng MitM bằng ARP Spoofing và lớp phòng thủ DAI</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Doanh nghiệp triển khai chuẩn Switch Access Hardening: bật Port Security, DHCP Snooping, Dynamic ARP Inspection và IP Source Guard (bộ ba phòng thủ Layer 2). Ở biên mạng, phối hợp ISP kích hoạt BCP 38/uRPF và dịch vụ chống DDoS."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Cấu hình phòng thủ Layer 2 (DHCP Snooping + DAI) trên Switch Cisco:\nSW1(config)# ip dhcp snooping\nSW1(config)# ip dhcp snooping vlan 10\nSW1(config)# interface gi0/1\nSW1(config-if)# ip dhcp snooping trust\nSW1(config-if)# ip arp inspection trust\nSW1(config)# ip arp inspection vlan 10\n\n# Tắt DTP trên cổng Access Fa0/1:\nSW1(config)# interface fa0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport nonegotiate",
      "label": "<strong>Cấu hình chống Rogue DHCP, ARP Spoofing và Switch Spoofing trên Cisco IOS</strong>"
     },
     {
      "t": "p",
      "html": "<strong>Kết quả mong đợi: </strong>Các gói ARP không khớp với DHCP Snooping Binding Table trên cổng untrusted (Fa0/1) sẽ bị Switch hủy bỏ và ghi log cảnh báo."
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Sau khi bật DAI trên VLAN 10, một máy chủ dùng IP tĩnh (static IP) không liên lạc được với mạng."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Vì máy chủ dùng IP tĩnh không xin IP qua DHCP nên không có mục trong DHCP Snooping Binding Table. Khắc phục: Tạo 'arp access-list' tĩnh cho phép cặp IP–MAC của máy chủ đó và áp dụng bằng 'ip arp inspection filter'."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Chống tấn công Layer 2 luôn phải kết hợp với giám sát Syslog/SIEM để phát hiện sớm hành vi quét hoặc thay đổi bất thường trong bảng MAC/ARP."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Vì sao ARP Spoofing có thể thực hiện được dễ dàng trong mạng LAN chưa bật tính năng bảo vệ?",
    "a": "Vì giao thức ARP không có cơ chế xác thực (stateless); máy trạm mặc định tin và cập nhật bảng ARP khi nhận gói ARP giả mạo."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Phân biệt DoS và DDoS.",
    "a": "DoS (Denial of Service) tấn công từ một nguồn đơn lẻ; DDoS (Distributed DoS) huy động nhiều nguồn phân tán (thường qua botnet) cùng tấn công một mục tiêu."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "IP Spoofing thường được kết hợp trong kiểu tấn công khuếch đại nào?",
    "a": "IP Spoofing thường được dùng trong tấn công phản xạ/khuếch đại (Reflection/Amplification) như DNS Amplification hoặc NTP Amplification."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Nêu 2 biến thể của tấn công VLAN Hopping.",
    "a": "Hai biến thể gồm: Switch Spoofing (lợi dụng đàm phán DTP) và Double Tagging (lồng 2 thẻ 802.1Q)."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Vai trò của BCP 38 / uRPF tại Router biên ISP là gì?",
    "a": "BCP 38 / uRPF lọc gói tin ở biên (Ingress Filtering) để chặn các gói có Source IP giả mạo không khớp bảng định tuyến."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Trong mạng VLAN 20, cần đặt cổng nào làm 'trust' khi cấu hình DHCP Snooping và DAI?",
    "a": "Chỉ cổng uplink nối về DHCP Server hoặc Router/Distribution Switch đáng tin cậy mới đặt làm trust; các cổng nối người dùng để untrusted."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Tại sao tắt DTP bằng 'switchport nonegotiate' lại chống được Switch Spoofing?",
    "a": "Vì lệnh này vô hiệu hóa đàm phán động DTP, ngăn cổng Access bị kẻ tấn công đàm phán chuyển thành cổng Trunk."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Khi nghi ngờ bị tấn công SYN Flood vào server web, biện pháp giảm thiểu ngay trên thiết bị biên là gì?",
    "a": "Kích hoạt SYN Cookies và giới hạn tốc độ (Rate Limiting) trên thiết bị biên/Firewall."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết lệnh kiểm tra bảng DHCP Snooping Binding trên Switch Cisco.",
    "a": "Lệnh: show ip dhcp snooping binding"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Viết lệnh bật Port Security giới hạn tối đa 2 MAC trên cổng Fa0/5.",
    "a": "interface fa0/5<br> switchport mode access<br> switchport port-security<br> switchport port-security maximum 2"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Nhân viên báo mạng chậm đột ngột và bảng ARP xuất hiện nhiều IP trỏ về cùng 1 MAC lạ. Nêu các bước cô lập và xử lý.",
    "a": "Tra bảng MAC trên Switch để tìm cổng Access chứa MAC lạ, cô lập/shutdown cổng đó, sau đó bật DHCP Snooping + DAI trên VLAN để ngăn tái diễn."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích vì sao cấu hình 'switchport trunk native vlan 999' giúp giảm rủi ro tấn công Double Tagging.",
    "a": "Đưa Native VLAN sang một VLAN riêng không dùng cho người dùng (ví dụ 999) khiến thẻ 802.1Q lớp ngoài không bị bóc nhầm vào VLAN mục tiêu của nạn nhân."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 12,
  "chapter": 2,
  "docTitle": "CRYPTOGRAPHY, HASHING, PKI, DIGITAL CERTIFICATE VÀ TLS",
  "desc": "Nền tảng mật mã học hiện đại đảm bảo tính bí mật, toàn vẹn và xác thực trên Internet.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Phân biệt rõ mã hóa đối xứng (Symmetric), bất đối xứng (Asymmetric) và hàm băm (Hashing).",
       "Hiểu cách PKI và Digital Certificate (X.509) xác thực danh tính máy chủ.",
       "Nắm vững vai trò của TLS 1.3 (RFC 8446) trong HTTPS."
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
       "<strong>Cơ chế</strong>",
       "<strong>Đặc điểm chính</strong>",
       "<strong>Thuật toán tiêu biểu</strong>",
       "<strong>Mục đích CIA</strong>"
      ],
      "rows": [
       [
        "Symmetric (Đối xứng)",
        "1 khóa chung để mã hóa & giải mã; rất nhanh",
        "AES-128 / AES-256, ChaCha20",
        "Confidentiality (mã hóa dữ liệu lớn)"
       ],
       [
        "Asymmetric (Bất đối xứng)",
        "Cặp khóa Public/Private; chậm hơn",
        "RSA (2048+), ECC / ECDHE",
        "Trao đổi khóa & Digital Signature"
       ],
       [
        "Hashing (Băm 1 chiều)",
        "Không giải mã ngược được; độ dài cố định",
        "SHA-256, SHA-384 (tránh MD5/SHA-1)",
        "Integrity (kiểm tra toàn vẹn)"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: PKI & TLS Handshake",
    "blocks": [
     {
      "t": "p",
      "html": "PKI (Public Key Infrastructure) sử dụng CA (Certificate Authority) đáng tin cậy để ký số lên Digital Certificate (chứa tên miền, Public Key của server, thời hạn và chữ ký của CA). Khi kết nối HTTPS, TLS Handshake kết hợp cả hai: dùng Asymmetric (ECDHE + chữ ký số) để xác thực máy chủ và thỏa thuận khóa phiên, sau đó dùng Symmetric (AES-GCM/ChaCha20) để mã hóa toàn bộ dữ liệu truyền tải với tốc độ cao."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  Client  --- ClientHello (TLS 1.3, Cipher, KeyShare) --->  Server\n  Client  <-- ServerHello + Certificate + Finished -------  Server\n  Client  --- Finished ---------------------------------->  Server\n  Client  <======== Dữ liệu mã hóa bằng AES-GCM =========>  Server",
      "label": "<strong>Hình 12.1: Quy trình bắt tay TLS 1.3 (1-RTT)</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Dùng cho HTTPS (web), IPsec/SSL VPN, SSH, ký số email (S/MIME) và xác thực 802.1X EAP-TLS. Doanh nghiệp lớn thường dựng Internal CA (Active Directory Certificate Services) để cấp phát chứng chỉ nội bộ tự động."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Kiểm tra mã băm SHA-256 của một tệp tin (Linux/macOS):\nsha256sum file.txt\n# Trên Windows PowerShell:\nGet-FileHash file.txt -Algorithm SHA256\n# Kiểm tra chứng chỉ TLS của một trang web bằng OpenSSL:\nopenssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -dates -issuer",
      "label": "<strong>Kiểm tra Hashing và chứng chỉ TLS thực tế</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Trình duyệt báo lỗi 'NET::ERR_CERT_DATE_INVALID' hoặc 'Your connection is not private'."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra ngày/giờ trên máy khách (lệch NTP) hoặc ngày hết hạn của chứng chỉ trên máy chủ web (gia hạn chứng chỉ mới qua CA / ACME)."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Loại bỏ hoàn toàn SSL 2.0/3.0, TLS 1.0/1.1 và hàm băm MD5/SHA-1. Ưu tiên TLS 1.2/1.3 với các bộ cipher hỗ trợ Forward Secrecy (ECDHE)."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Tại sao TLS không dùng hoàn toàn mã hóa bất đối xứng (RSA/ECC) cho toàn bộ dữ liệu?",
    "a": "Vì mã hóa bất đối xứng tốn nhiều CPU và chậm hơn nhiều lần so với mã hóa đối xứng (AES, ChaCha20)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Hàm băm (Hashing) khác mã hóa (Encryption) ở điểm cốt lõi nào?",
    "a": "Hashing là hàm một chiều có độ dài đầu ra cố định và không thể giải mã ngược; Encryption là hai chiều, có thể giải mã nếu có khóa."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Vai trò của Certificate Authority (CA) trong PKI là gì?",
    "a": "CA là tổ chức đáng tin cậy xác thực danh tính và ký số lên Digital Certificate để liên kết tên miền với Public Key của máy chủ."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Tại sao MD5 và SHA-1 không còn được coi là an toàn?",
    "a": "Vì MD5 và SHA-1 đã bị phát hiện lỗ hổng đụng độ (collision) nên không còn đảm bảo tính toàn vẹn đáng tin cậy."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Perfect Forward Secrecy (PFS) bảo vệ dữ liệu trong tình huống nào?",
    "a": "PFS bảo vệ các phiên truyền thông cũ không bị giải mã ngược ngay cả khi Private Key của máy chủ bị lộ sau này."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Bạn tải một bản vá phần mềm và so sánh SHA-256 thấy không khớp với trang chủ. Điều gì đang xảy ra?",
    "a": "Tệp tin có thể đã bị hỏng trong quá trình tải hoặc bị kẻ xấu sửa đổi độc hại — tuyệt đối không chạy tệp đó."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Trong cặp khóa Public/Private của Digital Signature, bên gửi dùng khóa nào để ký và bên nhận dùng khóa nào để xác minh?",
    "a": "Bên gửi ký bằng Private Key của mình; bên nhận xác minh bằng Public Key của bên gửi."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Khi trình duyệt truy cập HTTPS nội bộ nhưng báo 'Untrusted Root CA', cần làm gì trên các máy trạm doanh nghiệp?",
    "a": "Cài đặt chứng chỉ Root CA nội bộ vào Trusted Root Certification Authorities store của các máy trạm qua GPO hoặc MDM."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Chạy lệnh tạo hash SHA-256 cho một tệp thử nghiệm, sửa 1 ký tự trong tệp rồi băm lại để quan sát hiệu ứng tuyết lở (avalanche effect).",
    "a": "Linux: sha256sum file.txt (hoặc Windows PowerShell: Get-FileHash file.txt -Algorithm SHA256). Sau khi sửa 1 ký tự và chạy lại, chuỗi băm đầu ra thay đổi hoàn toàn."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Dùng OpenSSL hoặc trình duyệt kiểm tra Issuer và thời hạn (Not Before/Not After) của 1 chứng chỉ HTTPS.",
    "a": "openssl s_client -connect example.com:443 -servername example.com &lt;/dev/null 2&gt;/dev/null | openssl x509 -noout -dates -issuer"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Dịch vụ web lỗi bắt tay TLS trên các thiết bị cũ sau khi nâng cấp server lên TLS 1.3 only. Phân tích nguyên nhân và hướng cân bằng.",
    "a": "Nguyên nhân do thiết bị cũ không hỗ trợ TLS 1.3. Hướng xử lý là tạm thời hỗ trợ song song TLS 1.2 + TLS 1.3 (vẫn tắt SSL/TLS 1.0/1.1) và lên kế hoạch nâng cấp các thiết bị cũ."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích vai trò của cơ chế CRL và OCSP khi một Private Key của máy chủ bị lộ trước ngày hết hạn.",
    "a": "CRL (Certificate Revocation List) và OCSP (Online Certificate Status Protocol) giúp thông báo cho trình duyệt/client biết chứng chỉ đã bị thu hồi trước hạn để ngừng tin tưởng."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 13,
  "chapter": 2,
  "docTitle": "FIREWALL: STATELESS, STATEFUL, NGFW VÀ CÁCH HOẠT ĐỘNG",
  "desc": "So sánh các thế hệ tường lửa từ lọc gói đơn giản đến kiểm tra sâu ứng dụng (DPI).",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Phân biệt chính xác Stateless Firewall, Stateful Firewall và Next-Generation Firewall (NGFW).",
       "Hiểu cách State Table hoạt động và quy tắc xử lý lưu lượng trả về."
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
       "<strong>Loại Firewall</strong>",
       "<strong>Tầng kiểm tra</strong>",
       "<strong>Đặc điểm cốt lõi</strong>"
      ],
      "rows": [
       [
        "Stateless (Packet Filter)",
        "Layer 3/4",
        "Xét từng gói độc lập theo IP/Port, không nhớ trạng thái phiên -> phải mở chiều về thủ công"
       ],
       [
        "Stateful Firewall",
        "Layer 3/4 (+ State)",
        "Duy trì State Table theo dõi phiên TCP/UDP; tự động cho phép gói phản hồi thuộc phiên hợp lệ"
       ],
       [
        "NGFW (Next-Gen Firewall)",
        "Layer 3–7",
        "Tích hợp Stateful + nhận diện ứng dụng (App-ID), người dùng (User-ID), IPS, URL Filtering, SSL Inspection"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: State Table & Vùng mạng (Zones)",
    "blocks": [
     {
      "t": "p",
      "html": "Firewall hiện đại nhóm các giao diện mạng thành Security Zones: Inside/Trust (LAN nội bộ), Outside/Untrust (Internet) và DMZ (vùng máy chủ công khai). Lưu lượng từ Trust ra Untrust thường được cho phép có kiểm soát; chiều ngược lại bị chặn mặc định (Implicit Deny), trừ các gói phản hồi đã nằm trong State Table."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [LAN / Trust] ---(1. SYN)---> [ Stateful Firewall ] ---(Ghi State Table)---> [Internet / Untrust]\n  [LAN / Trust] <--(Cho qua)--- [ Khớp phiên hợp lệ ] <---(2. SYN-ACK)-------- [Internet / Untrust]",
      "label": "<strong>Hình 13.1: Cơ chế theo dõi trạng thái phiên trên Stateful Firewall</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Trong doanh nghiệp, NGFW được triển khai theo cặp HA (Active/Passive) ở biên mạng và giữa các vùng trọng yếu (Data Center / Core) để kiểm soát ứng dụng (chặn file độc hại, kiểm soát truy cập SaaS) thay vì chỉ nhìn số port."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Xem trạng thái tường lửa cục bộ (Windows / Linux):\n# Linux (ufw):\nsudo ufw status verbose\n# Windows PowerShell:\nGet-NetFirewallProfile | Select-Object Name, Enabled",
      "label": "<strong>Kiểm tra trạng thái Firewall cục bộ trên máy trạm/máy chủ</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Mở port TCP 443 trên Firewall biên rồi nhưng kết nối từ Internet vào web server ở DMZ vẫn bị drop."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra: (1) Định tuyến bất đối xứng (Asymmetric Routing) làm gói đi qua Firewall nhưng gói về đi đường khác không có trong State Table; (2) Sai Zone hoặc NAT rule."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "NGFW chỉ phát huy tối đa khi áp dụng SSL/TLS Inspection (cho các luồng được phép theo chính sách pháp lý) vì đa số mã độc hiện nay đều ẩn trong lưu lượng HTTPS."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt Stateless Firewall và Stateful Firewall.",
    "a": "Stateless xét từng gói độc lập theo IP/Port và không nhớ phiên (phải mở chiều về thủ công). Stateful duy trì State Table theo dõi phiên TCP/UDP và tự động cho phép gói phản hồi hợp lệ."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "State Table trên Firewall lưu những thông tin cơ bản nào của một phiên?",
    "a": "Lưu các trường: Source IP/Port, Destination IP/Port, Protocol và trạng thái phiên (TCP State/Sequence)."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "NGFW bổ sung những tính năng nào so với Stateful Firewall truyền thống?",
    "a": "NGFW bổ sung nhận diện ứng dụng (App-ID), nhận diện người dùng (User-ID), IPS, URL Filtering, DPI và SSL/TLS Inspection."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Quy tắc 'Implicit Deny' ở cuối chính sách Firewall có ý nghĩa gì?",
    "a": "Mọi lưu lượng không khớp rõ ràng với bất kỳ rule Allow nào phía trên đều bị chặn mặc định ở cuối chính sách."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Tại sao Firewall thường phải đặt theo cặp High Availability (HA)?",
    "a": "Để loại bỏ điểm lỗi đơn (Single Point of Failure), đảm bảo mạng vẫn hoạt động khi một thiết bị Firewall gặp sự cố."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Khi người dùng nội bộ mở HTTPS ra ngoài qua Stateful Firewall, quản trị viên có cần viết thêm rule inbound TCP 443 từ Internet vào không?",
    "a": "Không cần, vì gói phản hồi từ máy chủ bên ngoài sẽ khớp với phiên đã lưu trong State Table."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Nếu một ứng dụng độc hại dùng cổng TCP 443 để gửi dữ liệu ra ngoài (C2), loại Firewall nào phát hiện tốt hơn: Stateless hay NGFW?",
    "a": "NGFW phát hiện tốt hơn nhờ cơ chế nhận diện ứng dụng (App-ID) và kiểm tra sâu gói tin (DPI) thay vì chỉ nhìn số cổng."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Định tuyến bất đối xứng (Asymmetric Routing) gây vấn đề gì cho Stateful Firewall?",
    "a": "Gói đi qua Firewall nhưng gói về đi đường khác (hoặc ngược lại) làm Firewall không thấy đủ quá trình bắt tay nên sẽ drop gói tin."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Kiểm tra trạng thái Firewall trên Windows/Linux của bạn và liệt kê 1 rule inbound đang bật.",
    "a": "Linux: sudo ufw status verbose. Windows PowerShell: Get-NetFirewallProfile | Select-Object Name, Enabled và Get-NetFirewallRule -Direction Inbound -Enabled True | Select-Object -First 1 Name."
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Vẽ sơ đồ logic 3 vùng (Trust, DMZ, Untrust) gắn với một Firewall trung tâm.",
    "a": "[Untrust/Internet] --- [Firewall] --- [DMZ (Web/Mail)]<br>                            |<br>                    [Trust/LAN (Users/DB)]"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Server web ở DMZ ping được Internet nhưng khách ngoài không vào được port 80 dù đã tạo policy. Nêu 2 nguyên nhân hay gặp.",
    "a": "Hai nguyên nhân thường gặp: (1) Sai cấu hình NAT/Port Forwarding (DNAT) từ IP Public vào IP Private của Web Server; (2) Sai Security Zone hoặc định tuyến bất đối xứng."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Phân tích ưu và nhược điểm khi bật tính năng SSL/TLS Inspection trên NGFW doanh nghiệp.",
    "a": "Ưu điểm: nhìn thấy mã độc hoặc rò rỉ dữ liệu ẩn trong lưu lượng HTTPS. Nhược điểm: tốn CPU/tăng độ trễ, phải triển khai Root CA nội bộ lên máy trạm và cần cân nhắc quyền riêng tư/pháp lý."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 14,
  "chapter": 2,
  "docTitle": "ACL, FIREWALL RULES, NAT VÀ KIỂM SOÁT TRUY CẬP",
  "desc": "Nguyên lý xử lý top-down, cấu hình Standard/Extended ACL trên Cisco IOS và tích hợp với NAT.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu quy tắc xử lý tuần tự từ trên xuống dưới (Top-Down, First Match) và Implicit Deny của ACL.",
       "Phân biệt Standard ACL (1–99) và Extended ACL (100–199) cùng vị trí đặt chuẩn.",
       "Viết đúng cú pháp Extended ACL và hiểu thứ tự xử lý với NAT."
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
      "html": "ACL (Access Control List) là danh sách tuần tự các điều kiện permit/deny dùng để lọc gói tin (traffic filtering) hoặc xác định lưu lượng (cho NAT/VPN/QoS). Mọi ACL đều kết thúc bằng một dòng ẩn 'deny any any' (Implicit Deny)."
     },
     {
      "t": "table",
      "headers": [
       "<strong>Loại ACL</strong>",
       "<strong>Số thứ tự</strong>",
       "<strong>Tiêu chí lọc</strong>",
       "<strong>Vị trí đặt chuẩn (Cisco Best Practice)</strong>"
      ],
      "rows": [
       [
        "Standard ACL",
        "1–99 (hoặc tên)",
        "Chỉ lọc theo Source IP",
        "Đặt gần ĐÍCH (Destination) để tránh chặn nhầm"
       ],
       [
        "Extended ACL",
        "100–199 (hoặc tên)",
        "Source IP, Dest IP, Protocol, Port",
        "Đặt gần NGUỒN (Source) để chặn sớm lưu lượng rác"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Thứ tự khớp & Wildcard Mask",
    "blocks": [
     {
      "t": "p",
      "html": "ACL duyệt từ dòng đầu tiên đến cuối cùng và DỪNG NGAY ở dòng khớp đầu tiên (First Match). Vì vậy luôn đặt các rule cụ thể (specific) lên trên và rule tổng quát (general) xuống dưới. Wildcard Mask ngược với Subnet Mask: bit 0 = phải khớp chính xác, bit 1 = bỏ qua (any)."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [VLAN Guest: 192.168.50.0/24] ---> [Router (inbound ACL gần nguồn)] ---> [VLAN Servers: 10.0.10.0/24]\n  Rule 10: permit tcp 192.168.50.0 0.0.0.255 host 10.0.10.10 eq 443\n  Rule 20: deny   ip  192.168.50.0 0.0.0.255 10.0.10.0 0.0.0.255\n  Rule 30: permit ip  any any",
      "label": "<strong>Hình 14.1: Áp dụng Extended ACL theo hướng inbound gần nguồn</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Trong thực tế, kỹ sư luôn ưu tiên Named ACL (dễ chèn/sửa từng dòng theo sequence number) và tuân thủ quy tắc đặt mô tả (remark) rõ ràng cho mọi rule Firewall/ACL để dễ kiểm toán (audit)."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "R1(config)# ip access-list extended GUEST-FILTER\nR1(config-ext-nacl)# remark Cho phep Guest vao Web Server HTTPS\nR1(config-ext-nacl)# permit tcp 192.168.50.0 0.0.0.255 host 10.0.10.10 eq 443\nR1(config-ext-nacl)# remark Chan Guest vao toan bo mang noi bo khac\nR1(config-ext-nacl)# deny ip 192.168.50.0 0.0.0.255 10.0.0.0 0.255.255.255\nR1(config-ext-nacl)# permit ip any any\nR1(config)# interface gi0/0.50\nR1(config-subif)# ip access-group GUEST-FILTER in",
      "label": "<strong>Cấu hình Named Extended ACL trên Cisco IOS</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Sau khi áp dụng ACL lên cổng Gi0/0.50, không một máy nào trong VLAN 50 truy cập được Internet dù đã có rule chặn nội bộ."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Quên dòng 'permit ip any any' ở cuối nên toàn bộ lưu lượng còn lại bị dòng ẩn 'deny ip any any' chặn hết. Bổ sung 'permit ip any any' ở cuối ACL."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Rà soát định kỳ các rule 'any any' dư thừa và xóa các rule không còn hit count ('show access-lists') để tránh phình to bề mặt tấn công (Firewall Rule Bloat)."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Tại sao Standard ACL được khuyến cáo đặt gần đích, còn Extended ACL đặt gần nguồn?",
    "a": "Standard ACL chỉ lọc theo Source IP nên nếu đặt gần nguồn sẽ chặn nhầm mọi đích khác. Extended ACL lọc chi tiết cả đích/port nên đặt gần nguồn để chặn sớm lưu lượng rác."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Giải thích cơ chế 'First Match' và 'Implicit Deny' của ACL.",
    "a": "First Match: duyệt tuần tự từ trên xuống dưới và dừng ngay ở dòng khớp đầu tiên. Implicit Deny: dòng ẩn 'deny any any' ở cuối chặn mọi gói tin không khớp rule phía trên."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Chuyển đổi Subnet Mask 255.255.255.224 (/27) sang Wildcard Mask.",
    "a": "255.255.255.255 − 255.255.255.224 = 0.0.0.31"
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Lợi ích của Named ACL so với Numbered ACL là gì?",
    "a": "Dễ đọc ý nghĩa qua tên, hỗ trợ ghi chú (remark) và cho phép chèn/xóa từng dòng theo số thứ tự (sequence number)."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Một interface trên Router có thể áp dụng tối đa bao nhiêu ACL IPv4 theo mỗi hướng?",
    "a": "Tối đa 1 ACL cho mỗi giao thức trên mỗi hướng (1 inbound và 1 outbound)."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Viết 1 dòng Extended ACL chặn máy 192.168.10.20 truy cập Telnet (TCP 23) đến mọi máy chủ.",
    "a": "deny tcp host 192.168.10.20 any eq 23"
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Nếu đặt dòng 'permit ip any any' lên DÒNG ĐẦU TIÊN của ACL thì điều gì xảy ra?",
    "a": "Mọi gói tin đều khớp ngay dòng đầu tiên và được cho qua, làm vô hiệu hóa hoàn toàn tất cả các rule phía sau."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Tại sao từ khóa 'host' tương đương với wildcard mask 0.0.0.0?",
    "a": "Vì bit 0 trong wildcard mask yêu cầu khớp chính xác tuyệt đối; 0.0.0.0 nghĩa là phải khớp đúng cả 32 bit của một địa chỉ IP duy nhất."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết lệnh áp dụng ACL 'STAFF-IN' lên cổng Gi0/1 theo hướng vào (inbound).",
    "a": "interface gi0/1<br> ip access-group STAFF-IN in"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Dùng lệnh nào trên Cisco IOS để xem số lượng gói tin khớp từng dòng rule (hit count)?",
    "a": "Lệnh: show access-lists"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Một rule chặn mới thêm vào cuối Named ACL không có tác dụng. Giải thích nguyên nhân và cách chèn lại.",
    "a": "Do rule mới nằm sau một dòng permit/deny tổng quát (như permit ip any any) nên không bao giờ được duyệt tới. Khắc phục bằng cách chèn lại với số sequence nhỏ hơn dòng tổng quát đó."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Khi kết hợp NAT inside-&gt;outside và ACL inbound trên cùng interface inside, gói tin được kiểm tra bởi ACL trước hay dịch NAT trước?",
    "a": "Theo thứ tự xử lý của Cisco IOS, gói tin từ inside đi ra outside sẽ được kiểm tra bởi inbound ACL TRƯỚC, sau đó mới thực hiện dịch NAT."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 15,
  "chapter": 2,
  "docTitle": "VPN, IPsec, IKE, SITE-TO-SITE VPN VÀ REMOTE ACCESS VPN",
  "desc": "Xây dựng đường hầm mã hóa an toàn trên hạ tầng mạng công cộng Internet.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Phân biệt rõ Site-to-Site VPN và Remote Access VPN.",
       "Hiểu kiến trúc bộ giao thức IPsec (ESP, AH, IKEv2) và hai chế độ Tunnel vs Transport Mode."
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
      "html": "VPN (Virtual Private Network) tạo ra một đường hầm logic được mã hóa (encrypted tunnel) đi xuyên qua hạ tầng công cộng không tin cậy (Internet) nhằm đảm bảo Bí mật (Confidentiality), Toàn vẹn (Integrity) và Xác thực (Authentication). Site-to-Site VPN nối hai văn phòng cố định qua Gateway/Firewall; Remote Access VPN cho phép nhân viên làm việc từ xa (WFH) kết nối vào mạng nội bộ qua phần mềm client (IPsec hoặc SSL/TLS VPN)."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: IKEv2 & IPsec ESP",
    "blocks": [
     {
      "t": "table",
      "headers": [
       "<strong>Thành phần</strong>",
       "<strong>Vai trò</strong>",
       "<strong>Đặc điểm kỹ thuật</strong>"
      ],
      "rows": [
       [
        "IKEv2 (UDP 500 / 4500)",
        "Đàm phán khóa & chính sách (Control Plane)",
        "Thay thế IKEv1; nhanh hơn, hỗ trợ NAT-T (UDP 4500)"
       ],
       [
        "ESP (IP Protocol 50)",
        "Bảo vệ dữ liệu (Data Plane)",
        "Mã hóa + Xác thực + Chống phát lại (Anti-Replay)"
       ],
       [
        "AH (IP Protocol 51)",
        "Bảo vệ dữ liệu (ít dùng)",
        "Chỉ xác thực toàn vẹn, KHÔNG mã hóa payload"
       ],
       [
        "Tunnel Mode",
        "Đóng gói toàn bộ IP packet gốc",
        "Dùng cho Site-to-Site VPN giữa 2 Gateway"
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
      "code": "  [HQ: 10.1.0.0/16]--[FW-HQ] ===( IKEv2 + IPsec ESP Tunnel )=== [FW-BR]--[Branch: 10.2.0.0/16]\n                                   (Public Internet)",
      "label": "<strong>Hình 15.1: Đường hầm Site-to-Site IPsec VPN (Tunnel Mode)</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Dùng IKEv2 + AES-256-GCM/SHA-256 kết hợp DH Group 14/19/20 (tránh tuyệt đối DES, 3DES, MD5, SHA-1, DH Group 1/2/5). Với Remote Access VPN, luôn bắt buộc xác thực đa yếu tố (MFA)."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Các bước kiểm tra đường hầm IPsec trên Cisco IOS:\nR1# show crypto ikev2 sa\nR1# show crypto ipsec sa\nR1# show crypto session",
      "label": "<strong>Các lệnh giám sát trạng thái IPsec VPN trên Cisco IOS</strong>"
     },
     {
      "t": "p",
      "html": "<strong>Kết quả mong đợi: </strong>IKEv2 SA ở trạng thái READY; IPsec SA hiển thị bộ đếm packets encaps/decaps tăng dần khi ping giữa hai mạng LAN."
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Đường hầm Site-to-Site VPN không lên (Phase 1 / IKEv2 SA không thiết lập)."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra: (1) Hai đầu có thông tới IP Public và mở UDP 500/4500 không; (2) Pre-Shared Key (PSK) hoặc chứng chỉ có khớp không; (3) Chính sách mã hóa (Encryption, Hash, DH Group) và Interesting Traffic ACL hai đầu có đối xứng nhau không."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Với Remote Access VPN, bật Split Tunneling hay Full Tunneling cần cân nhắc: Full Tunnel giúp mọi lưu lượng Internet của nhân viên đi qua Firewall công ty để kiểm tra mã độc, nhưng tốn băng thông trụ sở."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt Site-to-Site VPN và Remote Access VPN.",
    "a": "Site-to-Site VPN nối hai mạng văn phòng cố định qua Gateway/Firewall. Remote Access VPN cho phép người dùng lẻ làm việc từ xa kết nối vào mạng nội bộ qua phần mềm client."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Vì sao ESP được sử dụng phổ biến hơn AH trong IPsec?",
    "a": "Vì ESP (IP Protocol 50) vừa mã hóa dữ liệu vừa xác thực/chống phát lại, còn AH (IP Protocol 51) chỉ xác thực toàn vẹn mà không mã hóa payload."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Giao thức IKEv2 sử dụng cổng UDP nào (kể cả khi đi qua NAT)?",
    "a": "UDP 500 (thông thường) và UDP 4500 (khi đi qua thiết bị NAT — NAT-T)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Phân biệt Tunnel Mode và Transport Mode của IPsec.",
    "a": "Tunnel Mode đóng gói và mã hóa toàn bộ gói IP gốc kèm IP header mới (dùng cho Site-to-Site). Transport Mode chỉ bảo vệ phần payload, giữ nguyên IP header gốc."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Nêu 3 thuật toán cũ/yếu cần tránh khi cấu hình IPsec VPN.",
    "a": "Tránh sử dụng DES, 3DES, MD5 (hoặc SHA-1, DH Group 1/2/5)."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một công ty muốn 200 nhân viên làm việc tại nhà truy cập ERP nội bộ an toàn. Nên dùng loại VPN nào và kết hợp biện pháp xác thực gì?",
    "a": "Dùng Remote Access VPN (SSL/TLS hoặc IPsec) kết hợp bắt buộc xác thực đa yếu tố (MFA)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Khi kiểm tra IPsec VPN thấy encaps tăng nhưng decaps = 0, điều đó gợi ý vấn đề ở chiều nào?",
    "a": "Chiều gửi đi đã được đóng gói mã hóa, nhưng lưu lượng chiều về bị drop/chặn trên đường truyền hoặc sai ACL/routing ở đầu bên kia."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Nếu Firewall chặn IP Protocol 50 (ESP) và UDP 4500, IPsec VPN có hoạt động được không?",
    "a": "Không, vì lưu lượng dữ liệu đã mã hóa sẽ bị chặn không đi qua được."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Nêu 2 lệnh kiểm tra trạng thái IKEv2 SA và IPsec SA trên Cisco IOS.",
    "a": "show crypto ikev2 sa<br>show crypto ipsec sa"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Đề xuất một bộ tham số IPsec hiện đại an toàn (Encryption, Integrity, DH Group).",
    "a": "Encryption: AES-256-GCM; Integrity/PRF: SHA-256; DH Group: 19 hoặc 20 (tối thiểu Group 14)."
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "VPN báo UP nhưng không ping được máy bên kia chi nhánh. Nêu 2 nguyên nhân hay gặp (liên quan NAT Exemption hoặc ACL).",
    "a": "Hai nguyên nhân hay gặp: (1) Thiếu NAT Exemption (No-NAT) khiến lưu lượng VPN bị dịch sang IP Public; (2) ACL/Firewall policy hai đầu chưa mở hoặc Interesting Traffic ACL không đối xứng."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Phân tích ưu/nhược điểm của Full Tunnel so với Split Tunnel đối với bảo mật thiết bị đầu cuối.",
    "a": "Full Tunnel đưa toàn bộ traffic Internet của nhân viên qua NGFW công ty để kiểm tra mã độc (an toàn hơn) nhưng tốn băng thông trụ sở và tăng độ trễ. Split Tunnel tiết kiệm băng thông nhưng lưu lượng Internet đi thẳng ra ngoài không qua lớp bảo mật trung tâm."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 16,
  "chapter": 2,
  "docTitle": "IDS/IPS, NIDS/NIPS, SURICATA VÀ SNORT",
  "desc": "Phát hiện và ngăn chặn xâm nhập mạng theo chữ ký (Signature) và hành vi bất thường (Anomaly).",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Phân biệt rõ IDS (phát hiện thụ động) và IPS (ngăn chặn chủ động inline).",
       "Hiểu cấu trúc rule cơ bản của Suricata/Snort và cách triển khai cảm biến NIDS qua cổng SPAN/Mirror."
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
       "<strong>Tiêu chí</strong>",
       "<strong>IDS (Intrusion Detection System)</strong>",
       "<strong>IPS (Intrusion Prevention System)</strong>"
      ],
      "rows": [
       [
        "Vị trí triển khai",
        "Out-of-band (nhận bản sao traffic qua SPAN/TAP)",
        "Inline (nằm trực tiếp trên đường đi gói tin)"
       ],
       [
        "Hành động",
        "Phát hiện và gửi cảnh báo (Alert)",
        "Chủ động chặn/hủy gói tin độc hại (Drop/Reset)"
       ],
       [
        "Rủi ro vận hành",
        "Không làm gián đoạn mạng nếu cảm biến lỗi",
        "Có thể gây gián đoạn/chặn nhầm (False Positive) nếu đặt sai"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: Signature vs Anomaly & Snort/Suricata",
    "blocks": [
     {
      "t": "p",
      "html": "Hai phương pháp phát hiện chính: Signature-based (so khớp mẫu tấn công đã biết — chính xác cao nhưng không bắt được zero-day chưa có rule) và Anomaly-based (so sánh với hành vi nền baseline — bắt được bất thường mới nhưng dễ báo giả False Positive). Snort và Suricata là hai engine NIDS/NIPS mã nguồn mở phổ biến nhất (Suricata hỗ trợ đa luồng multi-threading tối ưu cho mạng tốc độ cao)."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [Switch Core] ===(SPAN / Mirror Port)===> [ NIDS Sensor (Suricata / Snort) ] ---> [ SIEM ]\n  (Inline IPS nằm nối tiếp: [Router] --- [NIPS] --- [Core Switch])",
      "label": "<strong>Hình 16.1: Vị trí triển khai NIDS thụ động (SPAN) và NIPS chủ động (Inline)</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Doanh nghiệp thường vận hành chế độ 'Detection/Alert only' trước khi bật 'Block/Drop' (tuning rule để giảm False Positive). Cảnh báo được đẩy về SIEM để đội ngũ SOC phân tích."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Ví dụ cú pháp 1 rule cảnh báo ICMP Echo Request (chỉ mang tính học thuật phòng thủ):\nalert icmp any any -> $HOME_NET any (msg:\"ICMP Ping Detected\"; itype:8; sid:1000001; rev:1;)\n\n# Kiểm tra cú pháp file cấu hình Suricata:\nsuricata -T -c /etc/suricata/suricata.yaml",
      "label": "<strong>Cấu trúc rule phòng thủ cơ bản và lệnh kiểm tra Suricata</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Cảm biến NIDS đặt ở cổng SPAN không ghi nhận bất kỳ cảnh báo nào dù lưu lượng mạng rất lớn."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra: (1) Cấu hình SPAN/Mirror trên Switch đã trỏ đúng source/destination port chưa; (2) Giao diện mạng trên sensor đã bật chế độ Promiscuous mode chưa; (3) Biến HOME_NET trong file cấu hình có khớp subnet nội bộ không."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Khi gặp tình huống True Positive (tấn công thật), cần đối chiếu log Firewall và PCAP để xác nhận trước khi cách ly máy trạm. Giảm False Positive (báo động giả) bằng cách cập nhật và tinh chỉnh bộ luật thường xuyên."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Phân biệt IDS và IPS về vị trí triển khai và hành động.",
    "a": "IDS đặt out-of-band (qua SPAN/TAP) và chỉ phát hiện/gửi cảnh báo. IPS đặt inline trên đường đi gói tin và chủ động chặn/hủy gói tin độc hại."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Phân biệt Signature-based và Anomaly-based detection.",
    "a": "Signature-based so khớp theo mẫu tấn công đã biết (chính xác cao, khó bắt zero-day). Anomaly-based so với hành vi nền baseline (phát hiện được bất thường mới nhưng dễ báo giả False Positive)."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Phân biệt True Positive, False Positive, True Negative và False Negative.",
    "a": "True Positive: tấn công thật và có cảnh báo. False Positive: lưu lượng sạch nhưng báo nhầm là tấn công. True Negative: lưu lượng sạch và không cảnh báo. False Negative: có tấn công thật nhưng bỏ sót không cảnh báo."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Điểm mạnh chính của Suricata so với Snort 2 truyền thống là gì?",
    "a": "Suricata hỗ trợ đa luồng (multi-threading) giúp tận dụng tốt CPU đa nhân cho mạng tốc độ cao."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Cổng SPAN/Mirror trên Switch có vai trò gì đối với NIDS?",
    "a": "Sao chép bản sao lưu lượng mạng sang cổng cắm cảm biến NIDS mà không làm gián đoạn luồng dữ liệu chính."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Một doanh nghiệp mới triển khai hệ thống IDS/IPS nhưng sợ chặn nhầm giao dịch của khách hàng. Nên chạy chế độ nào trước?",
    "a": "Chạy chế độ Alert-only (IDS mode) để theo dõi và tinh chỉnh (tuning) giảm False Positive trước khi bật chặn trực tiếp (IPS mode)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Tại sao NIDS không thể đọc được nội dung bên trong gói HTTPS nếu không có SSL Inspection?",
    "a": "Vì toàn bộ payload HTTP bên trong kết nối HTTPS đã được mã hóa bởi TLS."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Cho 1 cảnh báo IPS liên tục báo lỗi trên một ứng dụng kế toán hợp lệ (False Positive). Bạn nên làm gì?",
    "a": "Xác minh kỹ đây đúng là lưu lượng hợp lệ rồi tạo ngoại lệ hẹp (suppress/tuning) theo đúng IP và signature ID cụ thể, không tắt cả module IPS."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết 1 rule Suricata/Snort mức khái niệm cảnh báo gói ICMP ping tới $HOME_NET.",
    "a": "alert icmp any any -&gt; $HOME_NET any (msg:\"ICMP Ping Detected\"; itype:8; sid:1000001; rev:1;)"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Nêu lệnh kiểm tra tính hợp lệ của file cấu hình Suricata trước khi chạy dịch vụ.",
    "a": "suricata -T -c /etc/suricata/suricata.yaml"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Sau khi bật IPS inline, tốc độ mạng toàn công ty bị suy giảm mạnh. Nguyên nhân phần cứng/cấu hình nào cần kiểm tra?",
    "a": "Kiểm tra tải CPU/RAM của thiết bị IPS (thiếu năng lực xử lý thông lượng), bộ luật quá nặng hoặc cấu hình sai số luồng/chế độ kiểm tra sâu."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Giải thích vì sao một giải pháp Network TAP vật lý đáng tin cậy hơn cổng SPAN trên Switch đối với lưu lượng băng thông cao.",
    "a": "Network TAP sao chép ở lớp vật lý không phụ thuộc CPU của Switch nên không bị drop gói khi Switch quá tải như cổng SPAN."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 17,
  "chapter": 2,
  "docTitle": "AAA, RADIUS, TACACS+, 802.1X VÀ NAC",
  "desc": "Kiểm soát danh tính người dùng, quản trị thiết bị tập trung và xác thực truy cập cổng mạng.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu 3 thành phần của mô hình AAA (Authentication, Authorization, Accounting).",
       "Phân biệt rõ RADIUS và TACACS+ cùng trường hợp áp dụng.",
       "Hiểu cơ chế xác thực cổng IEEE 802.1X và vai trò của NAC (Network Access Control)."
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
      "html": "AAA là khung quản lý truy cập: Authentication (Xác thực — bạn là ai?), Authorization (Phân quyền — bạn được làm gì?) và Accounting (Ghi nhật ký — bạn đã làm gì và khi nào?)."
     },
     {
      "t": "table",
      "headers": [
       "<strong>Tiêu chí</strong>",
       "<strong>RADIUS (RFC 2865/2866)</strong>",
       "<strong>TACACS+ (RFC 8907)</strong>"
      ],
      "rows": [
       [
        "Giao thức / Port",
        "UDP 1812 (Auth) / 1813 (Acct)",
        "TCP 49"
       ],
       [
        "Mã hóa",
        "Chỉ mã hóa phần mật khẩu",
        "Mã hóa toàn bộ thân gói (body)"
       ],
       [
        "Phân quyền & Tách biệt",
        "Gộp Authentication & Authorization",
        "Tách riêng A-A-A, kiểm soát tới từng lệnh CLI"
       ],
       [
        "Ứng dụng chính",
        "Xác thực Wi-Fi/VPN/802.1X người dùng",
        "Quản trị thiết bị mạng (Router, Switch, Firewall)"
       ]
      ]
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: IEEE 802.1X & NAC",
    "blocks": [
     {
      "t": "p",
      "html": "IEEE 802.1X kiểm soát truy cập cổng (có dây/Wi-Fi) gồm 3 thực thể: Supplicant (máy trạm/PC), Authenticator (Switch/Access Point) và Authentication Server (RADIUS/ISE/ClearPass). Trước khi xác thực thành công, Switch chỉ cho phép gói tin EAP đi qua. Sau khi xác thực, NAC có thể kiểm tra tình trạng tuân thủ (Posture Check: bản vá, antivirus) rồi tự động đẩy máy vào đúng VLAN (nhân viên, khách hoặc cách ly quarantine)."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "  [ PC (Supplicant) ] ---EAPoL---> [ Switch (Authenticator) ] ---RADIUS (1812)---> [ ISE / NPS / RADIUS ]",
      "label": "<strong>Hình 17.1: Luồng xác thực cổng IEEE 802.1X</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Doanh nghiệp dùng TACACS+ để phân quyền quản trị thiết bị (ví dụ: Junior chỉ gõ 'show', Senior được vào 'conf t') và ghi lại mọi lệnh đã chạy; dùng RADIUS + 802.1X/NAC cho toàn bộ Wi-Fi và cổng LAN văn phòng."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Kích hoạt AAA cơ bản với fallback local trên Cisco IOS:\nR1(config)# aaa new-model\nR1(config)# username admin privilege 15 secret MatKhauManh@2026\nR1(config)# aaa authentication login default group tacacs+ local\nR1(config)# aaa accounting exec default start-stop group tacacs+",
      "label": "<strong>Cấu hình khung AAA cơ bản (kèm dự phòng local) trên Cisco IOS</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Quản trị viên mất quyền đăng nhập SSH vào Switch khi máy chủ TACACS+ gặp sự cố."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Kiểm tra cấu hình 'aaa authentication login' xem có từ khóa 'local' ở cuối để tự động chuyển về tài khoản dự phòng local khi máy chủ TACACS+ không phản hồi hay không."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Luôn bảo vệ shared secret mạnh giữa Switch/Router và máy chủ RADIUS/TACACS+, đồng thời sử dụng chứng chỉ máy/người dùng (EAP-TLS) thay vì mật khẩu yếu."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Giải thích ngắn gọn 3 chữ A trong AAA.",
    "a": "Authentication (Xác thực: bạn là ai), Authorization (Phân quyền: bạn được làm gì), Accounting (Ghi nhật ký: bạn đã làm gì và khi nào)."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Nêu 3 điểm khác biệt chính giữa RADIUS và TACACS+.",
    "a": "RADIUS dùng UDP 1812/1813, chỉ mã hóa mật khẩu và gộp Authentication + Authorization. TACACS+ dùng TCP 49, mã hóa toàn bộ thân gói và tách riêng cả 3 thành phần A-A-A."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Kể tên 3 thành phần trong kiến trúc IEEE 802.1X.",
    "a": "Supplicant (máy trạm/PC), Authenticator (Switch/AP) và Authentication Server (RADIUS/ISE/ClearPass)."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Tại sao nên ưu tiên TACACS+ cho quản trị thiết bị mạng?",
    "a": "Vì TACACS+ mã hóa toàn bộ thân gói và hỗ trợ phân quyền, ghi log chi tiết đến từng câu lệnh CLI."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "NAC (Network Access Control) bổ sung giá trị gì ngoài xác thực 802.1X cơ bản?",
    "a": "Kiểm tra tình trạng tuân thủ (Posture Check: bản vá, antivirus) và tự động gán VLAN động (nhân viên, khách, cách ly)."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Bạn muốn dùng 1 tài khoản Active Directory duy nhất cho 500 nhân viên đăng nhập Wi-Fi doanh nghiệp. Nên chọn RADIUS hay TACACS+?",
    "a": "Chọn RADIUS (kết hợp 802.1X)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Trong lệnh 'aaa authentication login default group tacacs+ local', khi nào tài khoản 'local' được sử dụng?",
    "a": "Chỉ được sử dụng làm phương án dự phòng khi không thể liên lạc được với máy chủ TACACS+."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Một máy in văn phòng không hỗ trợ 802.1X cắm vào cổng Switch bật NAC thì xử lý bằng cơ chế nào?",
    "a": "Sử dụng cơ chế MAB (MAC Authentication Bypass)."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết lệnh bật AAA mới và tạo 1 tài khoản admin dự phòng (mã hóa secret) trên Cisco IOS.",
    "a": "aaa new-model<br>username admin privilege 15 secret MatKhauManh@2026"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Viết lệnh cấu hình ghi nhật ký (accounting) các phiên exec qua TACACS+.",
    "a": "aaa accounting exec default start-stop group tacacs+"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "PC cắm vào cổng 802.1X báo lỗi xác thực liên tục. Nêu 2 điểm cần kiểm tra đầu tiên trên Switch và RADIUS.",
    "a": "Kiểm tra shared secret giữa Switch và máy chủ RADIUS có khớp nhau không, và kiểm tra chứng chỉ/tài khoản trên Supplicant (cũng như dịch vụ RADIUS/NPS đang chạy)."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Vì sao không nên dùng chung 1 tài khoản 'admin' cho tất cả kỹ sư trong đội vận hành mạng?",
    "a": "Dùng chung làm mất tính giải trình (Accountability) — khi xảy ra lỗi cấu hình hoặc xâm nhập sẽ không truy được chính xác ai đã thực hiện lệnh đó."
   }
  ],
  "answerMode": "individual"
 },
 {
  "id": 18,
  "chapter": 2,
  "docTitle": "NETWORK SEGMENTATION, DMZ, ZERO TRUST VÀ NETWORK HARDENING",
  "desc": "Thiết kế phân đoạn mạng an toàn, cách ly máy chủ công khai và áp dụng tư duy Zero Trust.",
  "sections": [
   {
    "num": "01",
    "docHeading": "Mục tiêu bài học",
    "blocks": [
     {
      "t": "ul",
      "items": [
       "Hiểu nguyên lý Network Segmentation và Micro-segmentation để ngăn chặn di chuyển ngang (Lateral Movement).",
       "Thiết kế đúng vùng DMZ (Demilitarized Zone) cho các dịch vụ công khai.",
       "Nắm vững các nguyên tắc cốt lõi của Zero Trust (NIST SP 800-207) và checklist Network Hardening."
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
      "html": "Thay vì tin tưởng mọi thứ nằm bên trong Firewall (mô hình lâu đài và hào nước — Castle-and-Moat), bảo mật hiện đại chia nhỏ mạng thành các vùng độc lập (Segmentation) và áp dụng nguyên tắc Zero Trust: 'Never trust, always verify' (không mặc định tin tưởng bất kỳ ai dù ở trong hay ngoài mạng nội bộ)."
     }
    ]
   },
   {
    "num": "03",
    "docHeading": "Cơ chế hoạt động: DMZ & Network Hardening",
    "blocks": [
     {
      "t": "p",
      "html": "DMZ là vùng đệm tách biệt giữa Internet và mạng nội bộ (LAN/Data Center), nơi đặt các máy chủ bắt buộc tiếp xúc Internet (Web Server, Email Gateway, Reverse Proxy). Nếu một máy chủ ở DMZ bị xâm nhập, Firewall vẫn chặn kết nối tự do từ DMZ vào mạng nội bộ."
     },
     {
      "t": "p",
      "html": "Network Hardening gồm các bước chuẩn: tắt dịch vụ/cổng không dùng (Telnet, HTTP, CDP nếu không cần), đổi mật khẩu mặc định, dùng SSHv2/SNMPv3, đồng bộ NTP, cấu hình Syslog tập trung, cập nhật firmware vá lỗi và sao lưu cấu hình định kỳ."
     }
    ]
   },
   {
    "num": "04",
    "docHeading": "Sơ đồ và ví dụ thực tế",
    "blocks": [
     {
      "t": "pre",
      "code": "                    [ Internet / Untrust ]\n                              |\n                       [   Firewall   ]\n                      /                \\\n          [ DMZ (Web/Mail) ]      [ Internal LAN (Users) ]\n                                          |\n                                  [ Core / DB Servers ]",
      "label": "<strong>Hình 18.1: Kiến trúc phân vùng mạng với Firewall và vùng đệm DMZ</strong>"
     }
    ]
   },
   {
    "num": "05",
    "docHeading": "Ứng dụng trong doanh nghiệp",
    "blocks": [
     {
      "t": "p",
      "html": "Áp dụng Zero Trust theo lộ trình thực tế: định danh mạnh (MFA), kiểm tra trạng thái thiết bị, phân đoạn vi mô (Micro-segmentation) trên Data Center/Cloud và giám sát liên tục mọi phiên kết nối."
     }
    ]
   },
   {
    "num": "06",
    "docHeading": "Lab thực hành có hướng dẫn",
    "blocks": [
     {
      "t": "code",
      "code": "# Checklist Hardening tối thiểu trên Router/Switch Cisco IOS:\nR1(config)# service password-encryption\nR1(config)# no ip http server\nR1(config)# line vty 0 4\nR1(config-line)# transport input ssh\nR1(config-line)# login local\nR1(config)# logging host 10.0.100.50",
      "label": "<strong>Áp dụng các lệnh Hardening thiết yếu trên Cisco IOS</strong>"
     }
    ]
   },
   {
    "num": "07",
    "docHeading": "Tình huống Troubleshooting",
    "blocks": [
     {
      "t": "p",
      "html": "<strong>Hiện tượng: </strong>Sau khi chuyển máy chủ Web vào vùng DMZ, ứng dụng không kết nối được với Database Server trong mạng nội bộ."
     },
     {
      "t": "p",
      "html": "<strong>Nguyên nhân &amp; Khắc phục: </strong>Firewall mặc định chặn chiều DMZ -&gt; Internal. Mở đúng 1 rule duy nhất từ IP Web Server (DMZ) tới IP Database Server (Internal) trên đúng cổng DB (ví dụ TCP 5432/3306), tuyệt đối không mở 'any any'."
     }
    ]
   },
   {
    "num": "08",
    "docHeading": "Liên hệ bảo mật",
    "blocks": [
     {
      "t": "p",
      "html": "Network Segmentation không chỉ giảm thiệt hại khi bị mã độc tống tiền (Ransomware) lây lan mà còn là yêu cầu bắt buộc trong nhiều tiêu chuẩn tuân thủ (như PCI-DSS, ISO 27001)."
     }
    ]
   }
  ],
  "exercises": [
   {
    "n": 1,
    "tag": "LT",
    "q": "Tại sao không nên đặt Web Server công khai trực tiếp trong cùng VLAN với máy chủ Database nội bộ?",
    "a": "Nếu Web Server bị xâm nhập, kẻ tấn công có thể di chuyển thẳng vào Database nội bộ mà không gặp lớp Firewall nào ngăn cách."
   },
   {
    "n": 2,
    "tag": "LT",
    "q": "Giải thích ngắn gọn triết lý 'Never trust, always verify' của Zero Trust.",
    "a": "Không mặc định tin tưởng bất kỳ người dùng hay thiết bị nào dựa trên vị trí mạng (dù ở trong LAN); luôn phải xác thực, phân quyền và giám sát liên tục."
   },
   {
    "n": 3,
    "tag": "LT",
    "q": "Mục tiêu chính của Network Segmentation là ngăn chặn hành vi nào của kẻ tấn công?",
    "a": "Ngăn chặn hành vi di chuyển ngang (Lateral Movement) và thu hẹp phạm vi lây lan khi có sự cố."
   },
   {
    "n": 4,
    "tag": "LT",
    "q": "Kể tên 4 hành động Network Hardening cơ bản trên thiết bị mạng.",
    "a": "Tắt dịch vụ/cổng không dùng (Telnet, HTTP), dùng SSHv2/SNMPv3, đổi mật khẩu mặc định, đồng bộ NTP/đẩy Syslog tập trung (và cập nhật firmware)."
   },
   {
    "n": 5,
    "tag": "LT",
    "q": "Sự khác nhau giữa Macro-segmentation (VLAN/Firewall) và Micro-segmentation là gì?",
    "a": "Macro-segmentation chia mạng thành các vùng lớn (VLAN, Subnet, Zone); Micro-segmentation kiểm soát lưu lượng chi tiết tới từng workload, máy ảo hoặc container."
   },
   {
    "n": 6,
    "tag": "VD",
    "q": "Khi thiết kế DMZ, chiều kết nối nào nên bị cấm tuyệt đối theo mặc định?",
    "a": "Chiều từ DMZ đi thẳng vào Internal LAN (chỉ mở ngoại lệ tối thiểu đúng IP/Port ứng dụng cần thiết)."
   },
   {
    "n": 7,
    "tag": "VD",
    "q": "Trong mô hình Zero Trust, việc nhân viên đã cắm dây LAN trong trụ sở công ty có đồng nghĩa được miễn xác thực không?",
    "a": "Không; mọi thiết bị và người dùng vẫn phải xác thực (ví dụ 802.1X/MFA) bất kể vị trí kết nối."
   },
   {
    "n": 8,
    "tag": "VD",
    "q": "Kẻ tấn công chiếm được Web Server ở DMZ. Nếu Firewall cấu hình đúng nguyên tắc Least Privilege, hắn chỉ có thể chạm tới tài nguyên nào?",
    "a": "Chỉ có thể gửi yêu cầu tới đúng IP và Port cơ sở dữ liệu (hoặc API backend) đã được cấp phép rõ ràng trên Firewall."
   },
   {
    "n": 9,
    "tag": "TH",
    "q": "Viết các lệnh vô hiệu hóa Telnet trên VTY 0 4 và bắt buộc dùng SSH trên Router Cisco.",
    "a": "line vty 0 4<br> transport input ssh<br> login local"
   },
   {
    "n": 10,
    "tag": "TH",
    "q": "Viết lệnh đẩy Syslog về máy chủ giám sát 10.10.10.200 trên Cisco IOS.",
    "a": "logging host 10.10.10.200"
   },
   {
    "n": 11,
    "tag": "TS",
    "q": "Sau khi hardening tắt HTTP server trên Switch, quản trị viên vẫn không truy cập được qua SSH. Nêu 2 nguyên nhân hay gặp.",
    "a": "Hai nguyên nhân thường gặp: (1) Chưa sinh khóa RSA ('crypto key generate rsa'); (2) Chưa cấu hình 'ip domain-name' hoặc chưa bật 'login local' trên line VTY."
   },
   {
    "n": 12,
    "tag": "NC",
    "q": "Đề xuất lộ trình 3 bước thực tế để một doanh nghiệp vừa chuyển đổi dần từ mạng phẳng sang mô hình phân đoạn Zero Trust.",
    "a": "Bước 1: Kiểm kê tài sản và lập bản đồ luồng dữ liệu. Bước 2: Phân tách VLAN/DMZ, áp dụng Firewall policy tối thiểu và bật MFA. Bước 3: Triển khai NAC/Micro-segmentation và giám sát liên tục."
   }
  ],
  "answerMode": "individual"
 }
];
