// NutriFlow V36 — Static Catalogs, 12 Diets & 26-Nutrient Encyclopedia
    const ALLERGENS = [
      { id: 'seafood', label: 'Hải sản / Cá' },
      { id: 'dairy', label: 'Sữa động vật' },
      { id: 'egg', label: 'Trứng' },
      { id: 'peanut', label: 'Đậu phộng / Hạt' },
      { id: 'soy', label: 'Đậu nành' },
      { id: 'gluten', label: 'Gluten (Lúa mì)' }
    ];

    const CAT_ORDER = ['Thịt, cá & Đạm', 'Rau củ & Trái cây', 'Tinh bột & Đồ khô', 'Sữa, Hạt & Gia vị', 'Đồ uống & Calo ẩn', 'Món ăn hàng quán'];

    const MEAL_SLOTS = [
      { key: 'breakfast', label: 'Bữa sáng' },
      { key: 'lunch', label: 'Bữa trưa' },
      { key: 'snack', label: 'Bữa phụ' },
      { key: 'dinner', label: 'Bữa tối' }
    ];

    const DAYS = [
      { key: 'd01', week: 1, label: 'Ngày 1 (T2)', short: 'N1' },
      { key: 'd02', week: 1, label: 'Ngày 2 (T3)', short: 'N2' },
      { key: 'd03', week: 1, label: 'Ngày 3 (T4)', short: 'N3' },
      { key: 'd04', week: 1, label: 'Ngày 4 (T5)', short: 'N4' },
      { key: 'd05', week: 1, label: 'Ngày 5 (T6)', short: 'N5' },
      { key: 'd06', week: 1, label: 'Ngày 6 (T7)', short: 'N6' },
      { key: 'd07', week: 1, label: 'Ngày 7 (CN)', short: 'N7' },
      { key: 'd08', week: 2, label: 'Ngày 8 (T2)', short: 'N8' },
      { key: 'd09', week: 2, label: 'Ngày 9 (T3)', short: 'N9' },
      { key: 'd10', week: 2, label: 'Ngày 10 (T4)', short: 'N10' },
      { key: 'd11', week: 2, label: 'Ngày 11 (T5)', short: 'N11' },
      { key: 'd12', week: 2, label: 'Ngày 12 (T6)', short: 'N12' },
      { key: 'd13', week: 2, label: 'Ngày 13 (T7)', short: 'N13' },
      { key: 'd14', week: 2, label: 'Ngày 14 (CN)', short: 'N14' }
    ];

    const DIETS = [
      {
        id: 'eat-clean', name: 'Eat Clean', shortName: 'Eat Clean',
        tagline: 'Thực phẩm toàn phần, chế biến tối giản, dễ theo lâu dài',
        difficulty: 'Dễ', difficultyKey: 'easy', goals: ['fat-loss', 'muscle-gain', 'maintenance'],
        goalLabels: ['Giảm mỡ bền vững', 'Tăng cơ sạch', 'Giữ dáng'],
        macroRatio: { carb: 45, protein: 28, fat: 27 },
        microFocus: [{ key: 'fiber', label: 'Chất xơ', unit: 'g', target: 30, mode: 'min' }, { key: 'sodium', label: 'Natri (muối)', unit: 'mg', target: 2000, mode: 'max' }, { key: 'potassium', label: 'Kali', unit: 'mg', target: 3200, mode: 'min' }],
        mechanism: 'Ưu tiên thực phẩm nguyên bản, ít tinh chế công nghiệp, giữ nguyên chất xơ và vi chất tự nhiên. Cách nấu luộc, hấp, nướng, áp chảo ít dầu giúp giảm calo rỗng mà vẫn no lâu.',
        pros: 'Dễ áp dụng với cơm 3 miền và đồ ăn ngoài, không cắt cực đoan nhóm chất nào.',
        recommendedFoods: [{ group: 'Tinh bột chậm', items: ['Gạo lứt', 'Khoai lang', 'Yến mạch', 'Bánh mì nguyên cám'] }, { group: 'Đạm nạc', items: ['Ức gà', 'Cá lóc, cá hồi', 'Trứng gà', 'Tôm, đậu phụ'] }, { group: 'Rau & Chất béo tốt', items: ['Bông cải xanh, rau ngót', 'Quả bơ', 'Hạnh nhân, dầu ô liu'] }],
        avoidFoods: ['Đồ hộp nhiều phụ gia', 'Xúc xích, thịt nguội', 'Nước ngọt, trà sữa', 'Đồ chiên ngập dầu'],
        bestFor: ['Người mới bắt đầu ăn khoa học', 'Dân văn phòng muốn giảm mỡ bền vững'],
        medicalWarnings: ['Ăn "sạch" vẫn có thể tăng cân nếu vượt tổng calo mục tiêu (đặc biệt từ hạt, bơ và dầu).']
      },
      {
        id: 'keto', name: 'Keto (Ketogenic)', shortName: 'Keto',
        tagline: 'Cắt tinh bột cực thấp, tăng chất béo tốt để đốt mỡ qua ketosis',
        difficulty: 'Khó', difficultyKey: 'hard', goals: ['fat-loss', 'blood-sugar'],
        goalLabels: ['Giảm cân nhanh', 'Kiểm soát đường huyết'],
        macroRatio: { carb: 8, protein: 22, fat: 70 },
        microFocus: [{ key: 'netCarb', label: 'Net Carb (trần)', unit: 'g', target: 30, mode: 'max' }, { key: 'sodium', label: 'Natri điện giải', unit: 'mg', target: 2500, mode: 'min' }, { key: 'magnesium', label: 'Magie', unit: 'mg', target: 350, mode: 'min' }],
        mechanism: 'Giới hạn tinh bột ròng dưới 20–50g/ngày và nạp 70–75% năng lượng từ chất béo lành mạnh để gan chuyển hóa mỡ thành thể ketone.',
        pros: 'Giảm thèm ngọt rõ rệt, hạ đường huyết nhanh và giảm cân mạnh giai đoạn đầu.',
        recommendedFoods: [{ group: 'Chất béo tốt', items: ['Quả bơ', 'Dầu ô liu', 'Bơ lạt', 'Hạt macca, óc chó'] }, { group: 'Đạm giàu béo', items: ['Cá hồi, cá thu', 'Trứng gà', 'Đùi gà có da', 'Thịt bò, phô mai'] }, { group: 'Rau ít carb', items: ['Cải bó xôi', 'Bông cải trắng', 'Măng tây, bí ngòi'] }],
        avoidFoods: ['Cơm, bún, phở, bánh mì', 'Khoai, ngô, đường', 'Trái cây ngọt', 'Đậu nhiều tinh bột'],
        bestFor: ['Người muốn giảm cân ngắn hạn có kỷ luật cao', 'Người kháng insulin (có theo dõi y tế)'],
        medicalWarnings: ['Tuần 1–2 dễ bị "cúm Keto" — cần bù nước và điện giải.', 'Không tự áp dụng nếu bị bệnh thận, gan, tụy, tiểu đường tuýp 1 hoặc mang thai.']
      },
      {
        id: 'low-carb', name: 'Low-Carb linh hoạt', shortName: 'Low-Carb',
        tagline: 'Giảm tinh bột vừa phải (50–130g/ngày), tăng đạm & rau xanh',
        difficulty: 'Trung bình', difficultyKey: 'medium', goals: ['fat-loss', 'blood-sugar', 'muscle-gain'],
        goalLabels: ['Giảm mỡ bụng', 'Ổn định đường huyết', 'Dễ hòa nhập cơm nhà'],
        macroRatio: { carb: 20, protein: 35, fat: 45 },
        microFocus: [{ key: 'fiber', label: 'Chất xơ', unit: 'g', target: 28, mode: 'min' }, { key: 'sodium', label: 'Natri', unit: 'mg', target: 2300, mode: 'max' }, { key: 'potassium', label: 'Kali', unit: 'mg', target: 3000, mode: 'min' }],
        mechanism: 'Cắt giảm tinh bột tinh chế xuống mức vừa phải mà không cần ketosis khắc nghiệt. Lượng đạm cao giúp bảo vệ khối cơ khi giảm mỡ.',
        pros: 'Ít tác dụng phụ hơn Keto, vẫn ăn được ít cơm gạo lứt, khoai lang hoặc phở/bún ít bánh.',
        recommendedFoods: [{ group: 'Đạm chất lượng', items: ['Thịt bò, thịt thăn', 'Ức gà, cá, tôm', 'Trứng, đậu phụ'] }, { group: 'Rau & Quả ít ngọt', items: ['Rau muống, bí xanh', 'Ổi, dâu tây, quả bơ'] }],
        avoidFoods: ['Cơm trắng ăn nhiều bát', 'Bánh mì trắng, xôi, đồ ngọt', 'Nước ép đóng hộp'],
        bestFor: ['Người văn phòng muốn giảm mỡ bụng', 'Người tiền tiểu đường'],
        medicalWarnings: ['Có thể mệt nhẹ 3–5 ngày đầu khi giảm cơm; cần uống đủ nước và ăn nhiều rau.']
      },
      {
        id: 'mediterranean', name: 'Địa Trung Hải', shortName: 'Địa Trung Hải',
        tagline: 'Nền tảng thực vật, dầu ô liu, cá biển — số 1 về tim mạch',
        difficulty: 'Dễ', difficultyKey: 'easy', goals: ['heart-health', 'maintenance', 'fat-loss'],
        goalLabels: ['Bảo vệ tim mạch', 'Chống viêm', 'Sống khỏe lâu dài'],
        macroRatio: { carb: 47, protein: 18, fat: 35 },
        microFocus: [{ key: 'fiber', label: 'Chất xơ', unit: 'g', target: 32, mode: 'min' }, { key: 'omega3', label: 'Omega-3', unit: 'g', target: 2.0, mode: 'min' }, { key: 'sodium', label: 'Natri', unit: 'mg', target: 2000, mode: 'max' }],
        mechanism: 'Ưu tiên chất béo không bão hòa đơn (dầu ô liu), Omega-3 từ cá béo, chất xơ hòa tan từ đậu và ngũ cốc nguyên hạt.',
        pros: 'Được giới y khoa đánh giá cao nhất về tính bền vững, giảm nguy cơ tim mạch và đột quỵ.',
        recommendedFoods: [{ group: 'Chất béo tốt', items: ['Dầu ô liu', 'Hạt óc chó, hạnh nhân', 'Quả bơ'] }, { group: 'Cá & Đậu', items: ['Cá thu, cá hồi, cá lóc', 'Đậu gà, đậu lăng', 'Tôm'] }],
        avoidFoods: ['Thịt đỏ nhiều mỡ', 'Thịt chế biến sẵn', 'Bơ thực vật margarine', 'Đường tinh luyện'],
        bestFor: ['Người bảo vệ tim mạch, mỡ máu', 'Gia đình ăn chung lâu dài'],
        medicalWarnings: ['Dầu ô liu và các loại hạt giàu calo — cần đong bằng thìa khi đang giảm mỡ.']
      },
      {
        id: 'if-16-8', name: 'Nhịn ăn gián đoạn (IF 16:8)', shortName: 'IF 16:8',
        tagline: 'Nhịn 16 giờ, ăn trọn dinh dưỡng trong khung 8 giờ (11:30–19:30)',
        difficulty: 'Trung bình', difficultyKey: 'medium', goals: ['fat-loss', 'blood-sugar'],
        goalLabels: ['Giảm calo tự nhiên', 'Cải thiện độ nhạy insulin', 'Tiết kiệm thời gian'],
        macroRatio: { carb: 40, protein: 30, fat: 30 },
        microFocus: [{ key: 'fiber', label: 'Chất xơ (giữ no)', unit: 'g', target: 28, mode: 'min' }, { key: 'sodium', label: 'Natri', unit: 'mg', target: 2200, mode: 'max' }, { key: 'potassium', label: 'Kali điện giải', unit: 'mg', target: 3000, mode: 'min' }],
        mechanism: 'Kéo dài thời gian nhịn qua đêm giúp hạ nồng độ insulin nền, huy động mỡ dự trữ và tự nhiên giảm tổng calo nạp vào.',
        pros: 'Rất hợp người bận rộn, dễ kết hợp món ăn ngoài như phở ít bánh, bún chả hay mì Quảng.',
        recommendedFoods: [{ group: 'Giờ nhịn (16h)', items: ['Nước lọc', 'Trà xanh, cà phê đen không đường'] }, { group: 'Giờ ăn (8h)', items: ['Đạm nạc đủ lượng', 'Rau xanh giàu chất xơ', 'Tinh bột chậm'] }],
        avoidFoods: ['Ăn bù bằng đồ chiên rán, trà sữa trong khung 8h', 'Uống nước ngọt/sữa trong giờ nhịn'],
        bestFor: ['Người bận rộn không đói buổi sáng', 'Người muốn ít phải chia nhiều bữa'],
        medicalWarnings: ['Không dùng cho người dưới 18 tuổi, phụ nữ mang thai/cho con bú, người rối loạn ăn uống hoặc tiểu đường dùng insulin.']
      },
      {
        id: 'vegan', name: 'Thuần chay (Plant-Based)', shortName: 'Thuần chay',
        tagline: '100% thực vật giàu chất xơ, đạm từ đậu, hạt, nấm và ngũ cốc',
        difficulty: 'Trung bình', difficultyKey: 'medium', goals: ['heart-health', 'fat-loss', 'maintenance'],
        goalLabels: ['Giảm cholesterol xấu', 'Giàu chất xơ', 'Thân thiện môi trường'],
        macroRatio: { carb: 55, protein: 20, fat: 25 },
        microFocus: [{ key: 'b12', label: 'Vitamin B12', unit: 'µg', target: 2.4, mode: 'min' }, { key: 'calcium', label: 'Canxi', unit: 'mg', target: 1000, mode: 'min' }, { key: 'zinc', label: 'Kẽm', unit: 'mg', target: 10, mode: 'min' }, { key: 'iron', label: 'Sắt thực vật', unit: 'mg', target: 14, mode: 'min' }],
        mechanism: 'Loại bỏ hoàn toàn sản phẩm từ động vật, tận dụng mật độ chất xơ và chất chống oxy hóa cao từ thực vật để cải thiện hệ vi sinh đường ruột và giảm LDL.',
        pros: 'Hàm lượng chất xơ rất cao, chi phí thực phẩm mềm hơn đạm động vật cao cấp.',
        recommendedFoods: [{ group: 'Đạm thực vật', items: ['Đậu phụ (Tàu hũ)', 'Đậu nành Nhật', 'Đậu gà, đậu lăng'] }, { group: 'Bổ sung thiết yếu', items: ['Sữa đậu nành bổ sung B12', 'Hạt chia, nấm hương'] }],
        avoidFoods: ['Thịt, cá, hải sản, trứng, sữa động vật', 'Đồ chay giả mặn siêu chế biến nhiều dầu'],
        bestFor: ['Người ăn chay trường hoặc muốn giảm mỡ máu'],
        medicalWarnings: ['Bắt buộc theo dõi và bổ sung Vitamin B12; kết hợp đa dạng đậu + ngũ cốc để đủ axit amin thiết yếu.']
      },
      {
        id: 'dash', name: 'DASH (Hạ huyết áp)', shortName: 'DASH',
        tagline: 'Giảm muối (natri), tăng Kali – Canxi – Magie bảo vệ huyết áp',
        difficulty: 'Dễ', difficultyKey: 'easy', goals: ['heart-health', 'maintenance', 'fat-loss'],
        goalLabels: ['Hạ huyết áp', 'Bảo vệ tim mạch', 'Cân bằng cho cả nhà'],
        macroRatio: { carb: 53, protein: 20, fat: 27 },
        microFocus: [{ key: 'sodium', label: 'Natri (trần thấp)', unit: 'mg', target: 1500, mode: 'max' }, { key: 'potassium', label: 'Kali hạ áp', unit: 'mg', target: 4000, mode: 'min' }, { key: 'calcium', label: 'Canxi', unit: 'mg', target: 1000, mode: 'min' }, { key: 'fiber', label: 'Chất xơ', unit: 'g', target: 30, mode: 'min' }],
        mechanism: 'Cắt giảm natri dưới 2.300mg/ngày (lý tưởng 1.500mg/ngày) đồng thời tăng khoáng chất giúp giãn mạch (Kali, Canxi, Magie).',
        pros: 'Hiệu quả hạ huyết áp được chứng minh lâm sàng rõ rệt, cực kỳ an toàn cho cả gia đình.',
        recommendedFoods: [{ group: 'Giàu Kali & Magie', items: ['Chuối, cam, khoai lang', 'Rau lá xanh, đậu hạt không muối'] }, { group: 'Sữa ít béo & Đạm nạc', items: ['Sữa tươi/sữa chua ít béo', 'Cá, ức gà bỏ da'] }],
        avoidFoods: ['Muối, nước mắm chấm đẫm', 'Dưa cà muối, mì gói, đồ hộp'],
        bestFor: ['Người tiền tăng huyết áp hoặc tăng huyết áp', 'Người trung niên & cao tuổi'],
        medicalWarnings: ['Người bệnh thận mạn cần hỏi bác sĩ trước khi tăng Kali; không tự ý ngưng thuốc huyết áp.']
      },
      // --- 5 NEW SPECIALIZED DIETS FOR MỐC 2 (TOTAL = 12) ---
      {
        id: 'high-protein', name: 'High-Protein Thể hình', shortName: 'High-Protein',
        tagline: 'Giàu đạm (1.6–2.2g/kg) tối ưu tăng cơ nạc và giữ cơ khi siết mỡ',
        difficulty: 'Dễ', difficultyKey: 'easy', goals: ['muscle-gain', 'fat-loss'],
        goalLabels: ['Tăng cơ nạc', 'Giữ cơ khi siết mỡ', 'No lâu'],
        macroRatio: { carb: 35, protein: 40, fat: 25 },
        microFocus: [{ key: 'fiber', label: 'Chất xơ tiêu hóa', unit: 'g', target: 28, mode: 'min' }, { key: 'potassium', label: 'Kali phục hồi cơ', unit: 'mg', target: 3500, mode: 'min' }, { key: 'sodium', label: 'Natri', unit: 'mg', target: 2300, mode: 'max' }],
        mechanism: 'Duy trì tỷ lệ đạm 35–40% tổng calo kết hợp tinh bột chậm quanh buổi tập để kích thích tổng hợp protein cơ bắp (MPS) và tăng hiệu ứng sinh nhiệt thức ăn (TEF).',
        pros: 'Rất no, hạn chế mất cơ tối đa khi thâm hụt calo, phù hợp người tập tạ/chạy bộ.',
        recommendedFoods: [{ group: 'Đạm nạc mật độ cao', items: ['Ức gà, thịt bò thăn', 'Cá lóc, cá hồi, tôm', 'Trứng gà, sữa chua Hy Lạp'] }, { group: 'Tinh bột phục hồi', items: ['Gạo lứt, khoai lang, yến mạch', 'Bún gạo lứt'] }],
        avoidFoods: ['Bỏ tinh bột hoàn toàn khi tập nặng', 'Đồ ngọt công nghiệp ít đạm'],
        bestFor: ['Người tập gym, thể thao 3–6 buổi/tuần', 'Người muốn giảm mỡ nhưng giữ vóc dáng săn chắc'],
        medicalWarnings: ['Cần uống đủ nước (35–45ml/kg) và ăn đủ rau chất xơ; người có bệnh thận nền cần tham khảo bác sĩ trước khi ăn đạm cao.']
      },
      {
        id: 'pescatarian', name: 'Pescatarian (Cá & Thực vật)', shortName: 'Pescatarian',
        tagline: 'Bỏ thịt đỏ & gia cầm, lấy đạm từ cá, hải sản, trứng sữa và đậu',
        difficulty: 'Dễ', difficultyKey: 'easy', goals: ['heart-health', 'maintenance', 'fat-loss'],
        goalLabels: ['Giàu Omega-3', 'Nhẹ tiêu hóa', 'Tốt cho tim & não'],
        macroRatio: { carb: 46, protein: 24, fat: 30 },
        microFocus: [{ key: 'omega3', label: 'Omega-3', unit: 'g', target: 2.2, mode: 'min' }, { key: 'vitD', label: 'Vitamin D', unit: 'µg', target: 15, mode: 'min' }, { key: 'b12', label: 'Vitamin B12', unit: 'µg', target: 2.4, mode: 'min' }, { key: 'fiber', label: 'Chất xơ', unit: 'g', target: 30, mode: 'min' }],
        mechanism: 'Kết hợp nền tảng thực vật với cá và hải sản (cá lóc, cá thu, cá hồi, tôm, hến) giúp cắt giảm chất béo bão hòa từ thịt đỏ mà vẫn đủ B12, sắt và Omega-3.',
        pros: 'Dễ duy trì hơn thuần chay, cực hợp ẩm thực ven biển miền Trung và sông nước miền Nam.',
        recommendedFoods: [{ group: 'Cá & Hải sản', items: ['Cá lóc, cá diêu hồng', 'Cá thu, cá hồi', 'Tôm tươi, thịt hến'] }, { group: 'Thực vật & Trứng sữa', items: ['Rau xanh, đậu hạt', 'Trứng, sữa chua, dầu ô liu'] }],
        avoidFoods: ['Thịt heo, thịt bò, thịt gà', 'Cá biển lớn tích tụ thủy ngân ăn quá thường xuyên'],
        bestFor: ['Người muốn giảm thịt đỏ vì tim mạch/mỡ máu', 'Người thích ăn cá và hải sản'],
        medicalWarnings: ['Ưu tiên đa dạng cá nhỏ và cá nước ngọt (cá lóc, cá diêu hồng, cá nục); phụ nữ mang thai cần tránh cá chứa thủy ngân cao.']
      },
      {
        id: 'lacto-ovo', name: 'Chay trứng sữa (Lacto-Ovo)', shortName: 'Chay trứng sữa',
        tagline: 'Không thịt cá nhưng giữ trứng và sữa — linh hoạt, dễ đủ đạm & B12',
        difficulty: 'Dễ', difficultyKey: 'easy', goals: ['maintenance', 'heart-health', 'fat-loss'],
        goalLabels: ['Chay linh hoạt', 'Đủ đạm & Canxi', 'Dễ áp dụng'],
        macroRatio: { carb: 50, protein: 22, fat: 28 },
        microFocus: [{ key: 'calcium', label: 'Canxi', unit: 'mg', target: 1000, mode: 'min' }, { key: 'iron', label: 'Sắt', unit: 'mg', target: 14, mode: 'min' }, { key: 'b12', label: 'Vitamin B12', unit: 'µg', target: 2.4, mode: 'min' }, { key: 'folate', label: 'Folate (B9)', unit: 'µg', target: 400, mode: 'min' }],
        mechanism: 'Loại bỏ thịt và hải sản nhưng giữ lại trứng gà, sữa tươi, sữa chua và phô mai kết hợp đậu nấm giúp dễ đạt đủ axit amin thiết yếu và Vitamin B12 hơn thuần chay.',
        pros: 'Rất dễ theo cho người mới chuyển sang ăn chay, ít nguy cơ thiếu B12 và Canxi.',
        recommendedFoods: [{ group: 'Đạm chay hoàn chỉnh', items: ['Trứng gà', 'Sữa chua không đường, sữa ít béo', 'Đậu phụ, đậu gà, đậu lăng'] }, { group: 'Rau & Hạt', items: ['Nấm, cải bó xôi', 'Hạt chia, óc chó, hạnh nhân'] }],
        avoidFoods: ['Thịt, cá, hải sản', 'Đồ chay chiên nhiều dầu và tinh bột tinh chế'],
        bestFor: ['Người muốn ăn chay nhưng vẫn cần đủ đạm tập luyện', 'Người ăn chay kỳ hoặc mới bắt đầu'],
        medicalWarnings: ['Vẫn cần chú ý nguồn sắt (ăn rau xanh/đậu kèm cam giàu Vitamin C để tăng hấp thu sắt).']
      },
      {
        id: 'low-gi', name: 'Low-GI (Đường huyết / Thai kỳ)', shortName: 'Low-GI',
        tagline: 'Ưu tiên thực phẩm chỉ số đường huyết thấp (GI dưới 55), ổn định đường sau ăn',
        difficulty: 'Trung bình', difficultyKey: 'medium', goals: ['blood-sugar', 'fat-loss', 'maintenance'],
        goalLabels: ['Ổn định đường huyết', 'Tiền tiểu đường', 'Giảm cơn buồn ngủ sau ăn'],
        macroRatio: { carb: 40, protein: 28, fat: 32 },
        microFocus: [{ key: 'fiber', label: 'Chất xơ hòa tan', unit: 'g', target: 32, mode: 'min' }, { key: 'addedSugar', label: 'Đường thêm (trần)', unit: 'g', target: 15, mode: 'max' }, { key: 'folate', label: 'Folate (Thai kỳ)', unit: 'µg', target: 600, mode: 'min' }, { key: 'magnesium', label: 'Magie', unit: 'mg', target: 350, mode: 'min' }],
        mechanism: 'Thay thế tinh bột hấp thu nhanh bằng gạo lứt, yến mạch, khoai lang, các loại đậu và áp dụng thứ tự ăn (Rau trước -> Đạm/Béo -> Tinh bột sau) để làm phẳng đỉnh đường huyết sau bữa ăn.',
        pros: 'Không cần cắt bỏ tinh bột khắc nghiệt nhưng vẫn kiểm soát đường huyết và năng lượng ổn định cả ngày.',
        recommendedFoods: [{ group: 'Tinh bột GI thấp', items: ['Yến mạch nguyên hạt', 'Gạo lứt, đậu gà, đậu lăng', 'Khoai lang luộc vừa chín'] }, { group: 'Rau & Quả GI thấp', items: ['Ổi, táo, cam, dâu tây', 'Rau xanh giàu chất xơ'] }],
        avoidFoods: ['Cơm trắng ăn một mình, cháo trắng nhừ', 'Nước ép trái cây, nước ngọt, bánh kẹo'],
        bestFor: ['Người tiền tiểu đường, tiểu đường tuýp 2', 'Mẹ bầu tiểu đường thai kỳ (theo dõi cùng bác sĩ)', 'Người hay buồn ngủ sau bữa trưa'],
        medicalWarnings: ['Nếu đang dùng thuốc hạ đường huyết hoặc mang thai bị tiểu đường thai kỳ, cần đo đường huyết sau ăn 1–2 giờ và tuân theo chỉ định bác sĩ.']
      },
      {
        id: 'low-fodmap', name: 'Low-FODMAP (Ruột kích thích / IBS)', shortName: 'Low-FODMAP',
        tagline: 'Giảm đường lên men gây chướng bụng, đầy hơi cho người hội chứng ruột kích thích',
        difficulty: 'Khó', difficultyKey: 'hard', goals: ['gut-health', 'maintenance'],
        goalLabels: ['Giảm đầy hơi chướng bụng', 'Hỗ trợ IBS', 'Êm dịu tiêu hóa'],
        macroRatio: { carb: 42, protein: 28, fat: 30 },
        microFocus: [{ key: 'fiber', label: 'Chất xơ dịu nhẹ', unit: 'g', target: 25, mode: 'min' }, { key: 'sodium', label: 'Natri', unit: 'mg', target: 2000, mode: 'max' }, { key: 'potassium', label: 'Kali', unit: 'mg', target: 3000, mode: 'min' }],
        mechanism: 'Tạm thời loại bỏ các nhóm carbohydrate chuỗi ngắn dễ lên men trong ruột (hành tây, tỏi nhiều, lúa mì, sữa giàu lactose, táo/lê/đậu hạt nhiều) trong 2–6 tuần rồi thử nạp lại từng nhóm để tìm tác nhân kích ứng.',
        pros: 'Giảm rõ rệt triệu chứng đau quặn bụng, đầy hơi ở người bị hội chứng ruột kích thích (IBS).',
        recommendedFoods: [{ group: 'Tinh bột & Quả êm bụng', items: ['Cơm, bún gạo, khoai lang nhỏ', 'Cam, dâu tây, chuối vừa chín'] }, { group: 'Đạm & Rau ít FODMAP', items: ['Ức gà, thịt thăn, cá, trứng', 'Bầu, bí xanh, cải bó xôi, dưa leo'] }],
        avoidFoods: ['Tỏi, hành tây ăn nhiều, bông cải trắng', 'Táo, xoài, sữa tươi nhiều lactose', 'Đậu hạt ăn khẩu phần lớn'],
        bestFor: ['Người bị hội chứng ruột kích thích (IBS), hay đầy hơi chướng bụng sau ăn'],
        medicalWarnings: ['Low-FODMAP chỉ nên áp dụng giai đoạn loại trừ ngắn hạn (2–6 tuần) rồi tái nạp dần có hướng dẫn của bác sĩ tiêu hóa/chuyên gia dinh dưỡng để không làm nghèo hệ vi sinh đường ruột.']
      }
    ];

    const NUTRIENT_GUIDE = [
      {
        id: 'protein', group: 'macro', name: 'Protein (Chất đạm)', unit: 'g', metricKey: 'protein', mode: 'min',
        badge: 'Đa lượng thiết yếu • 4 kcal/g',
        summary: 'Vật liệu xây dựng cơ bắp, enzyme, hormone, kháng thể miễn dịch và giúp no lâu nhất trong 3 nhóm đa lượng.',
        mechanism: 'Protein được phân giải thành 20 loại axit amin (trong đó 9 loại thiết yếu cơ thể không tự tổng hợp được). Ăn đủ đạm kích thích tổng hợp protein cơ bắp (MPS), tăng hiệu ứng sinh nhiệt thức ăn (TEF ~20–30% calo đạm bị đốt ngay khi tiêu hóa) và giữ khối cơ nạc khi bạn giảm mỡ.',
        rdaFn: (p) => {
          const w = p.weight || 68;
          const minG = Math.round(w * 1.2);
          const optLow = Math.round(w * 1.6);
          const optHigh = Math.round(w * 2.0);
          return { target: optLow, text: `Người ít vận động: ~${Math.round(w * 0.8)}–${minG}g/ngày (0.8–1.2g/kg). Giảm mỡ giữ cơ / tập luyện (${w}kg): ${optLow}–${optHigh}g/ngày (1.6–2.0g/kg).` };
        },
        unitGuide: 'Trên nhãn thường ghi theo 100g sống hoặc chín. Lưu ý: 100g ức gà/thịt nạc sống (~22–23g đạm) sau khi luộc/áp chảo còn ~75g chín (tức 100g chín có tới ~30g đạm). 1 quả trứng gà cỡ vừa (50g) ≈ 6.3g đạm; 1 miếng đậu phụ (100g) ≈ 8–10g đạm.',
        tips: [
          'Chia đều lượng đạm thành 3–4 bữa (mỗi bữa 25–40g đạm) thay vì dồn hết vào bữa tối để tối ưu tổng hợp cơ bắp.',
          'Người ăn thuần chay nên kết hợp đa dạng nhóm Đậu (đậu phụ, tempeh, đậu gà, đậu lăng) với Ngũ cốc (gạo lứt, yến mạch) trong cùng ngày để đủ 9 axit amin thiết yếu.',
          'Ưu tiên chế biến hấp, luộc, áp chảo ít dầu để giữ nguyên chất lượng đạm mà không đội thêm calo từ mỡ chiên.'
        ],
        warnings: [
          'Thiếu đạm kéo dài: mất cơ, rụng tóc, móng dễ gãy, nhanh đói vặt, sức đề kháng kém và chậm phục hồi sau tập.',
          'Lưu ý y khoa: Người khỏe mạnh ăn tới 2.0–2.2g/kg vẫn an toàn khi uống đủ nước (35–40ml/kg). Tuy nhiên, người có bệnh thận mạn (CKD) cần tuân thủ mức đạm riêng theo chỉ định bác sĩ.'
        ]
      },
      {
        id: 'fiber', group: 'macro', name: 'Chất xơ (Fiber)', unit: 'g', metricKey: 'fiber', mode: 'min',
        badge: 'Đa lượng bảo vệ ruột • ~2 kcal/g',
        summary: 'Phần thực vật không tiêu hóa ở ruột non — "thức ăn" nuôi lợi khuẩn đường ruột, làm chậm tăng đường huyết và hạ cholesterol xấu (LDL).',
        mechanism: 'Gồm 2 loại: (1) Xơ hòa tan (yến mạch, hạt chia, đậu, ổi, táo) tạo lớp gel nhớt làm chậm hấp thu đường và bám giữ axit mật giúp hạ LDL; (2) Xơ không hòa tan (rau lá xanh, vỏ gạo lứt, cám lúa mì) tạo khối phân mềm, kích thích nhu động ruột chống táo bón.',
        rdaFn: (p) => {
          const t = p.gender === 'female' ? 25 : 32;
          return { target: t, text: `Khuyến nghị chuẩn: ~14g xơ / mỗi 1.000 kcal. Với hồ sơ hiện tại: mục tiêu ${t}–38g/ngày (phụ nữ ≥25g, nam giới ≥30–38g).` };
        },
        unitGuide: '1 bát rau xanh luộc (~100g) chỉ cho khoảng 2–3.5g xơ; 1 bát cơm gạo lứt (150g) ≈ 2.7g xơ; 1 thìa canh hạt chia (12g) ≈ 4.1g xơ; 1/2 chén đậu gà/đậu lăng chín (100g) ≈ 7.5–8g xơ.',
        tips: [
          'Áp dụng thứ tự ăn: ăn rau xanh trước tinh bột 5 phút để tạo "lưới chất xơ" giúp giảm 20–30% đỉnh đường huyết sau bữa ăn.',
          'Khi tăng chất xơ từ mức thấp lên 30g/ngày, hãy tăng từ từ 3–5g mỗi tuần và uống kèm đủ nước để tránh đầy hơi hoặc táo bón ngược.',
          'Ăn nguyên quả (ổi, táo, cam có múi) thay vì ép lấy nước vì nước ép đã loại bỏ gần hết chất xơ.'
        ],
        warnings: [
          'Thiếu xơ: táo bón mạn tính, đường huyết dao động mạnh gây buồn ngủ sau ăn trưa, nhanh đói và tăng nguy cơ mỡ máu.',
          'Người đang bị hội chứng ruột kích thích (IBS) hoặc viêm ruột cấp nên ưu tiên nguồn xơ dịu nhẹ (Low-FODMAP như yến mạch, hạt chia, cải bó xôi, bầu bí) thay vì ăn quá nhiều đậu sống vỏ hay hành tỏi.'
        ]
      },
      {
        id: 'carb', group: 'macro', name: 'Tinh bột (Carb & GI/GL)', unit: 'g', metricKey: 'carb', mode: 'min',
        badge: 'Nguồn năng lượng chính • 4 kcal/g',
        summary: 'Nhiên liệu ưu tiên của não bộ và cơ bắp cường độ cao; chất lượng tinh bột (chỉ số GI và độ nguyên cám) quan trọng hơn việc cắt bỏ hoàn toàn.',
        mechanism: 'Tinh bột chuyển hóa thành glucose đi vào máu và dự trữ thành glycogen trong cơ và gan. Tinh bột tinh chế (GI > 70 như cơm trắng ăn đơn độc, bánh mì trắng, nước ngọt) làm insulin tăng vọt rồi tụt nhanh gây thèm ăn; tinh bột chậm (GI ≤ 55 như gạo lứt, yến mạch, khoai lang, đậu) giải phóng năng lượng đều suốt 3–4 giờ.',
        rdaFn: (p) => {
          const m = calcMetrics();
          const d = getDiet(state.selectedDietId);
          const g = Math.round((m.targetKcal * (d.macroRatio.carb / 100)) / 4);
          return { target: g, text: `Theo chế độ ${d.shortName} (${d.macroRatio.carb}% calo): khoảng ${g}g/ngày. Người tập nặng cần 3–5g/kg; người ăn Keto giữ Net Carb dưới 20–30g/ngày.` };
        },
        unitGuide: '1 bát cơm trắng lưng (150g chín) ≈ 42g Carb (~195 kcal); 1 củ khoai lang vừa (150g) ≈ 30g Carb; 1 tô phở/bún thường (150–180g bánh) ≈ 40–50g Carb. Net Carb = Tổng Carb − Chất xơ.',
        tips: [
          'Cơm/khoai nấu chín để nguội tủ lạnh rồi hâm nóng nhẹ giúp tăng tinh bột kháng (Resistant Starch), hạ chỉ số GI đáng kể.',
          'Không bao giờ ăn tinh bột "trần" một mình — luôn ghép với đạm, chất béo tốt và rau để làm chậm tốc độ hấp thu đường.',
          'Đặt phần lớn tinh bột quanh khung giờ tập luyện (trước tập 1–2h hoặc ngay sau tập) để phục hồi glycogen cơ.'
        ],
        warnings: [
          'Cắt tinh bột quá đột ngột khi tập nặng dễ gây hoa mắt, hụt sức, cáu gắt và rối loạn giấc ngủ.',
          'Người tiền tiểu đường hoặc tiểu đường thai kỳ cần ưu tiên thực phẩm GI ≤ 55 và theo dõi đường huyết sau ăn 1–2 giờ.'
        ]
      },
      {
        id: 'omega3', group: 'macro', name: 'Chất béo tốt & Omega-3', unit: 'g', metricKey: 'omega3', mode: 'min',
        badge: 'Kháng viêm & Bảo vệ tim não • 9 kcal/g',
        summary: 'Chất béo không phải kẻ thù — cơ thể cần chất béo không bão hòa (đặc biệt Omega-3 EPA/DHA) để hấp thu vitamin A, D, E, K, tổng hợp hormone và kháng viêm mạch máu.',
        mechanism: 'Omega-3 gồm ALA (từ thực vật: hạt chia, hạt óc chó) và EPA/DHA (từ cá béo: cá hồi, cá thu, cá nục, cá bớp). EPA/DHA giúp hạ triglyceride máu, giảm viêm khớp, bảo vệ võng mạc và chức năng não bộ; trong khi tỷ lệ chuyển đổi từ ALA sang EPA/DHA ở người chỉ khoảng 5–10%.',
        rdaFn: (p) => ({ target: p.gender === 'female' ? 1.1 : 1.6, text: 'Omega-3 tổng khuyến nghị: Nữ ≥1.1g/ngày, Nam ≥1.6g/ngày (trong đó nên ăn tối thiểu 2 bữa cá béo/tuần để đạt 250–500mg EPA+DHA/ngày). Tổng chất béo nên chiếm 25–35% tổng calo.' }),
        unitGuide: '100g cá hồi ≈ 2.2g Omega-3; 100g cá thu/cá nục ≈ 1.1–1.8g Omega-3; 1 thìa canh hạt chia (12g) ≈ 2.1g ALA; 1 nắm nhỏ hạt óc chó (20g) ≈ 1.8g ALA. Lưu ý: 1 thìa canh dầu ăn (14g) chứa tới ~120 kcal!',
        tips: [
          'Hấp, nướng giấy bạc hoặc áp chảo lửa vừa với cá béo để không làm oxy hóa Omega-3; hạn chế chiên ngập dầu nhiệt độ cao.',
          'Dùng dầu ô liu nguyên chất (Extra Virgin) để trộn salad hoặc rưới sau khi tắt bếp; dùng dầu lạc/dầu gạo chịu nhiệt tốt hơn khi xào.',
          'Đo dầu ăn bằng thìa cà phê (5ml ≈ 45 kcal) thay vì rót thẳng từ chai — đây là cách cắt 150–250 kcal ẩn dễ nhất khi nấu cơm Việt.'
        ],
        warnings: [
          'Ăn quá ít chất béo (<20% tổng calo kéo dài) gây khô da, rụng tóc, rối loạn nội tiết (đặc biệt chu kỳ kinh nguyệt ở nữ) và kém hấp thu Vitamin D.',
          'Tránh chất béo chuyển hóa (trans fat trong bánh quy công nghiệp, dầu chiên đi chiên lại) và giữ chất béo bão hòa (mỡ động vật, nước cốt dừa đặc) dưới 10% tổng calo.'
        ]
      },
      {
        id: 'addedSugar', group: 'macro', name: 'Đường bổ sung (Added Sugar)', unit: 'g', metricKey: 'addedSugar', mode: 'max',
        badge: 'Nhóm cần kiểm soát trần • Calo rỗng',
        summary: 'Đường tinh luyện, sữa đặc, siro và đường nêm thêm vào đồ uống/nước sốt — không mang lại vi chất nhưng gây tăng đường huyết, tích mỡ nội tạng và gan nhiễm mỡ.',
        mechanism: 'Khác với đường tự nhiên nằm trong ma trận chất xơ của trái cây nguyên quả, đường bổ sung (đặc biệt dạng lỏng trong trà sữa, cà phê sữa đá, nước ngọt) hấp thu cực nhanh vào gan, thúc đẩy tổng hợp mỡ mới (de novo lipogenesis) và làm tăng triglyceride.',
        rdaFn: (p) => {
          const cap = p.gender === 'female' ? 25 : 30;
          return { target: cap, text: `Trần tối đa theo WHO / AHA: Nữ ≤ 25g/ngày (~6 thìa cà phê), Nam ≤ 30–36g/ngày. Lý tưởng cho giảm mỡ & Low-GI: dưới 15g/ngày.` };
        },
        unitGuide: '1 ly trà sữa trân châu đường đen (450ml) ≈ 45–75g đường (vượt gấp đôi trần cả ngày!); 1 ly cà phê sữa đá (220ml) ≈ 20–23g đường; 1 thìa canh tương đen (15g) ≈ 5g đường; 1 chén nước mắm chua ngọt (30ml) ≈ 4.5g đường.',
        tips: [
          'Đổi cà phê sữa đá sang cà phê đen/sữa tươi không đường hoặc dặn "nửa sữa đặc" cắt ngay 10–12g đường mỗi sáng.',
          'Nấu món kho/canh chua Việt dùng vị ngọt tự nhiên từ cà chua, dứa, hành tây hoặc nước dừa tươi thay vì nêm 1–2 thìa đường cát.',
          'Đọc kỹ nhãn siêu thị: các tên gọi khác của đường gồm HFCS (sirô bắp), sucrose, dextrose, maltose, mật mía, nước cốt đường.'
        ],
        warnings: [
          'Vượt trần đường bổ sung thường xuyên làm tăng mạnh nguy cơ tiểu đường tuýp 2, gan nhiễm mỡ không do rượu (NAFLD), mụn viêm và lão hóa da sớm.',
          'Cẩn trọng với đồ uống dán nhãn "tốt cho sức khỏe" như sữa chua uống có đường, trà đóng chai hay sinh tố cho nhiều sữa đặc.'
        ]
      },
      {
        id: 'sodium', group: 'mineral', name: 'Natri (Sodium / Muối ăn)', unit: 'mg', metricKey: 'sodium', mode: 'max',
        badge: 'Khoáng chất điện giải • Cần giới hạn trần',
        summary: 'Duy trì áp suất thẩm thấu, dẫn truyền thần kinh và co cơ — nhưng người Việt trung bình đang nạp gần gấp đôi mức khuyến nghị do thói quen dùng nước mắm, hạt nêm và nước dùng phở/bún.',
        mechanism: '1g muối ăn (NaCl) chứa ~400mg Natri. Thừa Natri kéo nước vào lòng mạch làm tăng thể tích máu, trực tiếp đẩy huyết áp lên cao, gây phù giữ nước (khiến cân nặng nhảy +1–2kg sau một bữa lẩu/nhậu) và tăng gánh nặng lọc cho thận.',
        rdaFn: () => ({ target: 2000, text: 'Khuyến nghị WHO: tối đa 2.000mg Natri/ngày (≈ 5g muối, chưa đầy 1 thìa cà phê muối). Người tăng huyết áp / ăn DASH: lý tưởng ≤ 1.500mg/ngày. Người ăn Keto tuần đầu hoặc đổ mồ hôi rất nhiều: 3.000–4.000mg/ngày.' }),
        unitGuide: '1 thìa cà phê hạt nêm (5g) ≈ 925mg Natri; 1 thìa canh dầu hào (15g) ≈ 410mg Natri; 1 thìa cà phê mắm tôm (5g) ≈ 230mg Natri; 1 tô phở/bún ăn hết cả nước dùng có thể chứa 1.800–2.500mg Natri!',
        tips: [
          'Quy tắc "3 Giảm" trong bếp Việt: Nêm nhạt khi nấu — Pha loãng nước chấm với chanh/nước ấm — Không húp hết nước dùng phở/bún/lẩu.',
          'Tăng hương vị tự nhiên bằng chanh, tắc, gừng, sả, nghệ, tiêu đen và rau thơm giúp cắt 40% muối mà món ăn vẫn đậm đà.',
          'Tăng thực phẩm giàu Kali (chuối, khoai lang, rau lá xanh, nước dừa) giúp thận đào thải Natri dư hiệu quả hơn.'
        ],
        warnings: [
          'Dư Natri kéo dài là nguyên nhân hàng đầu gây tăng huyết áp, đột quỵ, sỏi thận và loãng xương (do kéo Canxi thải qua nước tiểu).',
          'Thiếu Natri (hạ natri máu): dễ gặp ở người mới vào Keto hoặc chạy marathon chỉ uống nước lọc không bù điện giải — gây đau đầu, chuột rút, mệt lả.'
        ]
      },
      {
        id: 'potassium', group: 'mineral', name: 'Kali (Potassium)', unit: 'mg', metricKey: 'potassium', mode: 'min',
        badge: 'Khoáng chất hạ áp & Phục hồi cơ',
        summary: 'Đối trọng sinh học của Natri: giúp giãn mạch máu, hạ huyết áp tự nhiên, ngăn chuột rút cơ bắp và ổn định nhịp tim.',
        mechanism: 'Kali nằm chủ yếu bên trong tế bào, phối hợp với Natri ở bên ngoài tạo bơm Na+/K+ giúp co cơ và truyền xung thần kinh. Khi tỷ lệ Kali/Natri trong khẩu phần cao (như chế độ DASH), thận bài tiết Natri tốt hơn và thành mạch mềm dẻo hơn.',
        rdaFn: (p) => {
          const t = p.gender === 'female' ? 2600 : 3400;
          return { target: t, text: `Nhu cầu người trưởng thành: Nữ ≥ 2.600mg/ngày, Nam ≥ 3.400mg/ngày. Chế độ DASH hạ huyết áp đặt mục tiêu 3.500–4.700mg/ngày từ thực phẩm tươi.` };
        },
        unitGuide: '1 củ khoai lang vừa (150g) ≈ 500–650mg Kali; 1 quả chuối (100g) ≈ 358mg; 1 quả dừa tươi (300ml) ≈ 750mg; 100g bơ sáp ≈ 485mg; 100g rau cải bó xôi/măng tươi ≈ 480–550mg.',
        tips: [
          'Ưu tiên hấp, xào nhanh hoặc ăn canh lấy cả nước vì Kali tan mạnh trong nước luộc rau.',
          'Uống 1 quả dừa tươi không đường hoặc ăn chuối/khoai lang sau buổi tập ra nhiều mồ hôi giúp bù Kali tự nhiên cực tốt.',
          'Ăn ít nhất 400g rau củ + 1–2 phần trái cây tươi mỗi ngày là cách chắc chắn nhất để đạt đủ Kali.'
        ],
        warnings: [
          'Thiếu Kali: hay bị chuột rút bắp chân về đêm, mệt mỏi cơ bắp, táo bón và huyết áp khó ổn định.',
          'Cảnh báo quan trọng: Người suy thận mạn (CKD) hoặc đang dùng thuốc lợi tiểu giữ kali / thuốc huyết áp nhóm ACEi/ARB tuyệt đối không tự ý uống viên bổ sung Kali mà phải hỏi bác sĩ.'
        ]
      },
      {
        id: 'calcium', group: 'mineral', name: 'Canxi (Calcium)', unit: 'mg', metricKey: 'calcium', mode: 'min',
        badge: 'Xương khớp, Răng & Co cơ',
        summary: 'Khoáng chất dồi dào nhất trong cơ thể (99% ở xương và răng), đồng thời đóng vai trò then chốt trong co cơ, đông máu và dẫn truyền thần kinh.',
        mechanism: 'Nếu khẩu phần thiếu Canxi kéo dài, cơ thể sẽ rút Canxi từ kho xương để giữ nồng độ Canxi máu ổn định, dẫn đến giảm mật độ xương và loãng xương sớm. Hấp thu Canxi ở ruột phụ thuộc trực tiếp vào Vitamin D.',
        rdaFn: (p) => {
          const age = p.age || 28;
          const t = (p.gender === 'female' ? age >= 51 : age >= 71) ? 1200 : 1000;
          return { target: t, text: `Người trưởng thành 19–50 tuổi: 1.000mg/ngày. Phụ nữ >50 tuổi, nam >70 tuổi hoặc mẹ bầu/cho con bú: 1.000–1.200mg/ngày.` };
        },
        unitGuide: '1 hộp sữa chua / ly sữa (200–240ml) ≈ 240–300mg Canxi; 100g đậu phụ (đông bằng muối canxi) ≈ 200–250mg; 1 ly sữa hạt/đậu nành bổ sung Canxi (240ml) ≈ 280–430mg; 100g cải thìa/rau lá xanh đậm ≈ 100–150mg; 1 thìa hạt chia (15g) ≈ 95mg.',
        tips: [
          'Cơ thể chỉ hấp thu tối đa khoảng 500mg Canxi mỗi lần — hãy chia nhỏ nguồn Canxi ra 2–3 bữa trong ngày.',
          'Luôn đảm bảo đủ Vitamin D (nắng sáng 15 phút hoặc cá béo/trứng) để Canxi gắn được vào xương.',
          'Người thuần chay hoặc bất dung nạp lactose có thể đạt đủ Canxi dễ dàng qua đậu phụ, tempeh, tàu hũ ky, cải thìa, hạt chia và sữa đậu nành bổ sung Canxi.'
        ],
        warnings: [
          'Thiếu Canxi: chuột rút, tê bì đầu ngón tay, mật độ xương giảm dần âm thầm theo tuổi.',
          'Không uống bổ sung Canxi liều cao (>2.000mg/ngày) cùng lúc với viên Sắt vì Canxi cạnh tranh hấp thu Sắt; tránh thừa Canxi dạng viên ở người có tiền sử sỏi thận.'
        ]
      },
      {
        id: 'iron', group: 'mineral', name: 'Sắt (Iron — Heme & Non-Heme)', unit: 'mg', metricKey: 'iron', mode: 'min',
        badge: 'Tạo máu & Vận chuyển Oxy',
        summary: 'Thành phần cốt lõi của Hemoglobin trong hồng cầu giúp mang oxy tới mọi cơ quan và cơ bắp — thiếu sắt là nguyên nhân phổ biến nhất gây mệt mỏi ở phụ nữ.',
        mechanism: 'Có 2 dạng: (1) Sắt Heme từ động vật (thịt bò, hến, ngao, cá, thịt heo) hấp thu rất cao (~15–35%); (2) Sắt Non-Heme từ thực vật (đậu lăng, đậu gà, tempeh, rau bó xôi, hạt) hấp thu thấp hơn (~2–10%) và chịu ảnh hưởng mạnh bởi thực phẩm ăn kèm.',
        rdaFn: (p) => {
          const t = (p.gender === 'female' && (p.age || 28) < 51) ? 18 : 8;
          return { target: t, text: `Nam giới & phụ nữ sau mãn kinh: 8mg/ngày. Phụ nữ độ tuổi sinh sản (19–50 tuổi): 18mg/ngày. Phụ nữ mang thai: 27mg/ngày. Người thuần chay nên nhân ~1.8× do sắt thực vật hấp thu thấp hơn.` };
        },
        unitGuide: '100g thịt hến Huế ≈ 14mg Sắt (cực giàu!); 100g thịt bò nạc ≈ 2.6–3.0mg; 100g đậu lăng/đậu gà chín ≈ 2.9–3.3mg; 100g tempeh/tàu hũ ky ≈ 2.7–3.2mg; 100g cải bó xôi ≈ 2.7mg.',
        tips: [
          'Bí quyết tăng gấp 3 lần hấp thu Sắt thực vật: ăn kèm thực phẩm giàu Vitamin C trong cùng bữa (vắt chanh vào rau/gỏi, ăn tráng miệng ổi/cam/dâu tây).',
          'Tránh uống trà xanh, trà sữa hoặc cà phê trong vòng 60 phút trước và sau bữa ăn giàu sắt vì chất tannin/polyphenol cản trở hấp thu sắt tới 50–60%.',
          'Hến, ngao và các loại đậu Việt Nam là nguồn bổ sung sắt cực kỳ kinh tế cho bữa cơm gia đình.'
        ],
        warnings: [
          'Thiếu sắt: da xanh xao, dễ hụt hơi khi leo cầu thang, chóng mặt khi đứng dậy, rụng tóc, tay chân lạnh và giảm tập trung.',
          'Không tự ý uống viên Sắt liều cao nếu chưa xét nghiệm máu (Ferritin / Công thức máu) vì thừa sắt tích tụ gây hại cho gan và tim.'
        ]
      },
      {
        id: 'b12', group: 'vitamin', name: 'Vitamin B12 (Cobalamin)', unit: 'µg', metricKey: 'b12', mode: 'min',
        badge: 'Hệ thần kinh & Tạo hồng cầu',
        summary: 'Vi chất sống còn cho bao myelin bảo vệ dây thần kinh, trí nhớ và quá trình tạo tế bào máu — gần như chỉ tồn tại tự nhiên trong thực phẩm nguồn gốc động vật.',
        mechanism: 'B12 tham gia tổng hợp DNA và chuyển hóa homocysteine (giảm nguy cơ tim mạch). Gan dự trữ được B12 cho vài năm nên khi ăn thuần chay không bổ sung, triệu chứng thiếu hụt thường xuất hiện âm thầm sau 1–3 năm nhưng có thể gây tổn thương thần kinh khó hồi phục.',
        rdaFn: () => ({ target: 2.4, text: 'Người trưởng thành: 2.4 µg/ngày. Phụ nữ mang thai: 2.6 µg/ngày; cho con bú: 2.8 µg/ngày. Người >50 tuổi nên ưu tiên nguồn bổ sung do axit dạ dày giảm khả năng tách B12.' }),
        unitGuide: '100g thịt hến ≈ 49 µg (gấp 20 lần nhu cầu ngày!); 100g cá nục/cá hồi/cá thu ≈ 3.5–4.8 µg; 100g thịt bò/cá ngừ hộp ≈ 2.5 µg; 2 quả trứng gà (100g) ≈ 1.1 µg; 1 ly sữa đậu nành bổ sung B12 (240ml) ≈ 2.6 µg.',
        tips: [
          'Người ăn mặn hoặc Pescatarian/Chay trứng sữa rất dễ đạt đủ B12 qua cá, hải sản có vỏ (hến, ngao), trứng và sữa.',
          'Người ăn Thuần chay (Vegan) bắt buộc dùng thực phẩm tăng cường B12 (sữa đậu nành bổ sung B12, men dinh dưỡng) hoặc viên uống B12 định kỳ theo tư vấn bác sĩ.'
        ],
        warnings: [
          'Thiếu B12: tê bì bàn tay/bàn chân, hay quên, mệt mỏi kéo dài, viêm lưỡi, thiếu máu hồng cầu to.',
          'B12 tan trong nước nên rất an toàn, lượng dư thừa sẽ thải qua nước tiểu.'
        ]
      },
      {
        id: 'vitD', group: 'vitamin', name: 'Vitamin D', unit: 'µg', metricKey: 'vitD', mode: 'min',
        badge: 'Vitamin tan trong dầu • Miễn dịch & Xương',
        summary: 'Hoạt động như một pro-hormone giúp ruột hấp thu Canxi, điều hòa hệ miễn dịch và cải thiện tâm trạng — dân văn phòng Việt Nam rất hay thiếu do ít tiếp xúc nắng.',
        mechanism: 'Da tự tổng hợp Vitamin D3 dưới tia UVB ánh nắng mặt trời, sau đó gan và thận chuyển hóa thành dạng hoạt động (calcitriol). Rất ít thực phẩm tự nhiên giàu Vitamin D (chủ yếu là cá biển béo, lòng đỏ trứng và nấm phơi nắng).',
        rdaFn: (p) => ({ target: (p.age || 28) > 70 ? 20 : 15, text: 'Người trưởng thành 19–70 tuổi: 15 µg/ngày (tương đương 600 IU/ngày). Người >70 tuổi: 20 µg/ngày (800 IU/ngày). 1 µg = 40 IU.' }),
        unitGuide: '100g cá hồi ≈ 11.5 µg (460 IU); 100g cá bớp/cá nục ≈ 4.8–5.2 µg; 2 quả trứng gà (100g, ăn cả lòng đỏ) ≈ 2.0 µg; 1 ly sữa/sữa hạt bổ sung Vit D (240ml) ≈ 2.5–3.0 µg.',
        tips: [
          'Cơ thể tổng hợp ~80–90% Vitamin D qua ánh nắng: hãy tắm nắng nhẹ (tay, chân khoảng 10–15 phút vào khung 9h00–10h30 sáng khi tia UVB đủ mạnh để da tổng hợp Vitamin D3, không qua kính cửa sổ, tránh nắng gắt 11h–15h) 3–4 buổi/tuần. Thực phẩm tự nhiên thường chỉ đáp ứng được ~10–35% nhu cầu Vitamin D hằng ngày.',
          'Vì Vitamin D tan trong dầu, hãy ăn thực phẩm giàu Vitamin D (hoặc uống viên bổ sung nếu bác sĩ chỉ định) ngay trong bữa ăn có chất béo tốt (dầu ô liu, bơ, cá, trứng).',
          'Nấm hương/nấm đùi gà phơi nắng nhẹ trước khi nấu có thể tăng hàm lượng Vitamin D2 thực vật.'
        ],
        warnings: [
          'Thiếu Vitamin D: đau mỏi xương khớp, yếu cơ, hay ốm vặt, giảm hấp thu Canxi dù ăn nhiều sữa/đậu.',
          'Tránh uống Vitamin D liều quá cao kéo dài (>100 µg / 4.000 IU mỗi ngày khi không có xét nghiệm 25(OH)D) vì có thể gây tăng Canxi máu.'
        ]
      },
      {
        id: 'magnesium', group: 'mineral', name: 'Magie (Magnesium)', unit: 'mg', metricKey: 'magnesium', mode: 'min',
        badge: 'Giấc ngủ, Thần kinh & Đường huyết',
        summary: 'Tham gia hơn 300 phản ứng sinh hóa trong cơ thể: thư giãn cơ bắp, cải thiện chất lượng giấc ngủ, tăng độ nhạy insulin và ổn định huyết áp.',
        mechanism: 'Magie cần thiết để kích hoạt Vitamin D, tổng hợp năng lượng ATP và làm dịu hệ thần kinh giao cảm. Chế độ ăn nhiều tinh bột tinh chế và căng thẳng kéo dài làm hao hụt Magie rất nhanh.',
        rdaFn: (p) => {
          const t = p.gender === 'female' ? 310 : 400;
          return { target: t, text: `Người trưởng thành: Nữ 310–320mg/ngày, Nam 400–420mg/ngày. Người tập luyện nặng hoặc ăn Keto cần hướng tới ngưỡng trên.` };
        },
        unitGuide: '30g bột hạnh nhân/hạt hạnh nhân ≈ 80mg Magie; 1 thìa canh bơ đậu phộng (16g) ≈ 25mg; 100g yến mạch/gạo lứt sống ≈ 140–170mg; 100g cải bó xôi ≈ 79mg; 100g tempeh ≈ 81mg; 100g bơ sáp ≈ 29mg.',
        tips: [
          'Chỉ cần thêm 1 nắm hạt (hạnh nhân, óc chó, hạt chia) + 1 bát rau lá xanh đậm (diệp lục chứa tâm Magie!) mỗi ngày là đáp ứng hơn 50% nhu cầu.',
          'Ưu tiên gạo lứt và yến mạch nguyên hạt thay vì gạo xát trắng (quá trình xát cám làm mất tới 75–80% lượng Magie của hạt gạo).'
        ],
        warnings: [
          'Thiếu Magie: hay giật mí mắt, chuột rút, khó ngủ, mệt mỏi và thèm đồ ngọt bất thường.',
          'Magie từ thực phẩm tự nhiên hoàn toàn không gây quá liều ở người thận khỏe; chỉ dạng viên uống liều cao (>350mg nguyên tố) mới dễ gây tiêu chảy.'
        ]
      },
      {
        id: 'zinc', group: 'mineral', name: 'Kẽm (Zinc)', unit: 'mg', metricKey: 'zinc', mode: 'min',
        badge: 'Miễn dịch, Da tóc & Nội tiết',
        summary: 'Khoáng chất thiết yếu cho hệ miễn dịch, lành vết thương, vị giác, sức khỏe da–tóc và tổng hợp hormone (bao gồm testosterone và insulin).',
        mechanism: 'Cơ thể không có kho dự trữ Kẽm lớn như Canxi hay B12 nên cần nạp đều đặn mỗi ngày. Kẽm từ hải sản và thịt đỏ hấp thu tốt hơn Kẽm từ đậu/ngũ cốc (do phytate trong vỏ hạt làm giảm hấp thu một phần).',
        rdaFn: (p) => {
          const t = p.gender === 'female' ? 8 : 11;
          return { target: t, text: `Nữ giới: 8mg/ngày (mang thai 11mg). Nam giới: 11mg/ngày. Người thuần chay nên nhắm cao hơn ~30–50% và ngâm/lên men đậu hạt.` };
        },
        unitGuide: '100g thịt bò nạc ≈ 4.5mg Kẽm; 100g yến mạch khô ≈ 3.6mg; 100g hạt/bơ đậu phộng ≈ 2.9–3.2mg; 100g thịt heo nạc ≈ 2.4mg; 100g hải sản/tôm/hến ≈ 1.4–1.6mg; 100g đậu gà/đậu lăng chín ≈ 1.3–1.5mg.',
        tips: [
          'Ngâm đậu/hạt qua đêm trước khi nấu hoặc chọn đậu lên men (tempeh) giúp phá vỡ axit phytic, tăng đáng kể khả năng hấp thu Kẽm thực vật.',
          'Kết hợp thực phẩm giàu đạm trong bữa ăn giúp ruột hấp thu Kẽm tốt hơn.'
        ],
        warnings: [
          'Thiếu Kẽm: chậm lành vết thương, hay bị nhiệt miệng/mụn viêm, giảm vị giác, dễ cảm cúm kéo dài và rụng tóc.',
          'Uống viên Kẽm liều cao kéo dài (>40mg/ngày) có thể gây buồn nôn và cản trở hấp thu Đồng (Copper).'
        ]
      },
      {
        id: 'folate', group: 'vitamin', name: 'Folate (Vitamin B9)', unit: 'µg', metricKey: 'folate', mode: 'min',
        badge: 'Tạo tế bào mới & Thai kỳ khỏe mạnh',
        summary: 'Vitamin nhóm B tối quan trọng cho quá trình phân chia tế bào, tạo hồng cầu và ngăn ngừa dị tật ống thần kinh ở thai nhi.',
        mechanism: 'Folate tự nhiên có nhiều trong rau lá xanh đậm (tên "folate" xuất phát từ "folium" nghĩa là chiếc lá) và các loại đậu. Folate phối hợp chặt chẽ với Vitamin B12 để tổng hợp DNA và kiểm soát nồng độ homocysteine bảo vệ mạch máu.',
        rdaFn: () => ({ target: 400, text: 'Người trưởng thành: 400 µg DFE/ngày. Phụ nữ chuẩn bị mang thai & đang mang thai: 600 µg/ngày (thường cần bổ sung thêm axit folic theo hướng dẫn bác sĩ sản khoa).' }),
        unitGuide: '100g đậu lăng / đậu gà chín ≈ 170–181 µg Folate (gần nửa nhu cầu cả ngày!); 100g rau bó xôi / bông cải xanh ≈ 95–140 µg; 100g bơ đậu phộng ≈ 87 µg; 2 quả trứng gà (100g) ≈ 47 µg; 100g bơ sáp ≈ 42–60 µg.',
        tips: [
          'Folate rất nhạy cảm với nhiệt độ cao và dễ tan vào nước luộc — hãy ưu tiên hấp, xào nhanh lửa vừa hoặc ăn canh lấy cả nước để giữ tối đa vitamin.',
          'Rau lá xanh đậm (cải bó xôi, bông cải xanh, rau ngót, cải thìa) và các loại đậu (đậu lăng, đậu gà, đậu ngự) là "mỏ vàng" Folate tự nhiên.'
        ],
        warnings: [
          'Thiếu Folate: thiếu máu hồng cầu to, mệt mỏi, loét miệng và đặc biệt nguy hiểm cho phụ nữ trong 3 tháng đầu thai kỳ.',
          'Folate từ thực phẩm tự nhiên không gây dư thừa; chỉ cần lưu ý không tự uống liều axit folic tổng hợp vượt 1.000 µg/ngày trừ khi có chỉ định bác sĩ (vì có thể che lấp triệu chứng thiếu Vitamin B12).'
        ]
      },
      {
        id: 'satFat', group: 'macro', name: 'Chất béo bão hòa (Saturated Fat)', metricKey: 'satFat', unit: 'g', mode: 'max',
        badge: 'Chất béo cần kiểm soát • <10% calo',
        summary: 'Kiểm soát chặt (<10% tổng calo) để giữ LDL-Cholesterol và mạch máu khỏe mạnh',
        rdaFn: () => { const lim = Math.round((calcMetrics().targetKcal * 0.10) / 9); return { target: lim, text: `Khuyến nghị tim mạch (WHO / AHA): giữ chất béo bão hòa dưới 10% tổng calo (với mục tiêu hiện tại là < ${lim} g/ngày; người mỡ máu cao LDL nên giữ < 7%).` }; },
        mechanism: 'Cần một lượng nhỏ cho cấu trúc màng tế bào và tổng hợp hormone steroid, nhưng nạp dư thừa kéo dài làm tăng LDL-Cholesterol ("mỡ xấu") và nguy cơ xơ vữa động mạch. Chế độ DASH và Địa Trung Hải thường giữ dưới 7–10% tổng calo.',
        unitGuide: '1 thìa canh dầu dừa (14g) ≈ 11,5g mỡ bão hòa (hơn nửa trần ngày!). 1 thìa canh bơ lạt (14g) ≈ 7,2g. 100g thịt ba chỉ ≈ 11,5g, trong khi 1 miếng ức gà 150g chỉ có ~1,5g.',
        tips: [
          'Ưu tiên thay dầu dừa/mỡ heo/bơ động vật bằng dầu ô liu, quả bơ hoặc các loại hạt khi áp chảo và trộn salad.',
          'Bỏ da gà/vịt và chọn thịt thăn, nạc vai ít mỡ giúp giảm 50–70% lượng mỡ bão hòa ngay lập tức mà vẫn giữ trọn đạm.',
          'Nếu ăn phô mai hoặc sữa chua, chọn loại ít béo (low-fat) hoặc sữa chua Hy Lạp 0–2% béo.'
        ],
        warnings: [
          'Dầu dừa và nước cốt dừa tuy là thực vật nhưng chứa tới 82% chất béo bão hòa — người mỡ máu cao nên dùng tiết chế.',
          'Kết hợp mỡ bão hòa với đường/tinh bột tinh chế (trà sữa kem cheese, bánh ngọt, đồ chiên) gây hại tim mạch mạnh hơn nhiều so với ăn riêng.'
        ]
      },
      {
        id: 'cholesterol', group: 'macro', name: 'Cholesterol thực phẩm', metricKey: 'cholesterol', unit: 'mg', mode: 'max',
        badge: 'Lipid động vật • Mỡ máu & Tim mạch',
        summary: 'Nguyên liệu tạo hormone & mật — theo dõi nếu bạn bị rối loạn mỡ máu hoặc tiểu đường',
        rdaFn: () => ({ target: 300, text: '< 300 mg/ngày (mỡ máu cao: < 200 mg)' }),
        mechanism: 'Cơ thể tự tổng hợp ~75–80% cholesterol tại gan để tạo hormone sinh dục, vitamin D và axit mật tiêu hóa mỡ. Với người khỏe mạnh, cholesterol thực phẩm ít làm tăng cholesterol máu bằng chất béo bão hòa, nhưng nhóm nhạy cảm hoặc tiểu đường týp 2 vẫn nên kiểm soát.',
        unitGuide: '1 quả trứng gà (55g) ≈ 205mg (tập trung 100% ở lòng đỏ; lòng trắng = 0mg). 100g tôm sú ≈ 161mg. 100g mực ống ≈ 233mg. 100g gan gà ≈ 345mg. Mọi thực phẩm thực vật đều có 0mg cholesterol.',
        tips: [
          'Người khỏe mạnh có thể ăn 1–2 quả trứng/ngày an toàn; nếu muốn tăng đạm mà không tăng cholesterol, pha 1 trứng nguyên quả + 2 lòng trắng.',
          'Ăn kèm chất xơ hòa tan (yến mạch, đậu, rau nhớt, táo) giúp giữ cholesterol thừa trong ruột và đào thải ra ngoài.',
          'Hạn chế nội tạng (gan, óc, lòng) xuống tối đa 1 lần/tuần nếu bạn có chỉ số LDL-C cao.'
        ],
        warnings: [
          'Đừng nhầm lẫn: đồ chiên ngập dầu công nghiệp (trans fat + mỡ bão hòa) làm tăng mỡ máu nguy hiểm hơn nhiều so với 1 quả trứng luộc.',
          'Trứng cút nhỏ nhưng mật độ cholesterol rất cao (~844mg/100g, tức 5 quả trứng cút ≈ 1 quả trứng gà lớn).'
        ]
      },
      {
        id: 'vitC', group: 'vitamin', name: 'Vitamin C (Axit Ascorbic)', metricKey: 'vitC', unit: 'mg', mode: 'min',
        badge: 'Vitamin tan trong nước • Hấp thu Sắt',
        summary: 'Chìa khóa tăng hấp thu Sắt thực vật gấp 3–4 lần, tổng hợp collagen & miễn dịch',
        rdaFn: p => ({ target: p.gender === 'male' ? 90 : 75, text: `${p.gender === 'male' ? 90 : 75} mg/ngày (hút thuốc +35mg)` }),
        mechanism: 'Chất chống oxy hóa tan trong nước mạnh hàng đầu, bắt buộc để tổng hợp collagen (da, gân, mạch máu), tăng cường hàng rào miễn dịch và chuyển hóa sắt thực vật (Fe3+) sang dạng dễ hấp thu (Fe2+).',
        unitGuide: '1 quả ổi vừa (120g) ≈ 274mg (gấp 3 lần nhu cầu ngày — vô địch trong trái cây Việt!). 100g ớt chuông đỏ ≈ 128mg. 1 bát rau ngót nấu canh (100g tươi) ≈ 136mg (khi tươi). 1 quả cam (150g) ≈ 80mg.',
        tips: [
          'Vắt nửa quả chanh hoặc ăn 1 múi ổi/cam ngay trong bữa ăn chay hoặc bữa có đậu/rau bina để tăng hấp thu Sắt tối đa.',
          'Vitamin C rất dễ phân hủy bởi nhiệt và tan vào nước luộc: ưu tiên ăn trái cây tươi, hấp nhanh hoặc xào lửa lớn trong 2–3 phút.',
          'Chia nạp 2–3 lần trong ngày thay vì uống 1 viên liều cao 1000mg một lúc (cơ thể chỉ hấp thu tốt nhất quanh mức 100–200mg/lần).'
        ],
        warnings: [
          'Không nên lạm dụng viên sủi Vitamin C > 1.000–2.000mg/ngày kéo dài vì dễ gây đau dạ dày, tiêu chảy và tăng nguy cơ sỏi thận oxalat.',
          'Rau củ ngâm nước quá lâu hoặc nấu nhừ mất 40–60% Vitamin C.'
        ]
      },
      {
        id: 'vitA', group: 'vitamin', name: 'Vitamin A (Retinol & Beta-carotene)', metricKey: 'vitA', unit: 'µg', mode: 'min',
        badge: 'Vitamin tan trong dầu • Thị lực & Da',
        summary: 'Bảo vệ thị lực (đặc biệt khi nhìn màn hình nhiều), da và niêm mạc hô hấp',
        rdaFn: p => ({ target: p.gender === 'male' ? 900 : 700, text: `${p.gender === 'male' ? 900 : 700} mcg RAE/ngày` }),
        mechanism: 'Thành phần thiết yếu của sắc tố võng mạc giúp mắt nhìn rõ trong ánh sáng yếu và giảm mỏi mắt, đồng thời duy trì lớp biểu mô da, ruột và đường hô hấp khỏe mạnh.',
        unitGuide: '1 củ khoai lang vừa (150g) ≈ 1.064mcg (đủ >100% ngày). 1 củ cà rốt nhỏ (80g) ≈ 668mcg. 1 đĩa cải bó xôi (100g) ≈ 469mcg. 100g gan gà ≈ 3.296mcg (dạng Retinol cực đậm đặc).',
        tips: [
          'Vitamin A tan trong chất béo: xào cà rốt, bí đỏ, cải bó xôi với 1 thìa nhỏ dầu ô liu/dầu mè giúp tăng hấp thu beta-carotene gấp 3–5 lần so với luộc không dầu.',
          'Ưu tiên nguồn tiền Vitamin A thực vật (cà rốt, bí đỏ, khoai lang, rau ngót, đu đủ) vì cơ thể chỉ chuyển hóa lượng cần thiết, không lo ngộ độc.'
        ],
        warnings: [
          'Không ăn gan động vật liên tục nhiều ngày hoặc uống liều cao Retinol bổ sung (> 3.000mcg/ngày) vì tích tụ ở gan gây ngộ độc (đặc biệt nguy hiểm cho phụ nữ mang thai).',
          'Ăn quá nhiều cà rốt/bí đỏ có thể làm hơi vàng lòng bàn tay (tăng carotenemia) nhưng hoàn toàn lành tính và sẽ tự hết khi giảm bớt.'
        ]
      },
      {
        id: 'vitE', group: 'vitamin', name: 'Vitamin E (Alpha-tocopherol)', metricKey: 'vitE', unit: 'mg', mode: 'min',
        badge: 'Vitamin tan trong dầu • Chống oxy hóa',
        summary: 'Lá chắn chống oxy hóa bảo vệ màng tế bào, làn da và chất béo Omega-3 khỏi bị ôi hóa',
        rdaFn: () => ({ target: 15, text: '15 mg/ngày' }),
        mechanism: 'Vitamin tan trong dầu hoạt động trực tiếp trên màng tế bào, ngăn chặn gốc tự do phá hủy lipid (đặc biệt bảo vệ axit béo Omega-3 trong não và mạch máu) và hỗ trợ sức khỏe làn da, miễn dịch.',
        unitGuide: '1 nắm hạt hướng dương (30g) ≈ 10,6mg (70% nhu cầu ngày). 1 nắm hạnh nhân (28g) ≈ 7,2mg (~48% ngày). 1 thìa canh dầu ô liu (14g) ≈ 2,0mg. Nửa quả bơ (100g) ≈ 2,1mg.',
        tips: [
          'Ăn 1 nắm nhỏ hạt hướng dương hoặc hạnh nhân rang mộc làm bữa phụ chiều là cách tự nhiên và hiệu quả nhất để đủ Vitamin E.',
          'Kết hợp thực phẩm giàu Vitamin E cùng Vitamin C (ví dụ salad bơ + ớt chuông + dầu ô liu) vì Vitamin C giúp tái sinh Vitamin E đã bị oxy hóa.'
        ],
        warnings: [
          'Chế độ ăn quá kiêng dầu mỡ (ultra low-fat) rất dễ làm thiếu hụt Vitamin E mạn tính.',
          'Không tự ý uống viên Vitamin E liều cao (> 400 IU/ngày) nếu đang dùng thuốc chống đông máu vì có thể tăng nguy cơ chảy máu.'
        ]
      },
      {
        id: 'vitK', group: 'vitamin', name: 'Vitamin K (K1 & K2)', metricKey: 'vitK', unit: 'µg', mode: 'min',
        badge: 'Vitamin tan trong dầu • Xương & Đông máu',
        summary: 'Dẫn đường đưa Canxi gắn đúng vào xương (không lắng đọng mạch máu) & đông máu',
        rdaFn: p => ({ target: p.gender === 'male' ? 120 : 90, text: `${p.gender === 'male' ? 120 : 90} mcg/ngày` }),
        mechanism: 'Kích hoạt các protein đông máu thiết yếu và kích hoạt Osteocalcin — "người vận chuyển" phối hợp cùng Vitamin D3 đưa Canxi vào khung xương thay vì vôi hóa thành mạch.',
        unitGuide: '1 đĩa cải bó xôi (100g) ≈ 483mcg (gấp 4–5 lần ngày!). 100g cải bẹ xanh ≈ 258mcg. 100g rau dền ≈ 310mcg. 100g bông cải xanh ≈ 102mcg. 1 thìa canh dầu ô liu ≈ 8,4mcg.',
        tips: [
          'Chỉ cần 1 bát rau lá xanh đậm mỗi ngày (cải bó xôi, rau ngót, rau dền, bông cải xanh) kèm chút dầu ăn là dư sức đạt 100% nhu cầu Vitamin K1.',
          'Vitamin K2 có nhiều trong thực phẩm lên men (tempeh, natto, phô mai lên men) và lòng đỏ trứng — rất tốt cho mật độ xương.'
        ],
        warnings: [
          'LƯU Ý ĐẶC BIỆT: Người đang uống thuốc chống đông máu kháng Vitamin K (như Warfarin / Sintrom) KHÔNG nên đột ngột ăn quá nhiều hoặc bỏ hẳn rau lá xanh — cần giữ lượng rau xanh ổn định mỗi ngày theo hướng dẫn bác sĩ.'
        ]
      },
      {
        id: 'vitB1', group: 'vitamin', name: 'Vitamin B1 (Thiamine)', metricKey: 'vitB1', unit: 'mg', mode: 'min',
        badge: 'Vitamin nhóm B • Chuyển hóa tinh bột',
        summary: 'Bugi đánh lửa biến tinh bột thành năng lượng — dễ thiếu ở người ăn nhiều cơm trắng',
        rdaFn: p => ({ target: p.gender === 'male' ? 1.2 : 1.1, text: `${p.gender === 'male' ? 1.2 : 1.1} mg/ngày` }),
        mechanism: 'Coenzyme không thể thiếu trong chu trình chuyển hóa Glucose thành năng lượng (ATP) cho não bộ, cơ tim và hệ thần kinh ngoại biên. Càng ăn nhiều tinh bột, cơ thể càng tiêu tốn nhiều B1.',
        unitGuide: '100g thịt heo thăn nạc ≈ 0,90mg (75% nhu cầu ngày — nguồn B1 đỉnh nhất trong thịt!). 50g yến mạch khô ≈ 0,38mg. 30g hạt hướng dương ≈ 0,44mg. 1 bát cơm gạo lứt (150g) ≈ 0,27mg (gấp 9 lần cơm trắng!).',
        tips: [
          'Gạo trắng xay xát kỹ mất tới 80–90% lớp cám chứa B1: chỉ cần trộn 1/3–1/2 gạo lứt hoặc ăn xen kẽ yến mạch, đậu đỗ sẽ tăng vọt lượng B1 tự nhiên.',
          'Không vo gạo quá mạnh tay nhiều lần nước vì B1 tan trong nước và nằm ngay sát vỏ hạt gạo.'
        ],
        warnings: [
          'Uống nhiều rượu bia, trà đặc hoặc cà phê đậm ngay sát bữa ăn làm cản trở hấp thu B1 và tăng đào thải qua nước tiểu.',
          'Thiếu B1 nhẹ gây mệt mỏi vô cớ, tê bì đầu ngón tay chân, kém tập trung.'
        ]
      },
      {
        id: 'vitB6', group: 'vitamin', name: 'Vitamin B6 (Pyridoxine)', metricKey: 'vitB6', unit: 'mg', mode: 'min',
        badge: 'Vitamin nhóm B • Chuyển hóa đạm & Thần kinh',
        summary: 'Trợ thủ chuyển hóa đạm (Protein), tạo chất dẫn truyền thần kinh & giấc ngủ',
        rdaFn: (p) => ({ target: (p.age || 28) > 50 ? (p.gender === 'male' ? 1.7 : 1.5) : 1.3, text: '1,3 mg/ngày (trên 50 tuổi: Nữ 1,5 mg • Nam 1,7 mg)' }),
        mechanism: 'Tham gia hơn 100 phản ứng enzyme, đặc biệt là chuyển hóa axit amin từ protein, tổng hợp hồng cầu và sản xuất Serotonin, Dopamine, GABA giúp ổn định tâm trạng và giấc ngủ.',
        unitGuide: '1 miếng ức gà (150g) ≈ 0,90mg (~70% ngày). 100g cá hồi ≈ 0,82mg. 100g cá ngừ tươi ≈ 0,90mg. 1 quả chuối chín (120g) ≈ 0,44mg. 1 củ khoai tây vừa (150g) ≈ 0,41mg.',
        tips: [
          'Người tập gym ăn chế độ giàu đạm (High-Protein) có nhu cầu B6 cao hơn một chút — kết hợp thịt gà/cá với chuối, khoai lang hoặc hạt hướng dương là tối ưu.',
          'Phối hợp B6 + Magie giúp thư giãn thần kinh và cải thiện chất lượng giấc ngủ buổi tối.'
        ],
        warnings: [
          'Rất hiếm khi thừa từ thực phẩm, nhưng uống thực phẩm chức năng liều cao (> 50–100mg/ngày kéo dài) có thể gây tổn thương thần kinh cảm giác (tê buốt chân tay).'
        ]
      },
      {
        id: 'iodine', group: 'mineral', name: 'I-ốt (Iodine)', metricKey: 'iodine', unit: 'µg', mode: 'min',
        badge: 'Vi khoáng tuyến giáp • Điều khiển BMR',
        summary: 'Nhiên liệu của tuyến giáp — điều khiển tốc độ đốt calo nền (BMR) & trí não',
        rdaFn: () => ({ target: 150, text: '150 mcg/ngày (mang thai: 220 mcg)' }),
        mechanism: 'Thành phần cấu tạo trực tiếp hai hormone tuyến giáp T3 và T4, quyết định tốc độ chuyển hóa năng lượng (BMR), thân nhiệt, nhịp tim và sự phát triển trí não.',
        unitGuide: '1/2 thìa cà phê muối i-ốt (3g) ≈ 90–150mcg. 100g nghêu/hến ≈ 65–72mcg. 100g cá thu/cá nục/tôm ≈ 40–52mcg. 1 quả trứng gà (55g) ≈ 27mcg. 1 ly sữa tươi (220ml) ≈ 75mcg.',
        tips: [
          'Nếu bạn ăn chế độ DASH ăn nhạt hoặc thích dùng muối hồng Himalaya / muối biển thô (hầu như KHÔNG có I-ốt), hãy bù bằng hải sản 2–3 bữa/tuần, trứng, sữa hoặc rong biển.',
          'Nên thêm muối i-ốt vào lúc gần tắt bếp (tránh đun sôi sùng sục quá lâu) và bảo quản hũ muối nơi khô ráo, đậy kín nắp.'
        ],
        warnings: [
          'Thiếu I-ốt kéo dài gây suy giáp, mệt mỏi, lạnh tay chân và tăng cân khó giảm; ngược lại thừa I-ốt quá mức (> 1.100mcg/ngày, ví dụ ăn quá nhiều tảo bẹ/rong biển khô mỗi ngày) cũng có thể kích phát cường giáp hoặc viêm giáp.'
        ]
      },
      {
        id: 'selenium', group: 'mineral', name: 'Selen (Selenium)', metricKey: 'selenium', unit: 'µg', mode: 'min',
        badge: 'Vi khoáng tuyến giáp • Chống oxy hóa',
        summary: 'Bảo vệ tuyến giáp, kích hoạt hormone T4→T3 và tăng cường chống oxy hóa tế bào',
        rdaFn: () => ({ target: 55, text: '55 mcg/ngày' }),
        mechanism: 'Cấu tạo các selenoprotein bảo vệ tuyến giáp khỏi stress oxy hóa, chuyển hóa hormone tuyến giáp T4 thành dạng hoạt động T3, hỗ trợ miễn dịch và chất lượng sinh sản.',
        unitGuide: '100g cá ngừ tươi ≈ 91mcg (>150% ngày). 100g cá trích/cá thu ≈ 44–53mcg. 100g thịt heo nạc/tôm ≈ 38mcg. 1 quả trứng gà (55g) ≈ 17mcg. 30g hạt chia hoặc hạt hướng dương ≈ 16mcg.',
        tips: [
          'Ăn cá biển 2–3 bữa/tuần kèm trứng và các loại hạt (hướng dương, chia, điều) giúp đạt đủ 100% nhu cầu Selen tự nhiên mà không cần viên uống.',
          'Selen hoạt động hiệp đồng cực tốt với Vitamin E và I-ốt trong việc bảo vệ tuyến giáp.'
        ],
        warnings: [
          'Khoảng an toàn của Selen tương đối hẹp: không vượt quá 400mcg/ngày (nhất là nếu dùng viên bổ sung hoặc ăn quá nhiều hạt Brazil nut) vì thừa Selen gây rụng tóc, giòn móng và mùi hơi thở kim loại.'
        ]
      },
      {
        id: 'choline', group: 'vitamin', name: 'Choline', metricKey: 'choline', unit: 'mg', mode: 'min',
        badge: 'Hoạt chất thiết yếu • Trí nhớ & Gan',
        summary: 'Dưỡng chất vàng cho trí nhớ, dẫn truyền thần kinh & ngăn ngừa gan nhiễm mỡ',
        rdaFn: p => ({ target: p.gender === 'male' ? 550 : 425, text: `${p.gender === 'male' ? 550 : 425} mg/ngày` }),
        mechanism: 'Tiền chất tạo Acetylcholine (chất dẫn truyền thần kinh phụ trách trí nhớ, học tập và co cơ) và Phosphatidylcholine giúp vận chuyển chất béo ra khỏi gan, phòng chống gan nhiễm mỡ không do rượu.',
        unitGuide: '1 quả trứng gà (55g) ≈ 162mg (~30–38% nhu cầu ngày — nguồn dễ ăn và kinh tế nhất!). 100g gan gà ≈ 290mg. 100g ức gà/thịt bò/heo nạc ≈ 85–94mg. 100g đậu nành Nhật / tempeh ≈ 56mg.',
        tips: [
          'Chỉ cần 2 quả trứng gà/ngày kết hợp thịt/cá hoặc đậu nành, bông cải xanh là bạn đã đạt 80–100% nhu cầu Choline.',
          'Người ăn thuần chay (Vegan) nên ưu tiên đậu nành (đậu phụ, tempeh, edamame), đậu gà, hạt diêm mạch và bông cải trắng để tránh hụt Choline.'
        ],
        warnings: [
          'Khoảng 80–90% người trưởng thành ăn thiếu Choline mà không biết (nhất là người kiêng lòng đỏ trứng tuyệt đối).',
          'Không cần bổ sung liều quá cao > 3.500mg/ngày từ viên uống vì có thể gây hạ huyết áp nhẹ và mùi cơ thể tanh.'
        ]
      },
      {
        id: 'phosphorus', group: 'mineral', name: 'Phốt-pho (Phosphorus)', metricKey: 'phosphorus', unit: 'mg', mode: 'min',
        badge: 'Khoáng chất đa lượng • Xương & Năng lượng ATP',
        summary: 'Xây dựng khung xương cùng Canxi và tạo đồng tiền năng lượng ATP cho mọi tế bào',
        rdaFn: () => ({ target: 700, text: '700 mg/ngày (trần an toàn: 4.000 mg)' }),
        mechanism: 'Khoáng chất dồi dào thứ hai trong cơ thể sau Canxi (~85% nằm ở xương và răng), đóng vai trò sống còn trong phân tử năng lượng ATP, DNA và cân bằng pH máu.',
        unitGuide: '30g hạt bí xanh ≈ 370mg. 30g hạt chia ≈ 258mg. 100g cá chép/cá trích ≈ 390–415mg. 1 miếng ức gà (150g) ≈ 342mg. 1 ly sữa tươi (220ml) ≈ 209mg.',
        tips: [
          'Phần lớn người ăn đủ đạm đã tự động đủ Phốt-pho; điều quan trọng nhất là giữ tỷ lệ Canxi : Phốt-pho cân đối bằng cách không bỏ quên nguồn Canxi (sữa, đậu phụ, rau xanh).',
          'Phốt-pho tự nhiên trong hạt/đậu (phytate) hấp thu khoảng 40–50%, tốt hơn nhiều so với phụ gia phốt-phat vô cơ trong đồ chế biến sẵn (hấp thu gần 100%).'
        ],
        warnings: [
          'Hạn chế nước ngọt có gas màu sẫm (chứa axit phosphoric), xúc xích, thịt nguội nhiều phụ gia phốt-phat vì dư Phốt-pho kéo dài làm rút Canxi khỏi xương.',
          'Người bị bệnh thận mạn (CKD) cần kiểm soát Phốt-pho chặt chẽ theo chỉ định bác sĩ chuyên khoa.'
        ]
      }
    ];

    const DIET_DEEP_PROFILES = {
      'eat-clean': {
        vnFitStars: 5, vnFitLabel: 'Rất hợp cơm nhà & ăn ngoài VN',
        prosList: [
          'Cân bằng đủ cả 3 nhóm đa lượng, không cắt cực đoan nên hầu như không gây mệt mỏi hay thiếu vi chất.',
          'Dễ áp dụng nhất với mâm cơm gia đình Việt 3 miền (chỉ cần giảm dầu chiên, nêm nhạt và tăng rau).',
          'Bền vững lâu dài hàng năm trời, giảm nguy cơ tăng cân ngược (yo-yo) sau khi đạt mục tiêu.'
        ],
        consList: [
          'Tốc độ giảm cân 1–2 tuần đầu chậm hơn Keto/Low-Carb (do không mất nước nhanh từ glycogen).',
          'Dễ rơi vào "ảo giác ăn sạch": ăn quá tay hạt dinh dưỡng, bơ đậu phộng, quả bơ và dầu ô liu vẫn vượt calo.',
          'Đòi hỏi duy trì kỷ luật tự sơ chế/nấu tối giản đều đặn nếu muốn kiểm soát dầu mỡ ẩn.'
        ],
        adaptationTimeline: {
          d1_3: 'Bắt đầu quen vị nhạt hơn và tinh bột nguyên cám (gạo lứt, khoai); có thể hơi thèm đồ chiên rán hoặc trà sữa.',
          d4_7: 'Giảm rõ cảm giác buồn ngủ sau bữa trưa, tiêu hóa nhẹ nhàng hơn nhờ lượng chất xơ tăng lên 28–32g/ngày.',
          w2: 'Khẩu vị tự thích nghi với đồ ít đường/ít muối; cân nặng giảm ổn định 0,3–0,5 kg/tuần mà vẫn giữ tốt sức tập.'
        },
        commonMistakes: [
          'Rót dầu ô liu trực tiếp từ chai khi áp chảo/trộn salad (thêm 150–250 kcal ẩn mỗi bữa).',
          'Ăn vặt không đong lượng với hạt điều, hạnh nhân, granola hoặc sinh tố bơ có sữa đặc.',
          'Luộc quá nhừ toàn bộ bữa ăn gây ngán sớm dẫn tới bỏ cuộc sau 1 tuần — nên đa dạng áp chảo, nướng giấy bạc, gỏi cuốn.'
        ],
        notFor: [
          'Người kỳ vọng giảm 3–4 kg cấp tốc trong 7 ngày đầu.',
          'Người có bệnh lý chuyên biệt cần giới hạn chặt một chất cụ thể (như suy thận mạn hoặc tiểu đường cần kiểm soát GI nghiêm ngặt).'
        ]
      },
      'keto': {
        vnFitStars: 2, vnFitLabel: 'Khó ăn cơm nhà & hàng quán VN',
        prosList: [
          'Giảm thèm ăn và thèm đồ ngọt rất mạnh sau khi cơ thể vào trạng thái ketosis ổn định.',
          'Hạ đường huyết sau ăn và giảm cân nhanh giai đoạn đầu (bao gồm cả giảm tích nước và mỡ).',
          'Tập trung năng lượng trí não ổn định khi đã thích nghi, ít bị tụt đường huyết giữa buổi.'
        ],
        consList: [
          'Tuần 1–2 dễ bị "cúm Keto" (đau đầu, mệt mỏi, chuột rút, hôi miệng) nếu không bù đủ nước và muối/Magie.',
          'Rất khó hòa nhập mâm cơm Việt, phở/bún/cơm văn phòng hay tiệc gia đình vì phải kiêng gần như toàn bộ tinh bột.',
          'Chi phí thực phẩm thường cao hơn (cá béo, bơ, hạt, thịt bò) và dễ táo bón/tăng LDL nếu lạm dụng mỡ bão hòa.'
        ],
        adaptationTimeline: {
          d1_3: 'Cạn dự trữ glycogen, cân nặng giảm nhanh 1–2 kg (chủ yếu là nước); dễ thèm cơm và hơi uể oải — cần uống ≥2,5L nước + bù điện giải.',
          d4_7: 'Giai đoạn nhạy cảm nhất của "cúm Keto": bổ sung đủ Natri, Kali (rau xanh, bơ) và Magie để tránh chuột rút, đau đầu.',
          w2: 'Cơ thể bắt đầu đốt ketone mượt hơn; cơn đói giảm rõ rệt, ngủ sâu hơn và mỡ bụng bắt đầu giảm thực chất.'
        },
        commonMistakes: [
          'Ăn quá nhiều đạm nạc nhưng thiếu chất béo tốt khiến cơ thể mệt lả và khó vào ketosis.',
          'Quên tính đường ẩn trong nước chấm chua ngọt, dầu hào, tương ớt hoặc cà phê sữa đá làm "văng" khỏi ketosis.',
          'Lạm dụng thịt ba chỉ, xúc xích, dầu dừa quá mức làm tăng cholesterol xấu (LDL-C) thay vì ưu tiên dầu ô liu, cá béo, quả bơ.'
        ],
        notFor: [
          'Phụ nữ mang thai, cho con bú, trẻ dưới 18 tuổi.',
          'Người mắc tiểu đường tuýp 1, bệnh thận mạn, bệnh gan, viêm tụy, rối loạn chuyển hóa mỡ máu nặng hoặc đang dùng thuốc SGLT2i.'
        ]
      },
      'low-carb': {
        vnFitStars: 4, vnFitLabel: 'Dễ áp dụng — chỉ cần bớt cơm/bánh',
        prosList: [
          'Cắt giảm tinh bột tinh chế hiệu quả giúp giảm mỡ bụng và ổn định đường huyết mà không khắc nghiệt như Keto.',
          'Hàm lượng đạm cao (35%) giúp bảo vệ khối cơ nạc và giữ no rất tốt suốt 4–5 giờ.',
          'Vẫn ăn được nửa bát cơm gạo lứt, khoai lang hoặc phở/bún dặn ít bánh khi đi ăn cùng đồng nghiệp.'
        ],
        consList: [
          '3–5 ngày đầu vẫn có thể hơi hụt năng lượng hoặc cáu gắt nhẹ ở người quen ăn 2–3 bát cơm trắng mỗi bữa.',
          'Nếu tập luyện cường độ cao (chạy dài, HIIT, tạ nặng) cần chủ động dồn lượng carb vào quanh giờ tập để tránh đuối sức.',
          'Dễ ăn thiếu chất xơ nếu chỉ tập trung ăn thịt trứng mà quên tăng gấp đôi phần rau xanh.'
        ],
        adaptationTimeline: {
          d1_3: 'Cắt khoảng 40–50% lượng cơm trắng thường ngày; có thể thấy hơi trống bụng buổi chiều — xử lý bằng 1 quả trứng luộc hoặc sữa chua không đường.',
          d4_7: 'Cơn thèm cơm tối giảm rõ, vòng bụng nhẹ hơn do giảm giữ nước và đường huyết ít dao động.',
          w2: 'Cơ thể quen nhịp đốt năng lượng hỗn hợp; dễ duy trì lâu dài kể cả khi đi ăn ngoài.'
        },
        commonMistakes: [
          'Cắt cơm nhưng lại ăn bù quá nhiều trái cây ngọt (xoài chín, sầu riêng, nho, nước ép).',
          'Ăn quá ít rau xanh gây táo bón và thiếu Kali/Vitamin C.',
          'Gọi phở/bún quán nhưng quên dặn "ít bánh, bỏ váng mỡ" khiến tổng carb vẫn cao như thường.'
        ],
        notFor: [
          'Vận động viên sức bền đang trong giai đoạn thi đấu cần nạp glycogen cao.',
          'Người có bệnh thận mạn chưa tham vấn bác sĩ về mức đạm cao (35%).'
        ]
      },
      'mediterranean': {
        vnFitStars: 4, vnFitLabel: 'Rất dễ Việt hóa với cá, rau, đậu',
        prosList: [
          'Chế độ ăn có bằng chứng y khoa mạnh nhất thế giới về bảo vệ tim mạch, giảm viêm và kéo dài tuổi thọ.',
          'Rất giàu Omega-3, chất béo không bão hòa đơn (dầu ô liu, bơ, hạt) và chất xơ hòa tan giúp hạ LDL-Cholesterol.',
          'Thực đơn phong phú, dễ ăn chung với cả gia đình nhiều thế hệ.'
        ],
        consList: [
          'Tỷ lệ chất béo tốt tương đối cao (35%) — nếu không đong dầu ô liu và hạt bằng thìa rất dễ bị dư calo khi đang giảm mỡ.',
          'Hàm lượng đạm ở mức vừa phải (18%) — người tập gym muốn tăng cơ nhanh có thể cần nâng đạm thêm từ cá/đậu/trứng.',
          'Một số nguyên liệu chuẩn Địa Trung Hải (cá hồi, dầu ô liu Extra Virgin, hạt óc chó) có giá thành cao hơn cơm bình dân.'
        ],
        adaptationTimeline: {
          d1_3: 'Chuyển dần từ thịt đỏ nhiều mỡ sang cá, hải sản, đậu hạt và thay mỡ chiên bằng dầu ô liu.',
          d4_7: 'Tiêu hóa êm hơn, da đỡ tiết dầu và cảm giác no kéo dài ổn định nhờ chất béo tốt kết hợp xơ.',
          w2: 'Trở thành thói quen ăn uống tự nhiên cho cả nhà; dễ duy trì bền vững nhiều năm.'
        },
        commonMistakes: [
          'Dùng dầu ô liu Extra Virgin để chiên ngập dầu nhiệt độ cao làm mất chất chống oxy hóa.',
          'Ăn quá nhiều bánh mì/mì ống đi kèm mà quên kiểm soát tổng năng lượng ngày.',
          'Thay cá béo bằng cá chiên giòn ngập dầu tại hàng quán.'
        ],
        notFor: [
          'Người dị ứng nặng với cả hải sản lẫn các loại hạt (cần điều chỉnh nguồn Omega-3 sang hạt chia/dầu hạt lanh).',
          'Người cần cắt calo thật sâu nhưng không có thói quen đong dầu ăn và hạt.'
        ]
      },
      'if-16-8': {
        vnFitStars: 4, vnFitLabel: 'Rất hợp dân văn phòng bận rộn',
        prosList: [
          'Tự động cắt giảm 1 bữa (bữa sáng) giúp giảm tổng calo tự nhiên và tiết kiệm thời gian nấu nướng/rửa bát.',
          'Cải thiện độ nhạy insulin nhờ kéo dài khoảng nghỉ tiêu hóa 16 giờ liên tục qua đêm.',
          'Khung ăn 11:30–19:30 cho phép ăn 2 bữa chính no đủ, dễ kết hợp cơm văn phòng hoặc ăn tối cùng gia đình.'
        ],
        consList: [
          '5–7 ngày đầu dễ bị đói cồn cào, hoa mắt hoặc khó tập trung vào khung 9h–11h sáng.',
          'Nguy cơ ăn bù quá đà (binge eating) lúc 11:30 hoặc ăn dồn quá nhiều calo vào bữa tối gây nặng bụng, khó ngủ.',
          'Khó đạt đủ đạm (≥1,6g/kg) và chất xơ trong 2–3 bữa nếu không chủ động tăng khẩu phần đạm và rau.'
        ],
        adaptationTimeline: {
          d1_3: 'Khung 9h–11h sáng dễ thấy đói do hormone ghrelin quen giờ ăn cũ — uống 1 cốc nước ấm hoặc trà xanh/cà phê đen không đường sẽ qua sau 20 phút.',
          d4_7: 'Cơn đói buổi sáng giảm hẳn, đầu óc tỉnh táo hơn vào buổi sáng và bữa trưa ăn ngon miệng hơn.',
          w2: 'Đồng hồ sinh học ổn định với khung ăn 11:30–19:30; cân nặng giảm đều mà không tốn công chia 5–6 bữa.'
        },
        commonMistakes: [
          'Uống cà phê sữa đá, bạc xỉu hoặc nước chanh mật ong trong giờ nhịn (phá vỡ hoàn toàn trạng thái nhịn ăn).',
          'Mở bữa lúc 11:30 bằng trà sữa, bánh ngọt hoặc cơm trắng nhiều dầu mỡ làm đường huyết vọt cao.',
          'Ăn thiếu đạm trong khung 8 giờ khiến cơ thể giảm cân nhưng mất cơ.'
        ],
        notFor: [
          'Phụ nữ mang thai, cho con bú, người dưới 18 tuổi, người có tiền sử rối loạn ăn uống.',
          'Người tiểu đường đang tiêm insulin/uống thuốc hạ đường huyết dễ tụt đường máu, người viêm loét dạ dày cấp đang đau khi đói.'
        ]
      },
      'vegan': {
        vnFitStars: 3, vnFitLabel: 'Dễ nấu tại nhà, cần chọn kỹ khi ăn ngoài',
        prosList: [
          'Mật độ chất xơ, vitamin C, Folate và chất chống oxy hóa rất cao — hỗ trợ hạ LDL-Cholesterol và nuôi lợi khuẩn ruột.',
          'Chi phí thực phẩm mềm hơn rõ rệt so với thực đơn nhiều thịt bò, cá hồi cao cấp.',
          '0 mg Cholesterol thực phẩm, giảm mạnh chất béo bão hòa, thân thiện môi trường.'
        ],
        consList: [
          'Nguy cơ cao thiếu Vitamin B12 (gây tổn thương thần kinh âm thầm nếu không dùng thực phẩm tăng cường hoặc viên uống).',
          'Khó đạt đủ đạm cao (cho người tập tạ) và dễ thiếu Sắt, Kẽm, Canxi, Omega-3 EPA/DHA, Choline nếu chỉ ăn cơm + rau + đậu phụ đơn điệu.',
          'Đồ chay ngoài quán tại Việt Nam thường nhiều tinh bột tinh chế, dầu chiên và đồ giả mặn siêu chế biến.'
        ],
        adaptationTimeline: {
          d1_3: 'Lượng chất xơ tăng nhanh có thể gây hơi đầy bụng nhẹ — nên uống đủ nước và ăn đậu đã ngâm/nấu kỹ.',
          d4_7: 'Cơ thể cảm thấy nhẹ bụng sau ăn, hệ tiêu hóa hoạt động đều đặn hơn.',
          w2: 'Ổn định khẩu vị thực vật; cần duy trì đều sữa đậu nành bổ sung B12, tempeh, đậu lăng, hạt chia và rau lá xanh đậm.'
        },
        commonMistakes: [
          'Chủ quan không bổ sung Vitamin B12 vì nghĩ "ăn nấm/rong biển là đủ".',
          'Ăn toàn cơm trắng + đồ chay chiên/kho mặn khiến tăng cân và tăng triglyceride dù ăn chay.',
          'Uống trà đậm ngay sau bữa ăn đậu/rau làm giảm 50% hấp thu Sắt thực vật (nên ăn kèm ổi/cam/chanh giàu Vitamin C).'
        ],
        notFor: [
          'Người không sẵn sàng theo dõi và bổ sung Vitamin B12 định kỳ.',
          'Trẻ nhỏ, phụ nữ mang thai hoặc người thiếu máu thiếu sắt nặng nếu không có chuyên gia dinh dưỡng đồng hành sát.'
        ]
      },
      'dash': {
        vnFitStars: 4, vnFitLabel: 'Hợp cơm gia đình nếu tập nêm nhạt',
        prosList: [
          'Được chứng minh lâm sàng giúp hạ huyết áp tâm thu rõ rệt chỉ sau 2–4 tuần, bảo vệ tim mạch và thận.',
          'Cực kỳ giàu Kali, Canxi, Magie và chất xơ từ rau củ, trái cây, sữa ít béo và cá nạc.',
          'An toàn cho cả gia đình nhiều lứa tuổi, không cần ăn kiêng kham khổ.'
        ],
        consList: [
          'Khó nhất với người Việt là giữ Natri ≤ 1.500 mg/ngày (chỉ 1 thìa hạt nêm + 1 bát nước phở đã vượt trần cả ngày).',
          'Rất khó ăn hàng quán thường xuyên vì nước dùng phở/bún, cơm văn phòng kho mặn đều thừa muối.',
          'Tuần đầu món ăn có cảm giác nhạt miệng nếu chưa quen dùng chanh, gừng, sả, tiêu và rau thơm thay muối.'
        ],
        adaptationTimeline: {
          d1_3: 'Cắt giảm nước chấm và hạt nêm làm món ăn thấy hơi nhạt; tận dụng vị ngọt tự nhiên từ cà chua, dứa, bí đỏ, hành gừng.',
          d4_7: 'Cơ thể thải bớt nước giữ do thừa muối — giảm phù mặt/chân buổi sáng và chỉ số huyết áp bắt đầu dịu hơn.',
          w2: 'Vị giác thích nghi với mức muối thấp; ăn đồ quán cũ sẽ thấy mặn rõ rệt.'
        },
        commonMistakes: [
          'Giảm muối trắng nhưng lại nêm nhiều hạt nêm, dầu hào, nước tương, mắm tôm (đều rất giàu Natri).',
          'Húp hết nước dùng phở/bún/canh chua ngoài quán.',
          'Tự ý bỏ thuốc huyết áp khi thấy huyết áp đẹp lên sau 2 tuần ăn DASH.'
        ],
        notFor: [
          'Người suy thận mạn (CKD) cần hạn chế Kali — tuyệt đối phải hỏi bác sĩ trước khi tăng mạnh rau củ/trái cây giàu Kali.'
        ]
      },
      'high-protein': {
        vnFitStars: 4, vnFitLabel: 'Rất hợp người tập gym & siết mỡ',
        prosList: [
          'Giữ khối cơ nạc tối đa khi thâm hụt calo và kích thích tăng cơ rõ rệt khi kết hợp tập kháng lực.',
          'Hiệu ứng sinh nhiệt thức ăn (TEF) cao nhất và khả năng giữ no lâu vượt trội, hạn chế ăn vặt ban đêm.',
          'Dễ phối hợp thịt gà, cá lóc, thịt thăn, trứng, đậu phụ quen thuộc tại chợ Việt.'
        ],
        consList: [
          'Chi phí thực phẩm hàng ngày cao hơn mặt bằng chung do tỷ trọng thịt cá/đạm nạc lên tới 40% calo.',
          'Dễ bị táo bón, khát nước hoặc nóng trong nếu ăn nhiều đạm nhưng uống ít nước và lơ là rau xanh.',
          'Đòi hỏi chuẩn bị/Meal Prep trước (ức gà, trứng, thịt nạc) vì cơm văn phòng ngoài quán thường rất ít đạm.'
        ],
        adaptationTimeline: {
          d1_3: 'Cảm giác no rất lâu sau mỗi bữa; nhớ uống đủ 35–45 ml nước/kg cân nặng.',
          d4_7: 'Giảm đau mỏi cơ sau buổi tập (DOMS), sức tập tạ ổn định hơn dù đang giảm mỡ.',
          w2: 'Cơ thể săn chắc rõ rệt hơn (tỷ lệ mỡ giảm trong khi số đo cơ giữ vững).'
        },
        commonMistakes: [
          'Dồn 80–100g đạm vào duy nhất bữa tối thay vì chia đều 3–4 bữa (25–40g/bữa) để tối ưu tổng hợp cơ.',
          'Cắt sạch tinh bột khi đang tập nặng khiến buổi tập hụt hơi, giảm hiệu suất.',
          'Chỉ ăn ức gà luộc khô khan dẫn tới ngán — nên xoay vòng cá, tôm, thịt bò thăn, trứng và sữa chua Hy Lạp.'
        ],
        notFor: [
          'Người có bệnh thận mạn (CKD) hoặc gout cấp đang bùng phát (cần bác sĩ điều chỉnh lượng và nguồn đạm).'
        ]
      },
      'pescatarian': {
        vnFitStars: 5, vnFitLabel: 'Cực hợp ẩm thực biển & sông nước VN',
        prosList: [
          'Rất giàu Omega-3 (EPA/DHA), Vitamin D, Vitamin B12 và I-ốt tự nhiên — tối ưu cho tim mạch, trí não và tuyến giáp.',
          'Loại bỏ thịt đỏ và thịt chế biến sẵn giúp giảm chất béo bão hòa mà vẫn nhẹ bụng, dễ tiêu hơn thịt.',
          'Dễ duy trì lâu dài hơn Thuần chay rất nhiều nhờ có cá, hải sản, trứng và sữa.'
        ],
        consList: [
          'Cần chú ý chọn cá tươi và đa dạng cá nhỏ/cá nước ngọt để tránh tích tụ thủy ngân từ cá biển lớn (cá ngừ lớn, cá kiếm).',
          'Mùi tanh cá đòi hỏi kỹ năng sơ chế (gừng, chanh, rượu trắng) và khó trữ Meal Prep quá 2 ngày hơn thịt gà.',
          'Không phù hợp với người dị ứng hải sản hoặc hay ăn hàng quán khu vực ít món cá.'
        ],
        adaptationTimeline: {
          d1_3: 'Thay toàn bộ thịt heo/bò/gà bằng cá lóc, cá thu, cá hồi, tôm, hến, trứng và đậu.',
          d4_7: 'Cảm giác tiêu hóa nhẹ nhàng hơn hẳn sau bữa tối, giấc ngủ êm hơn.',
          w2: 'Đạt ngưỡng Omega-3 và Vitamin D tự nhiên rất đẹp, dễ duy trì làm lối sống lâu dài.'
        },
        commonMistakes: [
          'Ăn cá chiên ngập dầu hoặc cá kho quá mặn làm mất lợi ích tim mạch của Omega-3.',
          'Chỉ ăn cá ngừ hộp/cá biển lớn liên tục mỗi ngày thay vì xoay vòng cá nhỏ (cá nục, cá trích, cá cơm, cá lóc).',
          'Bỏ quên rau xanh và ngũ cốc nguyên hạt.'
        ],
        notFor: [
          'Người dị ứng hải sản/cá hoặc người bị gout cấp (cần tiết chế cá trích, cá cơm, hải sản vỏ giàu purine).'
        ]
      },
      'lacto-ovo': {
        vnFitStars: 4, vnFitLabel: 'Chay linh hoạt, rất dễ tìm nguyên liệu',
        prosList: [
          'Dễ đạt đủ đạm hoàn chỉnh, Vitamin B12, Canxi và Choline hơn Thuần chay nhờ giữ lại trứng gà và sữa chua/sữa ít béo.',
          'Chi phí rất hợp lý, dễ chế biến nhanh (trứng, đậu phụ, sữa chua, nấm, rau củ).',
          'Giảm chất béo bão hòa và cholesterol từ thịt đỏ, tốt cho tim mạch và tiêu hóa.'
        ],
        consList: [
          'Vẫn có nguy cơ thiếu Sắt (đặc biệt ở nữ giới) vì trứng/sữa/đậu không cung cấp sắt Heme dễ hấp thu như thịt cá.',
          'Dễ tăng chất béo bão hòa nếu lạm dụng phô mai béo, bơ động vật và bánh ngọt làm từ trứng sữa.',
          'Thiếu hụt Omega-3 dạng EPA/DHA trực tiếp (chỉ có ALA từ hạt chia, óc chó với tỷ lệ chuyển đổi thấp).'
        ],
        adaptationTimeline: {
          d1_3: 'Bỏ thịt cá nhưng vẫn giữ trứng, sữa chua và đậu nên gần như không bị sốc khẩu vị hay đói nhanh.',
          d4_7: 'Tiêu hóa nhẹ hơn, ngân sách đi chợ giảm nhẹ so với thực đơn nhiều thịt cá.',
          w2: 'Cần chủ động ghép thực phẩm giàu Sắt (đậu lăng, cải bó xôi) với Vitamin C (cam, ổi, chanh) trong cùng bữa.'
        },
        commonMistakes: [
          'Ăn quá nhiều tinh bột tinh chế và bánh ngọt chay thay cho đạm từ trứng, đậu phụ, tempeh.',
          'Ăn quá nhiều phô mai béo/sữa đặc làm dư mỡ bão hòa và đường.',
          'Uống trà/cà phê ngay sát bữa ăn chay làm cản trở hấp thu Sắt.'
        ],
        notFor: [
          'Người dị ứng trứng hoặc bất dung nạp lactose nặng (nên chọn sữa chua ít lactose hoặc chuyển sang Thuần chay).'
        ]
      },
      'low-gi': {
        vnFitStars: 4, vnFitLabel: 'Dễ áp dụng nhờ đổi gạo lứt/khoai/đậu',
        prosList: [
          'Làm phẳng đỉnh đường huyết sau ăn — hết hẳn cơn buồn ngủ vật vã lúc 13h–14h chiều.',
          'Không cần cắt bỏ hoàn toàn tinh bột nên dễ duy trì, an toàn cho tiền tiểu đường và tiểu đường thai kỳ.',
          'Giàu chất xơ hòa tan, Magie và ưu tiên ngưỡng Folate mục tiêu 600 µg/ngày (phù hợp cả mẹ bầu tiểu đường thai kỳ).'
        ],
        consList: [
          'Cần chú ý cả cách nấu (khoai lang nướng chín nhừ hoặc cháo ninh nhuyễn làm GI tăng vọt dù nguyên liệu gốc GI thấp).',
          'Khó kiểm soát khi ăn cơm văn phòng/hàng quán vì đa số dùng cơm trắng, bún trắng, nước sốt có đường.',
          'Một số người mới ăn gạo lứt/đậu hạt dễ thấy hơi cứng bụng nếu không ngâm kỹ trước khi nấu.'
        ],
        adaptationTimeline: {
          d1_3: 'Thay cơm trắng bằng gạo lứt/yến mạch/khoai luộc vừa chín và tập thứ tự ăn: Rau → Đạm → Tinh bột.',
          d4_7: 'Giảm rõ rệt cảm giác thèm ngọt lúc 15h và đỡ buồn ngủ sau bữa trưa.',
          w2: 'Đường huyết sau ăn 1–2h ổn định hơn rõ rệt; mức năng lượng đều từ sáng tới tối.'
        },
        commonMistakes: [
          'Ăn khoai lang mật nướng quá chín hoặc nấu cháo gạo lứt quá nhừ làm tăng mạnh chỉ số GI.',
          'Uống nước ép trái cây (dù không thêm đường) vì mất chất xơ khiến đường hấp thu cực nhanh.',
          'Ăn tinh bột "trần" một mình mà không có rau và đạm đi kèm.'
        ],
        notFor: [
          'Người tiểu đường đang dùng insulin/thuốc hạ đường huyết cần theo dõi đường huyết mao mạch và chỉnh liều thuốc cùng bác sĩ.'
        ]
      },
      'low-fodmap': {
        vnFitStars: 2, vnFitLabel: 'Khó ăn ngoài vì quán VN nhiều hành tỏi',
        prosList: [
          'Giảm rõ rệt tình trạng đầy hơi, chướng bụng, đau quặn và rối loạn đại tiện ở ~70% người mắc Hội chứng ruột kích thích (IBS).',
          'Giúp xác định chính xác nhóm thực phẩm kích ứng riêng của cơ thể sau giai đoạn tái nạp.',
          'Vẫn đảm bảo đủ đạm, năng lượng và cơm trắng/bún gạo êm bụng.'
        ],
        consList: [
          'Rất khó ăn ngoài tại Việt Nam vì hành tây, hành tím, tỏi, hạt nêm, nấm xuất hiện trong hầu hết nước dùng và món xào.',
          'KHÔNG phải chế độ ăn trọn đời: kiêng kéo dài quá 6 tuần sẽ làm nghèo hệ vi sinh đường ruột (giảm lợi khuẩn Bifidobacteria).',
          'Danh mục thực phẩm dễ nhầm lẫn theo khẩu phần (cùng một loại rau/quả nhưng ăn ít là Low, ăn nhiều thành High FODMAP).'
        ],
        adaptationTimeline: {
          d1_3: 'Loại bỏ hoàn toàn hành tỏi, nấm, lúa mì, sữa nhiều lactose và đậu hạt lớn; nấu bằng dầu phi tỏi lọc bỏ xác hoặc gừng/lá hẹ.',
          d4_7: 'Bụng nhẹ hơn, giảm đáng kể tiếng sôi bụng và đầy hơi sau bữa ăn.',
          w2: 'Sau 2–6 tuần ổn định triệu chứng, bắt đầu bước TÁI NẠP (reintroduction) từng nhóm nhỏ dưới hướng dẫn chuyên gia dinh dưỡng/bác sĩ tiêu hóa.'
        },
        commonMistakes: [
          'Áp dụng giai đoạn loại trừ khắt khe kéo dài nhiều tháng liền gây thiếu chất xơ prebiotic.',
          'Nhầm lẫn bệnh viêm loét dạ dày/trào ngược (GERD) với IBS rồi kiêng khem quá mức không cần thiết.',
          'Quên kiểm tra hành tỏi phi và hạt nêm trong nước dùng ngoài quán.'
        ],
        notFor: [
          'Người khỏe mạnh không có triệu chứng IBS/đầy hơi mạn tính.',
          'Người suy dinh dưỡng, nhẹ cân hoặc có tiền sử rối loạn ăn uống (không nên tự giới hạn danh mục thực phẩm).'
        ]
      }
    };

    const VN_SURVIVAL_GUIDE = [
      {
        icon: '🍻', title: 'Đi ăn tiệc / nhậu / sinh nhật cuối tuần',
        strategy: 'Không nhịn đói cả ngày để "để bụng" (dễ ăn bù gấp đôi). Trước tiệc 1 giờ hãy ăn nhẹ 1 hộp sữa chua hoặc 1 quả trứng. Vào bàn ưu tiên 1 đĩa rau/gỏi + đạm nạc (tôm hấp, cá hấp, bò nướng) trước; xen kẽ 1 ly nước lọc sau mỗi ly bia/rượu và giới hạn tinh bột về nửa bát.'
      },
      {
        icon: '🍱', title: 'Ăn cơm văn phòng / đặt đồ ăn trưa',
        strategy: 'Áp dụng công thức gọi quán chuẩn: "Nửa cơm — Gấp đôi rau luộc — Thịt/cá kho bỏ nước sốt — Không đồ chiên". Nếu ăn phở/bún: dặn ít bánh, thịt nạc/gà bỏ da, ăn nhiều rau sống và để lại 1/2 nước dùng để cắt 700–1.000 mg Natri.'
      },
      {
        icon: '🧋', title: 'Cơn thèm đồ ngọt / trà sữa lúc 15h chiều',
        strategy: 'Thèm ngọt buổi chiều thường do bữa trưa nhiều cơm trắng (đường huyết tụt nhanh) hoặc thiếu nước. Hãy uống 1 cốc nước lớn trước, chờ 10 phút; nếu vẫn thèm, chọn 1 quả ổi/táo, 1 hộp sữa chua không đường rắc hạt chia hoặc trà xanh/cà phê sữa tươi không đường thay vì trà sữa đường đen.'
      },
      {
        icon: '✈️', title: 'Đi công tác / du lịch 3–5 ngày',
        strategy: 'Giữ vững 2 mỏ neo duy nhất: (1) Đủ đạm ở mỗi bữa chính (trứng/thịt/cá/đậu) và (2) Đủ 2L nước + 8.000 bước chân đi bộ tham quan. Chuyển sang khung ăn nhẹ buổi sáng (hoặc IF 16:8 nhẹ) để dành ngân sách calo thưởng thức đặc sản địa phương vào bữa trưa/tối.'
      },
      {
        icon: '📉', title: 'Chững cân 2 tuần dù ăn đúng thực đơn',
        strategy: 'Đừng vội cắt calo sâu dưới BMR. Kiểm tra 3 thủ phạm phổ biến nhất: (1) Dầu ăn, nước chấm, hạt/trái cây ăn vặt chưa ghi nhận; (2) Giữ nước do ăn mặn, thiếu ngủ <6h hoặc chu kỳ kinh nguyệt; (3) NEAT (đi lại hằng ngày) giảm vô thức. Hãy theo dõi đường trung bình trượt 7 ngày (tab Tiến độ) và bật Adaptive TDEE sau 14 ngày.'
      }
    ];

    const SMART_SWAPS = {
      salmon: 'Cá thu hoặc Cá nục tươi (giàu Omega-3 tương đương, tiết kiệm ~60% chi phí)',
      chicken_breast: 'Thịt heo thăn nạc, Cá lóc phi lê hoặc Tempeh / Đậu phụ (chay)',
      beef_lean: 'Thịt heo thăn nạc hoặc Ức gà (giảm chất béo bão hòa và chi phí)',
      shrimp: 'Mực tươi, Cá lóc hoặc Trứng gà + Đậu phụ (nếu kiêng hải sản)',
      avocado: 'Hạt óc chó (15g) hoặc 1 thìa canh dầu ô liu nguyên chất',
      oats: 'Khoai lang luộc vừa chín hoặc Cơm gạo lứt (cùng nhóm tinh bột GI thấp)',
      brown_rice: 'Bún gạo lứt, Khoai lang hoặc Miến dong (GI thấp, no lâu)',
      broccoli: 'Cải thìa, Cải bó xôi hoặc Rau muống luộc',
      greek_yogurt: 'Sữa chua không đường thường hoặc Sữa đậu nành không đường (thuần chay)',
      almond_flour: 'Hạt chia + Trứng hoặc Bột đậu gà (cho người ăn Low-Carb linh hoạt)',
      tofu: 'Tempeh (đậu nành lên men) hoặc Tàu hũ ky tươi (đậm đạm hơn)'
    };

    const SMART_SWAP_OPTIONS = {
      salmon: ['mackerel', 'scad_fish', 'snakehead_fish', 'sardine'],
      mackerel: ['salmon', 'scad_fish', 'tuna_fresh'],
      scad_fish: ['mackerel', 'basa_fish', 'tilapia'],
      snakehead_fish: ['tilapia', 'basa_fish', 'chicken_breast'],
      tilapia: ['snakehead_fish', 'basa_fish', 'tofu'],
      basa_fish: ['tilapia', 'snakehead_fish', 'tofu'],
      tuna_fresh: ['salmon', 'mackerel', 'chicken_breast'],
      chicken_breast: ['pork_lean', 'snakehead_fish', 'tofu', 'chicken_ta'],
      chicken_thigh: ['chicken_breast', 'pork_shoulder', 'duck_breast'],
      chicken_ta: ['chicken_breast', 'pork_lean', 'duck_breast'],
      pork_lean: ['chicken_breast', 'beef_lean', 'tofu'],
      pork_shoulder: ['pork_lean', 'chicken_thigh', 'beef_shank'],
      beef_lean: ['pork_lean', 'chicken_breast', 'beef_shank'],
      beef_shank: ['beef_lean', 'pork_shoulder', 'chicken_thigh'],
      beef_minced: ['pork_lean', 'chicken_breast', 'tempeh'],
      shrimp: ['squid', 'snakehead_fish', 'clam_meat', 'tofu'],
      squid: ['shrimp', 'octopus', 'snakehead_fish'],
      egg: ['egg_white', 'quail_egg', 'tofu'],
      egg_white: ['egg', 'chicken_breast', 'silken_tofu'],
      quail_egg: ['egg', 'tofu'],
      tofu: ['tempeh', 'silken_tofu', 'edamame'],
      silken_tofu: ['tofu', 'edamame', 'yogurt'],
      tempeh: ['tofu', 'edamame', 'chickpea'],
      edamame: ['tofu', 'chickpea', 'lentil'],
      chickpea: ['lentil', 'black_bean', 'edamame'],
      lentil: ['chickpea', 'mung_bean', 'edamame'],
      whole_bread: ['sweet_potato', 'oats', 'brown_rice'],
      oats: ['sweet_potato', 'brown_rice', 'quinoa'],
      brown_rice: ['sweet_potato', 'brown_noodle', 'white_rice', 'black_rice'],
      white_rice: ['brown_rice', 'sweet_potato', 'corn'],
      black_rice: ['brown_rice', 'quinoa', 'sweet_potato'],
      sweet_potato: ['potato', 'corn', 'brown_rice'],
      potato: ['sweet_potato', 'taro', 'corn'],
      corn: ['sweet_potato', 'brown_rice', 'potato'],
      brown_noodle: ['glass_noodle', 'brown_rice', 'whole_pasta'],
      broccoli: ['bok_choy', 'spinach', 'water_spinach', 'cauliflower'],
      bok_choy: ['choy_sum', 'spinach', 'broccoli'],
      spinach: ['bok_choy', 'malabar_spinach', 'rau_ngot'],
      water_spinach: ['bok_choy', 'choy_sum', 'amaranth'],
      tomato: ['bell_pepper', 'cucumber'],
      cucumber: ['tomato', 'lettuce', 'bell_pepper'],
      avocado: ['walnut', 'macadamia', 'olive_oil'],
      olive_oil: ['sesame_oil', 'avocado'],
      banana: ['apple', 'guava', 'papaya'],
      apple: ['guava', 'orange', 'strawberry'],
      orange: ['guava', 'pomelo', 'strawberry'],
      guava: ['orange', 'apple', 'papaya'],
      yogurt: ['greek_yogurt', 'soy_milk_b12'],
      greek_yogurt: ['yogurt', 'cottage_cheese', 'soy_milk_b12'],
      lowfat_milk: ['soy_milk_b12', 'almond_milk'],
      soy_milk_b12: ['almond_milk', 'lowfat_milk'],
      peanut_butter: ['walnut', 'almond', 'chia_seed'],
      chia_seed: ['pumpkin_seed', 'walnut', 'almond'],
      walnut: ['macadamia', 'almond', 'pumpkin_seed'],
      almond: ['walnut', 'pumpkin_seed', 'macadamia']
    };

    const ART_ASSETS = {
      plateMain: './assets/dishes/plateMain.webp',
      soupNoodle: './assets/dishes/soupNoodle.webp',
      breakfastSalad: './assets/dishes/breakfastSalad.webp',
      pantryFresh: './assets/dishes/pantryFresh.webp',
      salmonFish: './assets/dishes/salmonFish.webp',
      porkBeefBraised: './assets/dishes/porkBeefBraised.webp',
      tofuVegan: './assets/dishes/tofuVegan.webp',
      shrimpSeafood: './assets/dishes/shrimpSeafood.webp',
      phoBeef: './assets/dishes/phoBeef.webp',
      bunChaGrilled: './assets/dishes/bunChaGrilled.webp',
      springRollSalad: './assets/dishes/springRollSalad.webp',
      banhMiEgg: './assets/dishes/banhMiEgg.webp',
      canhSoup: './assets/dishes/canhSoup.webp',
      porridgeChao: './assets/dishes/porridgeChao.webp',
      sweetPotatoSnack: './assets/dishes/sweetPotatoSnack.webp',
      stirFryVeggies: './assets/dishes/stirFryVeggies.webp',
      fruitYogurtNuts: './assets/dishes/fruitYogurtNuts.webp',
      bunBoHue: './assets/dishes/bunBoHue.webp',
      comTamSuon: './assets/dishes/comTamSuon.webp',
      caKhoTo: './assets/dishes/caKhoTo.webp',
      gaLuocLaChanh: './assets/dishes/gaLuocLaChanh.webp',
      boLucLac: './assets/dishes/boLucLac.webp',
      smoothieChia: './assets/dishes/smoothieChia.webp',
      lauHaiSan: './assets/dishes/lauHaiSan.webp',
      banhCuon: './assets/dishes/banhCuon.webp',
      bunDau: './assets/dishes/bunDau.webp',
      miQuang: './assets/dishes/miQuang.webp',
      ketoEggAvocado: './assets/dishes/ketoEggAvocado.webp',
      coffeeTea: './assets/dishes/coffeeTea.webp',
      xoiDauXanh: './assets/dishes/xoiDauXanh.webp',
      caoLau: './assets/dishes/caoLau.webp',
      cheHatSen: './assets/dishes/cheHatSen.webp',
      huTieuMien: './assets/dishes/huTieuMien.webp',
      pastaBeef: './assets/dishes/pastaBeef.webp',
      banhBeoHue: './assets/dishes/banhBeoHue.webp',
      chickpeaCurry: './assets/dishes/chickpeaCurry.webp',
      khoQuaHam: './assets/dishes/khoQuaHam.webp',
      eggOmeletteTofu: './assets/dishes/eggOmeletteTofu.webp',
      almondPancake: './assets/dishes/almondPancake.webp',
      bananaPeanut: './assets/dishes/bananaPeanut.webp',
      goiGaSalad: './assets/dishes/goiGaSalad.webp',
      steamedFishGinger: './assets/dishes/steamedFishGinger.webp',
      boiledCornEgg: './assets/dishes/boiledCornEgg.webp',
      pokeBowlSalmon: './assets/dishes/pokeBowlSalmon.webp',
      tempehLemongrass: './assets/dishes/tempehLemongrass.webp',
      blackBeanPumpkin: './assets/dishes/blackBeanPumpkin.webp',
      comChayThapCam: './assets/dishes/comChayThapCam.webp',
      tofuBlackPepper: './assets/dishes/tofuBlackPepper.webp',
      tropicalFruitBowl: './assets/dishes/tropicalFruitBowl.webp',
      cottageCheeseBerries: './assets/dishes/cottageCheeseBerries.webp',
      mashedAvocadoNuts: './assets/dishes/mashedAvocadoNuts.webp',
      canhCuaRauDay: './assets/dishes/canhCuaRauDay.webp',
      liverHeartStirFry: './assets/dishes/liverHeartStirFry.webp',
      boiledPorkGinger: './assets/dishes/boiledPorkGinger.webp',
      duckBreastOrange: './assets/dishes/duckBreastOrange.webp',
      bunMocDocMung: './assets/dishes/bunMocDocMung.webp',
      bunRieuCua: './assets/dishes/bunRieuCua.webp',
      mienGaMangKho: './assets/dishes/mienGaMangKho.webp',
      bunTronNamBo: './assets/dishes/bunTronNamBo.webp',
      oatmealPorridge: './assets/dishes/oatmealPorridge.webp',
      comHenHue: './assets/dishes/comHenHue.webp',
      silkenTofuSteamed: './assets/dishes/silkenTofuSteamed.webp',
      avocadoToastEgg: './assets/dishes/avocadoToastEgg.webp',
      ketoPorkBelly: './assets/dishes/ketoPorkBelly.webp',
      phoGa: './assets/dishes/phoGa.webp',
      bambooTofuSoup: './assets/dishes/bambooTofuSoup.webp',
      mackerelTomato: './assets/dishes/mackerelTomato.webp',
      coconutNutsDrink: './assets/dishes/coconutNutsDrink.webp'
    };

      const GUIDE_CONTENT = {
        party: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5 space-y-1.5">
              <p class="font-bold text-amber-900">🍻 Đi tiệc / Ăn nhậu cuối tuần</p>
              <ul class="list-disc pl-4 space-y-1 text-xs text-amber-900/90">
                <li><strong>Không nhịn đói cả ngày trước tiệc:</strong> Bữa trưa ăn nhẹ giàu đạm + rau (ức gà/đậu hũ + rau luộc) để tối không bị ăn mất kiểm soát.</li>
                <li><strong>Thứ tự ăn trên bàn tiệc:</strong> Uống 1 cốc nước → Ăn rau/gỏi trước → Chọn món hấp/luộc/nướng ít sốt → Hạn chế đồ chiên bột & bia ngọt.</li>
                <li><strong>Sáng hôm sau:</strong> Quay lại thực đơn bình thường, uống thêm 500ml nước lọc để thải natri dư — tuyệt đối không nhịn bù cực đoan.</li>
              </ul>
            </div>
            <div class="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5 space-y-1.5">
              <p class="font-bold text-emerald-900">🧋 Lỡ tay uống trà sữa / Cà phê sữa đá?</p>
              <ul class="list-disc pl-4 space-y-1 text-xs text-emerald-900/90">
                <li>Cộng ngay vào mục <strong>Ghi nhận phát sinh (Calo ẩn)</strong> ở Tab Thực đơn để biết chính xác dư bao nhiêu kcal & đường.</li>
                <li>Giảm 1/2 khẩu phần tinh bột ở bữa tối cùng ngày (giữ nguyên đạm và rau) là tự động cân bằng lại 250–300 kcal mà không đói.</li>
                <li>Lần sau gọi <strong>30% đường, bỏ kem cheese/trân châu đường đen</strong> sẽ cắt ngay ~180–250 kcal.</li>
              </ul>
            </div>
          </div>`,
        label: `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
              <p class="font-bold text-slate-900">1. Soi "Đường ẩn" trên nhãn</p>
              <p>Đọc kỹ bảng thành phần: <em>đường tinh luyện, sirô bắp (HFCS), maltodextrin, mật đường</em> đứng trong 3 vị trí đầu = nhiều đường. Ưu tiên dưới <strong>5g đường/100g</strong>.</p>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
              <p class="font-bold text-slate-900">2. Kiểm soát Natri (Muối ẩn)</p>
              <p>Người ăn DASH/huyết áp nên chọn sản phẩm có Natri <strong>dưới 400mg/khẩu phần</strong> (tương đương &lt;1g muối). Lưu ý: 1 gói gia vị mì ăn liền đã chứa 1.200–1.800mg Natri.</p>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
              <p class="font-bold text-slate-900">3. Không nhầm "Khẩu phần"</p>
              <p>Nhãn hay ghi calo cho <em>1 khẩu phần (30g)</em> trong khi cả gói là 120g (4 khẩu phần). Luôn nhân đúng số khẩu phần bạn thực ăn.</p>
            </div>
          </div>`,
        week1: `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="rounded-xl bg-indigo-50/70 border border-indigo-200 p-3.5 space-y-1">
              <p class="font-bold text-indigo-900">🥑 Keto (7 ngày đầu)</p>
              <p>Dễ mệt nhẹ ("cúm Keto") do mất nước và điện giải. Chủ động bổ sung đủ <strong>2.5–3L nước + 3–4g Natri (muối biển) + rau lá xanh giàu Kali/Magie</strong> mỗi ngày.</p>
            </div>
            <div class="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5 space-y-1">
              <p class="font-bold text-amber-900">⏰ IF 16:8 (Tuần làm quen)</p>
              <p>3 ngày đầu có thể đẩy bữa sáng lùi dần từ 8h → 9h30 → 11h. Trong giờ nhịn chỉ uống nước lọc, trà xanh hoặc cà phê đen không đường/sữa.</p>
            </div>
            <div class="rounded-xl bg-teal-50/70 border border-teal-200 p-3.5 space-y-1">
              <p class="font-bold text-teal-900">🌿 Low-FODMAP (IBS)</p>
              <p>Chỉ loại trừ nghiêm ngặt trong <strong>2–6 tuần</strong> để giảm đầy hơi, sau đó thử nạp lại từng nhóm (hành tỏi, sữa, đậu, táo) để tìm đúng món gây kích ứng.</p>
            </div>
          </div>`
      };

    const GLOSSARY_DICT = {
      mifflin: {
        title: 'Công thức Mifflin-St Jeor',
        desc: 'Công thức chuẩn lâm sàng hiện nay để ước tính năng lượng nền (BMR) dựa trên giới tính, tuổi, chiều cao và cân nặng, chính xác hơn công thức Harris-Benedict cũ.',
        tip: 'Mẹo: NutriFlow tự động tính sẵn cho bạn và còn hỗ trợ hiệu chỉnh theo cân nặng thực tế ở tab Adaptive TDEE.'
      },
      macro: {
        title: 'Macro (Chất đa lượng)',
        desc: 'Gồm 3 nhóm sinh năng lượng chính: Tinh bột (Carb: 4 kcal/g), Chất đạm (Protein: 4 kcal/g) và Chất béo (Fat: 9 kcal/g).',
        tip: 'Mẹo: Đủ Đạm giúp giữ cơ và no lâu; cân bằng Carb & Fat giúp duy trì sức bền ổn định.'
      },
      micro: {
        title: 'Vi chất dinh dưỡng (26 dưỡng chất)',
        desc: 'Gồm các Vitamin (A, C, D, E, K, nhóm B, Choline) và Khoáng chất (Sắt, Canxi, Magie, Kali, Kẽm, I-ốt, Selen…) — cùng nhóm chất béo thiết yếu như Omega-3. Vi chất không sinh calo nhưng quyết định miễn dịch, giấc ngủ và chuyển hoá.',
        tip: 'Mẹo: Mở tab "Từ điển chất" hoặc kiểm tra thanh 26 dưỡng chất trong Thực đơn để biết ngày hôm đó thiếu chất gì.'
      },
      adaptive_tdee: {
        title: 'Adaptive TDEE (TDEE thích ứng)',
        desc: 'Thay vì chỉ đoán bằng công thức, hệ thống theo dõi cân nặng thực tế và lượng calo bạn nạp trong 2–3 tuần để tính ra mức đốt calo thật của riêng cơ thể bạn.',
        tip: 'Mẹo: Nhập cân nặng 2–3 lần/tuần ở tab Cân nặng để mở khoá Adaptive TDEE.'
      },
      gi: {
        title: 'Chỉ số GI (Glycemic Index)',
        desc: 'Thước đo tốc độ làm tăng đường huyết sau ăn (thang 0–100). Thực phẩm GI thấp (<55) như gạo lứt, khoai lang, yến mạch giúp no lâu và ít tích mỡ.',
        tip: 'Mẹo: Ăn rau xanh và đạm trước khi ăn cơm giúp giảm mạnh đỉnh đường huyết sau bữa ăn.'
      },
      net_carb: {
        title: 'Net Carb (Tinh bột hấp thu)',
        desc: 'Bằng Tổng tinh bột trừ đi Chất xơ. Đây là phần tinh bột thực sự ảnh hưởng đến đường huyết và trạng thái Ketosis.',
        tip: 'Mẹo: Với chế độ Keto, NutriFlow tự động canh trần Net Carb ≤ 30g/ngày.'
      },
      fodmap: {
        title: 'FODMAP thấp',
        desc: 'Nhóm thực phẩm ít đường lên men gây đầy hơi, chướng bụng; phù hợp cho người có dạ dày nhạy cảm hoặc hội chứng ruột kích thích (IBS).',
        tip: 'Mẹo: Bạn có thể bật bộ lọc "FODMAP thấp" trong mục Kho & Tủ lạnh để chọn nguyên liệu êm bụng.'
      }
    };
