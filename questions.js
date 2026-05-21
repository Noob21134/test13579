const questions = [
    // --- Chương 10: GDP ---
    { question: "Công thức tính GDP theo phương pháp chi tiêu là gì?", options: ["Y = C + I + G + NX", "Y = C + I + G", "Y = C + S + T", "Y = C + I + NX"], answer: 0 },
    { question: "Trong công thức Y = C + I + G + NX, chữ C đại diện cho đại lượng nào?", options: ["Tiêu dùng", "Đầu tư", "Chi tiêu chính phủ", "Xuất khẩu ròng"], answer: 0 },
    { question: "Trong công thức Y = C + I + G + NX, chữ I đại diện cho đại lượng nào?", options: ["Đầu tư", "Tiêu dùng", "Thu nhập", "Lãi suất"], answer: 0 },
    { question: "Thành phần G trong phương trình GDP (Y = C + I + G + NX) là gì?", options: ["Chi tiêu của chính phủ", "Đầu tư tư nhân", "Xuất khẩu gộp", "Tăng trưởng kinh tế"], answer: 0 },
    { question: "Công thức tính xuất khẩu ròng (NX) là gì?", options: ["NX = Xuất khẩu (X) - Nhập khẩu (M)", "NX = Nhập khẩu (M) - Xuất khẩu (X)", "NX = Tiêu dùng (C) - Đầu tư (I)", "NX = Thuế (T) - Chi tiêu (G)"], answer: 0 },
    { question: "Công thức tính Chỉ số giảm phát GDP là gì?", options: ["(GDP danh nghĩa / GDP thực) × 100", "(GDP thực / GDP danh nghĩa) × 100", "(GDP danh nghĩa - GDP thực) × 100", "(GDP hiện tại / GDP năm gốc) × 100"], answer: 0 },
    { question: "Làm thế nào để tính Tỷ lệ lạm phát năm sau dựa trên Chỉ số giảm phát GDP?", options: ["(Chỉ số giảm phát năm sau - Chỉ số giảm phát năm trước) / Chỉ số giảm phát năm trước × 100", "(Chỉ số giảm phát năm trước - Chỉ số giảm phát năm sau) / Chỉ số giảm phát năm trước × 100", "(Chỉ số giảm phát năm sau / Chỉ số giảm phát năm trước) × 100", "(Chỉ số giảm phát năm trước / Chỉ số giảm phát năm sau) × 100"], answer: 0 },
    { question: "GDP danh nghĩa được tính như thế nào?", options: ["Sử dụng giá hiện hành để tính giá trị sản lượng", "Sử dụng giá cố định của năm cơ sở", "Sử dụng chỉ số CPI để điều chỉnh giá trị", "Lấy GDP thực chia cho chỉ số giảm phát"], answer: 0 },
    { question: "GDP thực được tính như thế nào?", options: ["Sử dụng giá cố định của năm cơ sở", "Sử dụng giá hiện hành của năm tính toán", "Lấy GDP danh nghĩa cộng với lạm phát", "Sử dụng mức lương tối thiểu để điều chỉnh"], answer: 0 },
    { question: "Nếu GDP danh nghĩa tăng nhưng GDP thực không đổi, điều này phản ánh điều gì?", options: ["Mức giá chung (lạm phát) đã tăng", "Năng suất lao động đã tăng", "Dân số đã tăng lên", "Nhập khẩu lớn hơn xuất khẩu"], answer: 0 },

    // --- Chương 11: CPI ---
    { question: "Công thức tính CPI (Chỉ số giá tiêu dùng) là gì?", options: ["(Chi phí giỏ hàng hiện tại / Chi phí giỏ hàng năm gốc) × 100", "(Chi phí giỏ hàng năm gốc / Chi phí giỏ hàng hiện tại) × 100", "(Giá hàng hóa dịch vụ mới / Giá hàng hóa cũ) × 100", "(GDP danh nghĩa / GDP thực) × 100"], answer: 0 },
    { question: "Để tính tỷ lệ lạm phát năm sau bằng CPI, ta dùng công thức nào?", options: ["(CPI năm sau - CPI năm trước) / CPI năm trước × 100", "(CPI năm trước - CPI năm sau) / CPI năm sau × 100", "(CPI năm sau / CPI năm trước) × 100", "(CPI năm trước / CPI năm sau) × 100"], answer: 0 },
    { question: "Công thức chuyển đổi một số tiền đô la trong quá khứ sang giá trị hôm nay là gì?", options: ["Số đô la năm T × (Mức giá hôm nay / Mức giá năm T)", "Số đô la năm T × (Mức giá năm T / Mức giá hôm nay)", "Số đô la năm T / (Mức giá hôm nay - Mức giá năm T)", "Số đô la năm T + (Mức giá hôm nay / Mức giá năm T)"], answer: 0 },
    { question: "Công thức tính Lãi suất thực là gì?", options: ["Lãi suất thực = Lãi suất danh nghĩa - Lạm phát", "Lãi suất thực = Lãi suất danh nghĩa + Lạm phát", "Lãi suất thực = Lãi suất danh nghĩa × Lạm phát", "Lãi suất thực = Lãi suất danh nghĩa / Lạm phát"], answer: 0 },
    { question: "Trong công thức Lãi suất thực = Lãi suất danh nghĩa - Lạm phát, nếu lạm phát cao hơn lãi suất danh nghĩa thì lãi suất thực sẽ?", options: ["Âm", "Bằng 0", "Dương", "Không thể xác định"], answer: 0 },
    { question: "Sự khác biệt chính giữa chỉ số giảm phát GDP và CPI là gì?", options: ["Chỉ số giảm phát GDP phản ánh tất cả hàng hóa được sản xuất trong nước, CPI phản ánh hàng hóa người tiêu dùng mua", "CPI phản ánh hàng hóa sản xuất trong nước, chỉ số giảm phát phản ánh hàng hóa tiêu dùng", "CPI sử dụng giỏ hàng hóa thay đổi, chỉ số giảm phát dùng giỏ cố định", "Không có sự khác biệt nào giữa hai chỉ số này"], answer: 0 },
    { question: "Theo quy luật hiệu ứng Fisher, Lãi suất danh nghĩa bằng?", options: ["Lãi suất thực + Tỷ lệ lạm phát", "Lãi suất thực - Tỷ lệ lạm phát", "Lãi suất thực × Tỷ lệ lạm phát", "Lãi suất thực / Tỷ lệ lạm phát"], answer: 0 },
    { question: "Nếu lãi suất danh nghĩa là 8% và tỷ lệ lạm phát là 3%, lãi suất thực là bao nhiêu?", options: ["5%", "11%", "8%", "24%"], answer: 0 },
    { question: "Trong phương trình hiệu ứng Fisher, nếu Fed tăng tỷ lệ lạm phát lên 1%, thì lãi suất danh nghĩa sẽ thay đổi thế nào trong dài hạn?", options: ["Tăng 1%", "Giảm 1%", "Không đổi", "Tăng lớn hơn 1%"], answer: 0 },
    { question: "Chỉ số CPI thường gặp phải vấn đề nào khiến nó phóng đại lạm phát?", options: ["Thiên vị thay thế", "Đo lường được mọi sự thay đổi chất lượng", "Không bao giờ cập nhật giỏ hàng", "Bao gồm cả chi tiêu của chính phủ"], answer: 0 },

    // --- Chương 12: Sản xuất & Tăng trưởng ---
    { question: "Hàm sản xuất có dạng tổng quát là gì?", options: ["Y = A F(L, K, H, N)", "Y = A F(C, I, G, NX)", "Y = M × V", "Y = C + S + T"], answer: 0 },
    { question: "Trong hàm sản xuất Y = A F(L, K, H, N), chữ A đại diện cho gì?", options: ["Kiến thức công nghệ (Năng suất tổng hợp)", "Vốn vật chất", "Vốn nhân lực", "Tài nguyên thiên nhiên"], answer: 0 },
    { question: "Trong hàm sản xuất Y = A F(L, K, H, N), chữ L đại diện cho gì?", options: ["Số lượng lao động", "Lãi suất", "Tổng thanh khoản", "Vốn vật chất"], answer: 0 },
    { question: "Trong hàm sản xuất Y = A F(L, K, H, N), chữ K đại diện cho gì?", options: ["Vốn vật chất", "Vốn nhân lực", "Khối lượng tiền", "Kiến thức công nghệ"], answer: 0 },
    { question: "Trong hàm sản xuất Y = A F(L, K, H, N), chữ H đại diện cho gì?", options: ["Vốn nhân lực", "Lao động", "Tài nguyên thiên nhiên", "Tiền tệ"], answer: 0 },
    { question: "Trong hàm sản xuất Y = A F(L, K, H, N), chữ N đại diện cho gì?", options: ["Tài nguyên thiên nhiên", "Tổng sản lượng", "Vốn nhân lực", "Số lượng lao động"], answer: 0 },
    { question: "Năng suất được đo lường bằng công thức hay khái niệm nào?", options: ["Số lượng hàng hóa và dịch vụ sản xuất ra từ mỗi đơn vị lao động", "Tổng sản phẩm quốc nội chia cho tổng vốn", "Tổng chi phí chia cho tổng doanh thu", "Số lượng vốn vật chất chia cho số lượng lao động"], answer: 0 },
    { question: "Nếu hàm sản xuất có sinh lợi không đổi theo quy mô, khi nhân đôi tất cả các đầu vào (L, K, H, N) thì sản lượng (Y) sẽ?", options: ["Nhân đôi", "Không đổi", "Tăng ít hơn hai lần", "Tăng gấp bốn lần"], answer: 0 },
    { question: "Hiệu ứng đuổi kịp (catch-up effect) phát biểu rằng?", options: ["Các quốc gia nghèo có xu hướng tăng trưởng nhanh hơn quốc gia giàu", "Các quốc gia giàu luôn tăng trưởng nhanh hơn", "Vốn đầu tư luôn chảy từ nước nghèo sang nước giàu", "Tăng trưởng kinh tế luôn đi kèm với lạm phát cao"], answer: 0 },
    { question: "Sinh lợi giảm dần của vốn có nghĩa là gì?", options: ["Khi lượng vốn tăng thêm, sản lượng tăng thêm từ một đơn vị vốn mới sẽ giảm xuống", "Lãi suất sẽ luôn luôn giảm trong dài hạn", "Tổng sản lượng sẽ giảm khi vốn đầu tư tăng lên", "Đầu tư vào nguồn vốn nhân lực không mang lại lợi nhuận"], answer: 0 },

    // --- Chương 13: Tiết kiệm, Đầu tư & Hệ thống tài chính ---
    { question: "Trong nền kinh tế đóng, đồng nhất thức quan trọng là gì?", options: ["Y = C + I + G", "Y = C + I + G + NX", "Y = C + S", "Y = M × V"], answer: 0 },
    { question: "Từ đồng nhất thức nền kinh tế đóng (Y = C + I + G), Tiết kiệm quốc gia (S) được định nghĩa bằng công thức nào?", options: ["S = Y - C - G", "S = Y - C", "S = Y - I", "S = Y - T - C"], answer: 0 },
    { question: "Trong nền kinh tế đóng, tiết kiệm quốc gia (S) và đầu tư (I) có mối quan hệ gì?", options: ["S = I", "S > I", "S < I", "S = I + NX"], answer: 0 },
    { question: "Công thức tính Tiết kiệm tư nhân (Sp) là gì? (với T là thuế)", options: ["Sp = Y - T - C", "Sp = Y - C - G", "Sp = T - G", "Sp = Y - C + T"], answer: 0 },
    { question: "Công thức tính Tiết kiệm chính phủ (Sg) là gì? (với T là thuế)", options: ["Sg = T - G", "Sg = G - T", "Sg = Y - T - C", "Sg = T + G"], answer: 0 },
    { question: "Mối quan hệ giữa Tiết kiệm quốc gia (S), Tiết kiệm tư nhân (Sp) và Tiết kiệm chính phủ (Sg) là gì?", options: ["S = Sp + Sg", "S = Sp - Sg", "S = Sg - Sp", "S = (Sp + Sg) / 2"], answer: 0 },
    { question: "Nếu T - G > 0 (ngân sách thặng dư) thì điều gì xảy ra với tiết kiệm chính phủ?", options: ["Tiết kiệm chính phủ dương", "Tiết kiệm chính phủ âm (thâm hụt)", "Tiết kiệm chính phủ bằng 0", "Không ảnh hưởng đến tiết kiệm"], answer: 0 },
    { question: "Hiện tượng lấn át (Crowding-out effect) xảy ra khi nào?", options: ["Chính phủ thâm hụt ngân sách (đi vay) làm giảm đầu tư tư nhân", "Chính phủ thặng dư ngân sách làm tăng đầu tư", "Ngân hàng trung ương tăng cung tiền làm giảm lãi suất", "Dòng vốn nước ngoài ồ ạt chảy vào trong nước"], answer: 0 },
    { question: "Trên thị trường vốn vay, Cung vốn vay xuất phát từ nguồn nào?", options: ["Tiết kiệm", "Đầu tư", "Chi tiêu chính phủ", "Xuất khẩu ròng"], answer: 0 },
    { question: "Trên thị trường vốn vay, Cầu vốn vay xuất phát từ ai?", options: ["Người muốn Đầu tư", "Người muốn Tiết kiệm", "Người muốn Nhập khẩu", "Ngân hàng trung ương"], answer: 0 },

    // --- Chương 14: Công cụ Tài chính ---
    { question: "Công thức tính giá trị hiện tại (PV) của một khoản tiền X nhận được sau N năm với lãi suất r là?", options: ["X / (1 + r)^N", "X × (1 + r)^N", "X / (1 - r)^N", "X × (1 - r)^N"], answer: 0 },
    { question: "Theo Quy tắc 70, số năm để một biến số (như vốn hay GDP) tăng gấp đôi với tốc độ tăng trưởng x%/năm là bao nhiêu?", options: ["70 / x", "70 × x", "x / 70", "70 + x"], answer: 0 },
    { question: "Nếu tỷ lệ lạm phát là 7%/năm, theo Quy tắc 70, mất khoảng bao nhiêu năm để mức giá tăng gấp đôi?", options: ["10 năm", "7 năm", "5 năm", "70 năm"], answer: 0 },
    { question: "Nếu nền kinh tế tăng trưởng 5% mỗi năm, sau bao nhiêu năm sản lượng sẽ tăng gấp đôi (dùng Quy tắc 70)?", options: ["14 năm", "10 năm", "5 năm", "20 năm"], answer: 0 },
    { question: "Sự đa dạng hóa rủi ro (Diversification) giúp loại bỏ loại rủi ro nào?", options: ["Rủi ro doanh nghiệp có tính đặc thù", "Rủi ro thị trường", "Rủi ro lạm phát", "Rủi ro hệ thống"], answer: 0 },

    // --- Chương 15: Thất nghiệp ---
    { question: "Công thức tính Lực lượng lao động là gì?", options: ["Số người có việc làm + Số người thất nghiệp", "Số người có việc làm - Số người thất nghiệp", "Số dân tuổi trưởng thành - Số người nghỉ hưu", "Số người có việc làm + Lao động nản chí"], answer: 0 },
    { question: "Công thức tính Tỷ lệ thất nghiệp là gì?", options: ["(Số người thất nghiệp / Lực lượng lao động) × 100", "(Số người thất nghiệp / Dân số trưởng thành) × 100", "(Số người thất nghiệp / Số người có việc làm) × 100", "(Số người có việc làm / Lực lượng lao động) × 100"], answer: 0 },
    { question: "Công thức tính Tỷ lệ tham gia lực lượng lao động là gì?", options: ["(Lực lượng lao động / Dân số trưởng thành) × 100", "(Số người có việc làm / Dân số trưởng thành) × 100", "(Lực lượng lao động / Tổng dân số) × 100", "(Số người thất nghiệp / Dân số trưởng thành) × 100"], answer: 0 },
    { question: "Lao động nản chí (Discouraged workers) có được tính vào Lực lượng lao động hay không?", options: ["Không, họ không thuộc lực lượng lao động", "Có, họ được tính là người thất nghiệp", "Có, họ được tính là người có việc làm bán thời gian", "Không, nhưng họ được tính vào số người có việc làm"], answer: 0 },
    { question: "Tỷ lệ thất nghiệp tự nhiên là gì?", options: ["Tỷ lệ thất nghiệp thông thường mà tỷ lệ thất nghiệp dao động quanh nó", "Tỷ lệ thất nghiệp trong thời kỳ suy thoái", "Tỷ lệ thất nghiệp bằng 0%", "Khoảng thất nghiệp biến đổi từ tỷ lệ chu kỳ"], answer: 0 },
    { question: "Thất nghiệp cơ cấu xảy ra vì nguyên nhân nào sau đây?", options: ["Lương được giữ cao hơn mức cân bằng (Luật lương tối thiểu, Công đoàn, Tiền lương hiệu quả)", "Người lao động tốn thời gian tìm kiếm việc làm phù hợp", "Sự suy thoái của toàn bộ nền kinh tế", "Người lao động không muốn đi làm"], answer: 0 },
    { question: "Thất nghiệp cọ xát xảy ra vì nguyên nhân nào?", options: ["Tốn thời gian để tìm kiếm công việc phù hợp với sở thích và kỹ năng", "Thị trường lao động không đủ việc làm cung cấp", "Sức ép từ Công đoàn làm tăng lương", "Lương được ấn định cao hơn mức cân bằng"], answer: 0 },

    // --- Chương 16 & 17: Hệ thống Tiền tệ, Cung tiền, Lạm phát ---
    { question: "Trong tổng cung tiền, công thức tổng quát của lượng tiền M là gì?", options: ["M = Tiền mặt (C) + Tiền gửi (D)", "M = Tiền mặt (C) - Tiền gửi (D)", "M = Tiền mặt (C) × Tiền gửi (D)", "M = Tiền gửi (D) / Tiền mặt (C)"], answer: 0 },
    { question: "Công thức tính Số nhân tiền (Money multiplier) là gì? (Với R là tỷ lệ dự trữ)", options: ["1 / R", "1 × R", "1 - R", "R / 1"], answer: 0 },
    { question: "Nếu Ngân hàng trung ương quy định tỷ lệ dự trữ bắt buộc (R) là 10%, Số nhân tiền sẽ là bao nhiêu?", options: ["10", "1", "100", "0.1"], answer: 0 },
    { question: "Nếu số nhân tiền là 5, điều này có nghĩa là mỗi 1 đô la dự trữ sẽ tạo ra bao nhiêu đô la lượng tiền cung ứng?", options: ["5 đô la", "1 đô la", "25 đô la", "0.2 đô la"], answer: 0 },
    { question: "Phương trình số lượng (Quantity equation of money) ở dạng tuyệt đối là gì?", options: ["M × V = P × Y", "M / V = P / Y", "M + V = P + Y", "M × P = V × Y"], answer: 0 },
    { question: "Trong phương trình M × V = P × Y, chữ V đại diện cho gì?", options: ["Vòng quay của tiền (Velocity of money)", "Cung tiền (Money supply)", "Sản lượng (Yield)", "Mức giá chung (Price level)"], answer: 0 },
    { question: "Trong phương trình M × V = P × Y, tích số (P × Y) đại diện cho gì?", options: ["GDP danh nghĩa", "GDP thực", "Chỉ số lạm phát", "Sức mua của đồng tiền"], answer: 0 },
    { question: "Theo dạng phần trăm của phương trình số lượng (%M + %V = %P + %Y), nếu %V = 0, tốc độ tăng cung tiền (%M) bằng 10% và tăng trưởng sản lượng (%Y) bằng 3%, thì lạm phát (%P) bằng bao nhiêu?", options: ["7%", "13%", "10%", "3%"], answer: 0 },
    { question: "Bản chất thuyết số lượng tiền cho rằng biến số nào khá ổn định theo thời gian?", options: ["Vòng quay của tiền (V)", "Mức giá chung (P)", "Cung tiền (M)", "GDP danh nghĩa (P × Y)"], answer: 0 },
    { question: "Chi phí mòn giày (Shoeleather cost) của lạm phát là gì?", options: ["Chi phí do người dân giữ ít tiền mặt hơn và phải đến ngân hàng thường xuyên hơn", "Chi phí in ấn lại thực đơn và bảng giá", "Sự nhầm lẫn trong đơn vị tính toán", "Sự phân phối lại của cải giữa chủ nợ và con nợ"], answer: 0 },
    { question: "Thuế lạm phát được hiểu là gì?", options: ["Một khoản thu của chính phủ phát sinh từ việc in thêm tiền", "Thuế đánh vào các mặt hàng nhập khẩu", "Thuế đánh trực tiếp vào tiền lương của người dân", "Chi phí in ấn tiền giấy của ngân hàng trung ương"], answer: 0 },
    { question: "Siêu lạm phát thường được định nghĩa là mức lạm phát vượt quá bao nhiêu phần trăm một tháng?", options: ["50% / tháng", "10% / tháng", "100% / tháng", "20% / tháng"], answer: 0 },

    // --- Chương 18 & 19: Kinh tế vĩ mô Nền kinh tế mở ---
    { question: "Công thức tính Xuất khẩu ròng (NX) hay Cán cân thương mại là?", options: ["NX = Xuất khẩu (X) - Nhập khẩu (M)", "NX = Nhập khẩu (M) - Xuất khẩu (X)", "NX = Đầu tư (I) - Tiết kiệm (S)", "NX = Xuất khẩu (X) + Nhập khẩu (M)"], answer: 0 },
    { question: "Dòng vốn ra ròng (NCO - Net Capital Outflow) được tính bằng gì?", options: ["Mua sắm tài sản nước ngoài của cư dân trong nước - Mua sắm tài sản trong nước bởi cư dân nước ngoài", "Xuất khẩu - Nhập khẩu", "Mua sắm tài sản trong nước - Mua sắm tài sản nước ngoài", "Đầu tư tư nhân - Tiết kiệm chính phủ"], answer: 0 },
    { question: "Đồng nhất thức quan trọng liên kết thị trường hàng hóa và thị trường tài chính quốc tế là?", options: ["NCO = NX", "NCO = S + I", "NCO = S - NX", "NX = NCO + I"], answer: 0 },
    { question: "Trong một nền kinh tế mở, mối quan hệ giữa Tiết kiệm (S), Đầu tư (I) và Xuất khẩu ròng (NX) là gì?", options: ["S = I + NX", "S = I - NX", "S = NX - I", "S = I × NX"], answer: 0 },
    { question: "Vì NCO = NX, công thức thể hiện mối quan hệ giữa Tiết kiệm, Đầu tư và Dòng vốn ra ròng là gì?", options: ["S = I + NCO", "S = I - NCO", "NCO = S + I", "S = NCO - I"], answer: 0 },
    { question: "Nếu quốc gia có Thặng dư thương mại (NX > 0), thì dòng vốn ra ròng (NCO) sẽ như thế nào?", options: ["NCO > 0", "NCO < 0", "NCO = 0", "Không có mối liên hệ"], answer: 0 },
    { question: "Thâm hụt thương mại (NX < 0) đi liền với điều kiện nào về Tiết kiệm và Đầu tư?", options: ["Tiết kiệm nhỏ hơn Đầu tư (S < I)", "Tiết kiệm lớn hơn Đầu tư (S > I)", "Tiết kiệm bằng Đầu tư (S = I)", "Tiết kiệm luôn luôn bằng 0"], answer: 0 },
    { question: "Tỷ giá hối đoái thực được tính theo công thức nào? (Với e là tỷ giá danh nghĩa, P* là giá ngoại, P là giá nội)", options: ["(e × P*) / P", "(e × P) / P*", "P / (e × P*)", "(P × P*) / e"], answer: 0 },
    { question: "Lý thuyết Ngang bằng sức mua (PPP) phát biểu rằng tỷ giá hối đoái thực phải bằng bao nhiêu?", options: ["1", "0", "100", "e"], answer: 0 },
    { question: "Dựa trên Ngang bằng sức mua (PPP), mối quan hệ giữa mức giá trong nước (P), mức giá nước ngoài (P*) và tỷ giá danh nghĩa (e) là?", options: ["P = e × P*", "P = e / P*", "e = P × P*", "P* = e × P"], answer: 0 },
    { question: "Theo quy luật Ngang bằng sức mua, nếu mức giá nội địa (P) tăng lên trong khi mức giá nước ngoài (P*) giữ nguyên, tỷ giá danh nghĩa (e) sẽ phải?", options: ["Tăng (đồng nội tệ mất giá)", "Giảm (đồng nội tệ lên giá)", "Không thay đổi", "Tiến về 0"], answer: 0 },
    { question: "Trong mô hình thị trường vốn vay ở nền kinh tế mở, khi lãi suất thực nội địa tăng, dòng vốn ra ròng (NCO) sẽ?", options: ["Giảm", "Tăng", "Không đổi", "Tăng sau đó giảm"], answer: 0 },
    { question: "Sự thâm hụt ngân sách của chính phủ tác động thế nào đến lãi suất thực và NCO?", options: ["Làm tăng lãi suất thực và giảm NCO", "Làm giảm lãi suất thực và tăng NCO", "Làm giảm lãi suất thực và giảm NCO", "Làm tăng lãi suất thực và tăng NCO"], answer: 0 },
    { question: "Hạn ngạch nhập khẩu hoặc thuế quan tác động trực tiếp đến đường nào trong mô hình vĩ mô kinh tế mở?", options: ["Đường cầu xuất khẩu ròng (NX)", "Đường cung vốn vay (S)", "Đường cầu vốn vay (I)", "Đường dòng vốn ra ròng (NCO)"], answer: 0 },
    { question: "Sự tháo chạy của dòng vốn (Capital flight) làm dịch chuyển đường dòng vốn ra ròng (NCO) sang hướng nào?", options: ["Sang phải (tăng NCO)", "Sang trái (giảm NCO)", "Không dịch chuyển", "Trở thành đường nằm ngang"], answer: 0 },

    // --- Chương 20: Tổng cung - Tổng cầu ---
    { question: "Lý do nào giải thích tại sao đường Tổng Cầu (AD) dốc xuống?", options: ["Hiệu ứng của cải, Hiệu ứng lãi suất, Hiệu ứng tỷ giá hối đoái", "Hiệu ứng lấn át, Hiệu ứng thu nhập, Hiệu ứng thay thế", "Lý thuyết tiền lương kết dính, Lý thuyết giá cả kết dính", "Quy luật năng suất biên giảm dần"], answer: 0 },
    { question: "Trong ngắn hạn, đường Tổng Cung (SRAS) có hình dạng như thế nào?", options: ["Dốc lên (tỉ lệ thuận với mức giá)", "Dốc xuống", "Nằm ngang hoàn toàn", "Nằm thẳng đứng hoàn toàn"], answer: 0 },
    { question: "Trong dài hạn, đường Tổng Cung (LRAS) có hình dạng như thế nào?", options: ["Dốc thẳng đứng tại mức sản lượng tự nhiên", "Dốc lên", "Dốc xuống", "Nằm ngang"], answer: 0 },
    { question: "Theo Lý thuyết tiền lương kết dính, nếu mức giá chung (P) giảm ngoài dự kiến, tiền lương thực (W/P) sẽ ra sao?", options: ["Tăng lên, làm chi phí sản xuất tăng và doanh nghiệp cắt giảm sản lượng", "Giảm xuống, doanh nghiệp thuê thêm lao động", "Không đổi vì tiền lương đã linh hoạt", "Làm tăng tổng sản lượng trong dài hạn"], answer: 0 },
    { question: "Hiện tượng Đình lạm (Stagflation) xảy ra khi nào?", options: ["Sản lượng (Y) giảm và mức giá (P) tăng", "Sản lượng (Y) tăng và mức giá (P) tăng", "Sản lượng (Y) giảm và mức giá (P) giảm", "Sản lượng (Y) tăng và mức giá (P) giảm"], answer: 0 },
    { question: "Cú sốc cung bất lợi (ví dụ: giá dầu tăng vọt) làm đường SRAS dịch chuyển sang đâu?", options: ["Sang trái", "Sang phải", "Không dịch chuyển", "Làm dịch chuyển đường AD thay vì SRAS"], answer: 0 },
    
    // --- Chương 21: Tác động của CS Tiền tệ & Tài khóa ---
    { question: "Chính sách tiền tệ mở rộng (Tăng cung tiền) sẽ làm dịch chuyển đường nào?", options: ["Dịch chuyển đường Tổng cầu (AD) sang phải", "Dịch chuyển đường Tổng cầu (AD) sang trái", "Dịch chuyển đường Tổng cung ngắn hạn (SRAS) sang phải", "Dịch chuyển đường Tổng cung dài hạn (LRAS) sang phải"], answer: 0 },
    { question: "Chính sách tài khóa mở rộng thông qua Tăng chi tiêu chính phủ (G) sẽ dẫn đến?", options: ["Đường AD dịch phải", "Đường AD dịch trái", "Đường SRAS dịch phải", "Đường LRAS dịch trái"], answer: 0 },
    { question: "Công thức Số nhân chi tiêu (Spending multiplier) là gì?", options: ["1 / (1 - MPC)", "1 / MPC", "1 / (1 + MPC)", "MPC / (1 - MPC)"], answer: 0 },
    { question: "Nếu Khuynh hướng tiêu dùng biên (MPC) là 0.8, Số nhân chi tiêu bằng bao nhiêu?", options: ["5", "1.25", "4", "0.8"], answer: 0 },
    { question: "Chính sách tài khóa thắt chặt (Giảm G, Tăng T) sẽ tác động như thế nào đến Tổng cầu?", options: ["Kéo AD dịch sang trái", "Kéo AD dịch sang phải", "Kéo SRAS dịch sang phải", "Không làm thay đổi AD"], answer: 0 },
    { question: "Nhân tố bình ổn tự động (Automatic Stabilizers) bao gồm?", options: ["Hệ thống thuế thu nhập, Bảo hiểm thất nghiệp", "Việc Fed tăng giảm lãi suất", "Chính phủ quyết định xây dựng đường cao tốc mới", "Ngân hàng trung ương in tiền mua trái phiếu"], answer: 0 },
    
    // --- Chương 22: Đường Phillips ---
    { question: "Đường Phillips ngắn hạn (SRPC) thể hiện mối quan hệ gì?", options: ["Sự đánh đổi nghịch chiều giữa Lạm phát và Thất nghiệp", "Sự đánh đổi thuận chiều giữa Lạm phát và Thất nghiệp", "Mối quan hệ giữa GDP và Cung tiền", "Mối quan hệ giữa Lãi suất và Đầu tư"], answer: 0 },
    { question: "Trong dài hạn, Đường Phillips (LRPC) có hình dạng như thế nào?", options: ["Đường thẳng đứng tại mức thất nghiệp tự nhiên", "Đường dốc xuống", "Đường dốc lên", "Đường nằm ngang tại mức lạm phát mục tiêu"], answer: 0 },
    { question: "Phương trình Đường Phillips ngắn hạn có dạng là gì?", options: ["Tỷ lệ thất nghiệp = Tỷ lệ thất nghiệp tự nhiên - a × (Lạm phát thực tế - Lạm phát kỳ vọng)", "Tỷ lệ thất nghiệp = Tỷ lệ thất nghiệp tự nhiên + a × Lạm phát thực tế", "Lạm phát = Lạm phát kỳ vọng - a × Thất nghiệp tự nhiên", "Thất nghiệp = Lạm phát - Thất nghiệp tự nhiên"], answer: 0 },
    { question: "Khi Lạm phát kỳ vọng tăng lên, Đường Phillips ngắn hạn sẽ dịch chuyển như thế nào?", options: ["Dịch chuyển lên trên (sang phải)", "Dịch chuyển xuống dưới (sang trái)", "Trở thành đường thẳng đứng", "Không dịch chuyển"], answer: 0 },
    { question: "Tỷ lệ hy sinh (Sacrifice ratio) trong nỗ lực giảm lạm phát là gì?", options: ["Số điểm phần trăm sản lượng hàng năm bị mất để giảm 1% lạm phát", "Số người bị thất nghiệp khi lạm phát giảm 1%", "Số tiền chính phủ phải chi để giảm lạm phát", "Sự sụt giảm của cung tiền khi giảm lạm phát"], answer: 0 },
    { question: "Kỳ vọng hợp lý (Rational expectations) cho rằng người dân dự đoán lạm phát tương lai dựa trên?", options: ["Tối ưu hóa tất cả các thông tin họ có, bao gồm cả chính sách của chính phủ", "Chỉ dựa vào mức lạm phát của năm trước", "Chỉ dựa vào mức thất nghiệp hiện tại", "Không thể dự đoán được lạm phát"], answer: 0 },

    // --- Các câu hỏi hỗn hợp/đảo ngược ---
    { question: "Nếu C = 100, I = 50, G = 30, X = 20, M = 10, thì GDP (Y) bằng bao nhiêu?", options: ["190", "200", "210", "170"], answer: 0 },
    { question: "Nếu Tổng thu nhập (Y) = 1000, C = 600, G = 200. Tiết kiệm quốc gia (S) bằng bao nhiêu trong nền kinh tế đóng?", options: ["200", "400", "800", "0"], answer: 0 },
    { question: "Trong nền kinh tế đóng, nếu S = 200, thì Đầu tư (I) bắt buộc phải bằng bao nhiêu?", options: ["200", "0", "400", "Không thể xác định"], answer: 0 },
    { question: "Sự phân đôi cổ điển (Classical dichotomy) phân chia các biến số kinh tế thành 2 nhóm nào?", options: ["Biến danh nghĩa và Biến thực", "Biến vĩ mô và Biến vi mô", "Biến ngắn hạn và Biến dài hạn", "Biến tiêu dùng và Biến đầu tư"], answer: 0 },
    { question: "Tính trung lập của tiền (Monetary neutrality) khẳng định điều gì trong dài hạn?", options: ["Sự thay đổi cung tiền không tác động đến các biến số thực (Y, thất nghiệp thực, lãi suất thực)", "Cung tiền quyết định hoàn toàn sản lượng thực", "Ngân hàng trung ương không có ảnh hưởng gì đến lạm phát", "Lạm phát và thất nghiệp luôn đi ngược chiều"], answer: 0 },
    { question: "Với M = 500, V = 2, Y = 100, mức giá (P) bằng bao nhiêu theo phương trình số lượng?", options: ["10", "5", "100", "20"], answer: 0 },
    { question: "Trong nền kinh tế mở, S = 500, I = 400. Hỏi Dòng vốn ra ròng (NCO) bằng bao nhiêu?", options: ["100", "-100", "900", "0"], answer: 0 },
    { question: "Nếu NCO = 100, thì Xuất khẩu ròng (NX) bằng bao nhiêu?", options: ["100", "-100", "0", "Không liên quan"], answer: 0 },
    { question: "Tỷ giá hối đoái danh nghĩa là 24,000 VND / 1 USD. Nếu giá một ổ bánh mì ở VN là 12,000 VND, giá ở Mỹ là 1 USD. Tỷ giá hối đoái thực (bánh mì VN / bánh mì Mỹ) bằng bao nhiêu? e*P*/P => (1/24000)*1 / 12000... Hoặc tính VN: 1 USD mua 2 bánh mì VN.", options: ["2 ổ bánh mì VN / 1 ổ bánh Mỹ", "1/2", "24000", "1"], answer: 0 },
    { question: "Nếu P = e × P*, điều này phản ánh lý thuyết nào?", options: ["Ngang bằng sức mua (Purchasing Power Parity)", "Hiệu ứng Fisher", "Lý thuyết tiền lương kết dính", "Thuyết số lượng tiền"], answer: 0 },
    { question: "Điều gì sẽ làm tăng Cung vốn vay (dịch sang phải)?", options: ["Chính phủ có thặng dư ngân sách (T - G > 0)", "Chính phủ thâm hụt ngân sách", "Doanh nghiệp lạc quan về tương lai muốn đầu tư nhiều hơn", "Thuế đánh vào thu nhập từ tiết kiệm tăng lên"], answer: 0 },
    { question: "Lãi suất chiết khấu là gì?", options: ["Lãi suất mà Ngân hàng trung ương (Fed) cho các ngân hàng thương mại vay", "Lãi suất các ngân hàng thương mại cho nhau vay qua đêm", "Lãi suất ngân hàng trả cho người gửi tiết kiệm", "Lãi suất tính trên thẻ tín dụng"], answer: 0 },
    { question: "Nghiệp vụ thị trường mở (Open-market operations) của Fed là việc?", options: ["Mua bán trái phiếu chính phủ với công chúng", "Thay đổi tỷ lệ dự trữ bắt buộc", "Thay đổi lãi suất chiết khấu", "Quy định mức lương tối thiểu"], answer: 0 },
    { question: "Khi Ngân hàng trung ương (Fed) mua trái phiếu chính phủ, cung tiền sẽ?", options: ["Tăng", "Giảm", "Không đổi", "Làm lạm phát giảm ngay lập tức"], answer: 0 },
    { question: "Chỉ số giá sản xuất (PPI) dùng để đo lường điều gì?", options: ["Chi phí của một giỏ hàng hóa dịch vụ mua bởi các doanh nghiệp", "Chi phí của người tiêu dùng", "Giá trị toàn bộ sản lượng quốc gia", "Mức giá trị đồng tiền trên thị trường ngoại hối"], answer: 0 },
    // 14 bổ sung cho đủ 100
    { question: "Mức dự trữ bắt buộc là công cụ mà Fed dùng để tác động đến?", options: ["Tỷ lệ dự trữ của các ngân hàng thương mại", "Tiền lương tối thiểu", "Chi tiêu của chính phủ", "Thuế thu nhập"], answer: 0 },
    { question: "Cung tiền sẽ giảm khi Fed thực hiện hành động nào?", options: ["Bán trái phiếu chính phủ trên thị trường mở", "Mua trái phiếu chính phủ", "Giảm tỷ lệ dự trữ bắt buộc", "Giảm lãi suất chiết khấu"], answer: 0 },
    { question: "Một đồng đô la Mỹ hiện tại có giá trị như thế nào so với một đồng đô la Mỹ nhận được trong tương lai (với lãi suất r > 0)?", options: ["Có giá trị cao hơn", "Có giá trị thấp hơn", "Có giá trị bằng nhau", "Không thể so sánh"], answer: 0 },
    { question: "Mức giá kỳ vọng tăng sẽ làm dịch chuyển đường nào trong mô hình AD-AS?", options: ["Đường Tổng cung ngắn hạn (SRAS) dịch sang trái", "Đường Tổng cung dài hạn (LRAS) dịch sang phải", "Đường Tổng cầu (AD) dịch sang phải", "Đường Tổng cầu (AD) dịch sang trái"], answer: 0 },
    { question: "Trong mô hình kinh tế mở, khi chính sách thương mại (như hạn ngạch nhập khẩu) được áp dụng, NX sẽ thay đổi như thế nào nếu NCO không đổi?", options: ["NX không đổi vì NCO không đổi", "NX tăng mạnh", "NX giảm mạnh", "NX phụ thuộc hoàn toàn vào lạm phát"], answer: 0 },
    { question: "Nếu chính phủ cắt giảm thuế (T giảm), Tổng cầu (AD) sẽ dịch chuyển sang đâu?", options: ["Sang phải (tăng AD)", "Sang trái (giảm AD)", "Không dịch chuyển", "AD trở nên dốc hơn"], answer: 0 },
    { question: "Bảo hiểm thất nghiệp có tác dụng phụ nào đối với thị trường lao động?", options: ["Làm giảm nỗ lực tìm việc, tăng thất nghiệp cọ xát", "Làm giảm hoàn toàn thất nghiệp tự nhiên", "Giảm bớt áp lực lạm phát", "Tăng mạnh sản lượng kinh tế"], answer: 0 },
    { question: "Một quốc gia đang nhập khẩu nhiều hơn xuất khẩu (M > X). NX của quốc gia đó là?", options: ["Số âm (thâm hụt thương mại)", "Số dương (thặng dư thương mại)", "Bằng 0 (thương mại cân bằng)", "Bằng với NCO nhưng là số dương"], answer: 0 },
    { question: "Khi lạm phát tăng bất ngờ, ai là người hưởng lợi?", options: ["Người đi vay tiền với lãi suất cố định", "Người cho vay tiền với lãi suất cố định", "Người giữ nhiều tiền mặt", "Chính phủ khi thu thuế theo tỷ lệ cố định"], answer: 0 },
    { question: "Hàm sản xuất Y = A F(L, K, H, N). Nếu tăng gấp đôi A (công nghệ) thì Y sẽ thay đổi thế nào?", options: ["Tăng gấp đôi", "Không đổi", "Tăng ít hơn gấp đôi do sinh lợi giảm dần", "Tăng gấp 4 lần"], answer: 0 },
    { question: "Tỷ giá hối đoái danh nghĩa của Việt Nam tăng lên so với USD (ví dụ từ 23.000 lên 25.000 VND/USD). Đồng VND đang?", options: ["Mất giá", "Lên giá", "Ngang giá", "Không chịu ảnh hưởng"], answer: 0 },
    { question: "Theo Lý thuyết tiền lương hiệu quả, doanh nghiệp trả lương cao hơn mức cân bằng để làm gì?", options: ["Giảm tỷ lệ bỏ việc, tăng nỗ lực và chất lượng lao động", "Tuân thủ luật lương tối thiểu của chính phủ", "Tránh bị đánh thuế thu nhập doanh nghiệp", "Dễ dàng cắt giảm nhân sự khi suy thoái"], answer: 0 },
    { question: "Đường Tổng cung dài hạn (LRAS) phụ thuộc vào?", options: ["Công nghệ, vốn, lao động, tài nguyên", "Mức giá chung trong nền kinh tế", "Cung tiền của Ngân hàng trung ương", "Sở thích của người tiêu dùng"], answer: 0 },
    { question: "Nếu Ngân hàng trung ương muốn kiềm chế lạm phát đang tăng quá cao, họ nên áp dụng chính sách nào?", options: ["Chính sách tiền tệ thắt chặt (bán trái phiếu, tăng lãi suất)", "Chính sách tiền tệ mở rộng (in thêm tiền)", "Tăng chi tiêu chính phủ", "Giảm thuế cho hộ gia đình"], answer: 0 }
];

// Shuffle arrays helper to ensure random order
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

// Randomize options for each question so the correct answer isn't always '0' (A)
questions.forEach(q => {
    let correctAnswerText = q.options[q.answer];
    shuffle(q.options);
    q.answer = q.options.indexOf(correctAnswerText);
});
