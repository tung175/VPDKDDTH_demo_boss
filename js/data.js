window.DEMO_DATA = {
  notices: [
    { id: 1, title: 'Thông báo lịch tiếp công dân tháng 11/2026' },
    { id: 2, title: 'Niêm yết công khai thủ tục cấp đổi giấy chứng nhận' },
    { id: 3, title: 'Mời báo giá dịch vụ số hóa hồ sơ địa chính' },
    { id: 4, title: 'Thông báo bảo trì cổng dịch vụ công ngày 20/11' },
    { id: 5, title: 'Cập nhật bộ thủ tục hành chính mới ban hành' }
  ],

  services: [
    { id: 'DV01', title: 'Cấp giấy chứng nhận lần đầu', description: 'Dành cho hộ gia đình, cá nhân sử dụng đất đủ điều kiện.', eta: '15 ngày làm việc', level: 'Mức độ 4' },
    { id: 'DV02', title: 'Đăng ký biến động đất đai', description: 'Chuyển nhượng, tặng cho, thừa kế, thay đổi thông tin.', eta: '10 ngày làm việc', level: 'Mức độ 4' },
    { id: 'DV03', title: 'Tách thửa / Hợp thửa', description: 'Xử lý hồ sơ tách, nhập thửa theo quy định hiện hành.', eta: '12 ngày làm việc', level: 'Mức độ 3' },
    { id: 'DV04', title: 'Cấp lại giấy chứng nhận', description: 'Áp dụng cho trường hợp mất, hư hỏng giấy chứng nhận.', eta: '10 ngày làm việc', level: 'Mức độ 3' },
    { id: 'DV05', title: 'Đăng ký giao dịch bảo đảm', description: 'Đăng ký thế chấp quyền sử dụng đất và tài sản gắn liền.', eta: '3 ngày làm việc', level: 'Mức độ 4' },
    { id: 'DV06', title: 'Cung cấp thông tin đất đai', description: 'Tra cứu, trích lục thông tin thửa đất theo yêu cầu.', eta: '5 ngày làm việc', level: 'Mức độ 3' }
  ],

  procedures: [
    { id: 'TTHC-001', name: 'Cấp giấy chứng nhận quyền sử dụng đất lần đầu', field: 'Đăng ký cấp giấy', eta: '15 ngày', fee: 'Theo quy định', level: 'Mức 4' },
    { id: 'TTHC-002', name: 'Đăng ký biến động do chuyển nhượng', field: 'Biến động', eta: '10 ngày', fee: 'Theo quy định', level: 'Mức 4' },
    { id: 'TTHC-003', name: 'Đăng ký biến động do tặng cho', field: 'Biến động', eta: '10 ngày', fee: 'Theo quy định', level: 'Mức 4' },
    { id: 'TTHC-004', name: 'Đăng ký biến động do thừa kế', field: 'Biến động', eta: '10 ngày', fee: 'Theo quy định', level: 'Mức 4' },
    { id: 'TTHC-005', name: 'Tách thửa đất', field: 'Đo đạc - tách thửa', eta: '12 ngày', fee: 'Theo quy định', level: 'Mức 3' },
    { id: 'TTHC-006', name: 'Hợp thửa đất', field: 'Đo đạc - hợp thửa', eta: '12 ngày', fee: 'Theo quy định', level: 'Mức 3' },
    { id: 'TTHC-007', name: 'Cấp đổi giấy chứng nhận', field: 'Cấp đổi', eta: '7 ngày', fee: 'Theo quy định', level: 'Mức 3' },
    { id: 'TTHC-008', name: 'Cấp lại giấy chứng nhận bị mất', field: 'Cấp lại', eta: '10 ngày', fee: 'Theo quy định', level: 'Mức 3' }
  ],

  dossiers: [
    { code: 'TH-24001', citizen: 'Nguyễn Văn An', procedure: 'Đăng ký biến động do chuyển nhượng', submitted: '2026-10-21', due: '2026-11-04', status: 'Đang xử lý', detail: 'Đang thẩm định hồ sơ tại Chi nhánh TP Thanh Hóa.' },
    { code: 'TH-24002', citizen: 'Lê Thị Bình', procedure: 'Cấp giấy chứng nhận lần đầu', submitted: '2026-10-18', due: '2026-11-07', status: 'Bổ sung hồ sơ', detail: 'Thiếu bản sao CCCD công chứng, đề nghị bổ sung trước 12/11.' },
    { code: 'TH-24003', citizen: 'Trần Quốc Cường', procedure: 'Cấp đổi giấy chứng nhận', submitted: '2026-10-15', due: '2026-10-25', status: 'Hoàn thành', detail: 'Đã trả kết quả tại Bộ phận một cửa ngày 24/10.' },
    { code: 'TH-24004', citizen: 'Phạm Thị Dung', procedure: 'Tách thửa đất', submitted: '2026-10-28', due: '2026-11-12', status: 'Đang xử lý', detail: 'Đang chờ kết quả đo đạc và kiểm tra hiện trạng.' }
  ],

  documents: [
    { no: '245/QĐ-STNMT', title: 'Ban hành quy trình nội bộ giải quyết TTHC lĩnh vực đất đai', date: '2026-09-20', type: 'Quyết định' },
    { no: '52/TB-VPDK', title: 'Thông báo tiếp nhận hồ sơ trực tuyến mức độ 4', date: '2026-10-01', type: 'Thông báo' },
    { no: '89/HD-VPDK', title: 'Hướng dẫn chuẩn hóa hồ sơ cấp đổi giấy chứng nhận', date: '2026-10-14', type: 'Hướng dẫn' },
    { no: '301/KH-VPDK', title: 'Kế hoạch cải cách hành chính năm 2027', date: '2026-10-22', type: 'Kế hoạch' },
    { no: '112/CV-VPDK', title: 'Công văn về phối hợp cập nhật cơ sở dữ liệu đất đai', date: '2026-10-30', type: 'Công văn' }
  ],

  news: [
    {
      id: 1,
      title: 'Đẩy mạnh chuyển đổi số trong quản lý hồ sơ đất đai',
      excerpt: 'Nâng tỷ lệ hồ sơ trực tuyến mức độ 4, giảm thời gian đi lại cho người dân.',
      image:
        'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      title: 'Tập huấn nghiệp vụ chuẩn hóa dữ liệu địa chính',
      excerpt: 'Cán bộ toàn hệ thống được đào tạo quy trình kiểm soát dữ liệu số.',
      image:
        'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      title: 'Rà soát thủ tục hành chính, cắt giảm thành phần hồ sơ',
      excerpt: 'Đơn giản hóa quy trình tiếp nhận và xử lý theo hướng minh bạch.',
      image:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      title: 'Nâng cấp hạ tầng tra cứu hồ sơ trực tuyến',
      excerpt: 'Hệ thống mới giúp tra cứu trạng thái hồ sơ theo thời gian thực.',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80'
    }
  ],

  faqs: [
    { q: 'Làm sao để nộp hồ sơ trực tuyến?', a: 'Bạn vào mục Dịch vụ công, chọn thủ tục và đăng nhập tài khoản định danh để nộp hồ sơ.' },
    { q: 'Tra cứu hồ sơ bằng thông tin nào?', a: 'Bạn dùng mã hồ sơ được cấp khi tiếp nhận (ví dụ TH-24001) để tra cứu trạng thái.' },
    { q: 'Có thể nộp bản scan thay bản giấy không?', a: 'Đối với nhiều thủ tục mức độ 4 có thể nộp bản scan, bản gốc đối chiếu khi nhận kết quả (nếu cần).' },
    { q: 'Phí/lệ phí thanh toán ở đâu?', a: 'Bạn có thể thanh toán trực tuyến qua cổng dịch vụ công hoặc tại bộ phận một cửa.' }
  ]
};