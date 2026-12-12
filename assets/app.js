// NutriFlow V36 — iPhone 13 Pro Max UI/UX & Balanced Nutrition Engine

function iconSvg(name, cls = 'w-4 h-4') {

  return `<svg class="${cls} shrink-0" aria-hidden="true"><use href="#ico-${name}"/></svg>`;

}

    const INGREDIENTS = window.INGREDIENTS;
    const RECIPES = window.RECIPES;

    function computeRecipeStats(recipe) {
      const totals = { kcal: 0, carb: 0, protein: 0, fat: 0, satFat: 0, cholesterol: 0, fiber: 0, sodium: 0, potassium: 0, magnesium: 0, iron: 0, b12: 0, omega3: 0, calcium: 0, vitD: 0, zinc: 0, folate: 0, vitC: 0, vitA: 0, vitE: 0, vitK: 0, vitB1: 0, vitB6: 0, iodine: 0, selenium: 0, choline: 0, phosphorus: 0, addedSugar: 0, costVnd: 0 };
      const allergenSet = new Set();
      let giWeighted = 0, giCarbSum = 0;
      const fodmapRank = { low: 0, moderate: 1, high: 2 };
      let maxFodmap = 0;

      recipe.items.forEach(({ ingId, grams }) => {
        const ing = INGREDIENTS[ingId];
        if (!ing) return;
        const factor = grams / 100;
        Object.keys(ing.per100g).forEach(k => { totals[k] = (totals[k] || 0) + ing.per100g[k] * factor; });
        totals.addedSugar += (ing.addedSugar || 0) * factor;
        totals.costVnd += ing.pricePer100g * factor;
        ing.allergens.forEach(a => allergenSet.add(a));
        const itemCarb = Math.max(0, (ing.per100g.carb || 0) - (ing.per100g.fiber || 0)) * factor;
        if (itemCarb > 0 && (ing.gi || 0) > 0) {
          giWeighted += itemCarb * ing.gi;
          giCarbSum += itemCarb;
        }
        const fScore = fodmapRank[ing.fodmap || 'low'] || 0;
        if (fScore > maxFodmap) maxFodmap = fScore;
      });

      const giEstimate = giCarbSum > 0 ? Math.round(giWeighted / giCarbSum) : 0;
      const fodmapLevel = maxFodmap === 2 ? 'high' : (maxFodmap === 1 ? 'moderate' : 'low');

      return {
        ...recipe,
        kcal: Math.round(totals.kcal),
        carb: Math.round(totals.carb),
        protein: Math.round(totals.protein),
        fat: Math.round(totals.fat),
        netCarb: Math.max(0, Math.round(totals.carb - totals.fiber)),
        giEstimate,
        addedSugar: +totals.addedSugar.toFixed(1),
        fodmapLevel,
        micro: {
          fiber: +totals.fiber.toFixed(1),
          sodium: Math.round(totals.sodium),
          potassium: Math.round(totals.potassium),
          magnesium: Math.round(totals.magnesium),
          iron: +totals.iron.toFixed(1),
          b12: +totals.b12.toFixed(1),
          omega3: +totals.omega3.toFixed(1),
          calcium: Math.round(totals.calcium),
          vitD: +totals.vitD.toFixed(1),
          zinc: +totals.zinc.toFixed(1),
          folate: Math.round(totals.folate),
          satFat: +totals.satFat.toFixed(1),
          cholesterol: Math.round(totals.cholesterol),
          vitC: Math.round(totals.vitC),
          vitA: Math.round(totals.vitA),
          vitE: +totals.vitE.toFixed(1),
          vitK: Math.round(totals.vitK),
          vitB1: +totals.vitB1.toFixed(2),
          vitB6: +totals.vitB6.toFixed(2),
          iodine: Math.round(totals.iodine),
          selenium: +totals.selenium.toFixed(1),
          choline: Math.round(totals.choline),
          phosphorus: Math.round(totals.phosphorus),
          addedSugar: +totals.addedSugar.toFixed(1),
          netCarb: Math.max(0, Math.round(totals.carb - totals.fiber))
        },
        costVnd: Math.round(totals.costVnd / 1000) * 1000,
        allergens: Array.from(allergenSet)
      };
    }

    let ENRICHED_RECIPES = RECIPES.map(computeRecipeStats);


    function buildSampleWeightLogs() {
      const base = [
        [68.2, 1920], [68.0, 1890], [68.3, 2050], [67.9, 1860], [67.8, 1910], [67.9, 1980], [67.7, 1900],
        [67.6, 1870], [67.8, 2010], [67.5, 1880], [67.4, 1850], [67.3, 1920], [67.4, 1940], [67.1, 1890]
      ];
      const today = new Date();
      return base.map(([w, c], idx) => {
        const d = new Date(today);
        d.setDate(today.getDate() - (base.length - 1 - idx));
        return { date: d.toISOString().slice(0, 10), weight: w, calories: c };
      });
    }

    function analyzeDailyPlanProsCons(diet, plannedKcal, targetKcal, day26Planned, auditItems, dayCostVnd, activeSlotsCount) {
      const pros = [];
      const cons = [];
      const w = Number(state.profile.weight) || 68;
      const prot = day26Planned.protein || 0;
      const protPerKg = +(prot / w).toFixed(2);
      const fiber = day26Planned.fiber || 0;
      const sodium = day26Planned.sodium || 0;
      const sugar = day26Planned.addedSugar || 0;
      const omega3 = day26Planned.omega3 || 0;
      const okCount = auditItems.filter(x => x.status === 'ok').length;
      const lowItems = auditItems.filter(x => x.status === 'low').sort((a, b) => a.pct - b.pct);
      const overItems = auditItems.filter(x => x.status === 'over').sort((a, b) => b.pct - a.pct);

      if (protPerKg >= 1.4) pros.push(`Đạm dồi dào <strong>${Math.round(prot)}g</strong> (~${protPerKg}g/kg) giúp giữ cơ và no lâu.`);
      if (fiber >= 26) pros.push(`Giàu chất xơ (<strong>${fiber.toFixed(1)}g</strong>) — êm bụng, ổn định đường huyết sau ăn.`);
      if (omega3 >= 1.5) pros.push(`Nguồn Omega-3 tốt (<strong>${omega3.toFixed(1)}g</strong>) hỗ trợ kháng viêm & tim mạch.`);
      if (sugar <= 15) pros.push(`Đường bổ sung rất thấp (<strong>${sugar.toFixed(1)}g</strong>) — hạn chế tích mỡ nội tạng.`);
      if (okCount >= 20) pros.push(`Độ phủ vi chất xuất sắc: đạt <strong>${okCount}/26</strong> dưỡng chất thiết yếu.`);
      if (dayCostVnd > 0 && dayCostVnd <= 90000) pros.push(`Chi phí hợp lý (<strong>${formatVnd(dayCostVnd)}/ngày</strong> cho ${activeSlotsCount} bữa).`);
      if (Math.abs(plannedKcal - targetKcal) <= Math.max(120, targetKcal * 0.08)) pros.push(`Bám sát mục tiêu năng lượng (<strong>${plannedKcal.toLocaleString('vi-VN')} / ${targetKcal.toLocaleString('vi-VN')} kcal</strong>).`);

      const naLimit = diet.id === 'dash' ? 1500 : (diet.id === 'keto' ? 4000 : 2000);
      if (diet.id === 'keto' && sodium < 2500) {
        cons.push(`Keto cần <strong>2.500–3.500 mg Natri điện giải/ngày</strong> (thực đơn hiện đạt ${Math.round(sodium).toLocaleString('vi-VN')} mg) → chủ động nêm nhúm muối biển vào canh hoặc nước chanh để tránh mệt tuần đầu.`);
      }
      if (sodium > naLimit) cons.push(`Natri vượt trần (<strong>${Math.round(sodium).toLocaleString('vi-VN')} / ${naLimit.toLocaleString('vi-VN')} mg</strong>) → nêm nhạt hơn, pha loãng nước chấm hoặc đổi 1 món quán sang tự nấu.`);
      else if (diet.id !== 'keto' && sodium >= naLimit * 0.85) cons.push(`Natri khá sát trần (<strong>${Math.round(sodium).toLocaleString('vi-VN')} mg</strong>) → hạn chế húp hết nước canh/nước dùng.`);

      const sugLimit = state.profile.gender === 'male' ? 30 : 25;
      if (sugar > sugLimit) cons.push(`Đường bổ sung cao (<strong>${sugar.toFixed(1)}g</strong>) → giảm đồ uống có đường hoặc nước sốt pha sẵn.`);

      if (fiber < 22) cons.push(`Chất xơ còn thấp (<strong>${fiber.toFixed(1)}g</strong>) → thêm 1 đĩa rau luộc (~150g) hoặc 1 thìa hạt chia.`);
      if (protPerKg < 1.1) {
        const protAddTip = diet.id === 'vegan'
          ? '100g đậu phụ/tempeh, 1 ly sữa đậu nành B12 hoặc 1 phần đậu lăng'
          : (diet.id === 'lacto-ovo'
            ? '1 quả trứng luộc, 100g đậu phụ hoặc 1 hộp sữa chua Hy Lạp'
            : (diet.id === 'pescatarian'
              ? '1 quả trứng luộc, 100g đậu phụ hoặc tăng thêm 50g cá/tôm'
              : '1 quả trứng luộc, 100g đậu phụ hoặc đổi sang món giàu đạm hơn'));
        cons.push(`Đạm hơi thấp (<strong>${Math.round(prot)}g</strong> ≈ ${protPerKg}g/kg) → cân nhắc thêm ${protAddTip}.`);
      }
      if (overItems.length && !cons.some(c => c.includes('Natri') || c.includes('Đường'))) {
        cons.push(`Vượt trần ở: <strong>${overItems.slice(0, 2).map(x => `${x.n.name.split(' (')[0]} (${x.pct}%)`).join(', ')}</strong> → bấm "Đổi" 1 món để cân bằng lại.`);
      }
      const lowFoodItems = lowItems.filter(x => x.n.id !== 'vitD');
      if (lowFoodItems.length) {
        cons.push(`Cần bù thêm vi chất: <strong>${lowFoodItems.slice(0, 3).map(x => `${x.n.name.split(' (')[0]} (${x.pct}%)`).join(', ')}</strong> (xem gợi ý thực phẩm ở bảng Kiểm toán 26 chất bên dưới).`);
      }
      const vitDItem = lowItems.find(x => x.n.id === 'vitD');
      if (vitDItem) {
        cons.push(`<strong>Vitamin D (${vitDItem.pct}% từ thức ăn):</strong> Nguồn thực phẩm chỉ cung cấp ~10–35%; hãy tắm nắng sáng 10–15 phút (9h–10h30) 3–4 buổi/tuần.`);
      }
      if (dayCostVnd > 140000) {
        const swapBudgetTip = diet.id === 'vegan'
          ? 'đổi bớt hạt ngoại nhập/quả bơ sang đậu phụ, đậu đen, đậu lăng và rau theo mùa'
          : (diet.id === 'lacto-ovo'
            ? 'đổi bớt phô mai/hạt nhập khẩu sang trứng gà, đậu phụ và sữa chua thường'
            : (diet.id === 'pescatarian'
              ? 'đổi cá hồi/tôm lớn sang cá nục, cá lóc, trứng gà hoặc đậu phụ'
              : 'đổi cá hồi/thịt bò sang cá nục, ức gà hoặc trứng/đậu phụ'));
        cons.push(`Chi phí ngày này khá cao (<strong>${formatVnd(dayCostVnd)}</strong>) → có thể ${swapBudgetTip}.`);
      }

      if (!pros.length) pros.push(`Thực đơn tuân thủ đúng nguyên tắc cốt lõi của chế độ <strong>${diet.shortName}</strong>.`);
      if (!cons.length) cons.push(`Không có điểm trừ đáng kể — chỉ cần uống đủ nước và ăn đúng thứ tự Rau → Đạm → Tinh bột.`);
      return { pros: pros.slice(0, 4), cons: cons.slice(0, 4) };
    }

    function analyzeDishProsCons(r, diet) {
      const pros = [];
      const cons = [];
      const isOut = r.sourceType === 'dining_out';
      const titleLow = (r.title || '').toLowerCase();
      const ingIds = (r.items || []).map(i => i.ingId);

      if (r.protein >= 25) pros.push(`Giàu đạm chất lượng (${r.protein}g) — giữ cơ và no lâu 4–5 giờ.`);
      if (r.giEstimate > 0 && r.giEstimate <= 55) pros.push(`Chỉ số đường huyết thấp (GI ~${r.giEstimate}) — không gây buồn ngủ sau ăn.`);
      if (r.micro && r.micro.fiber >= 6) pros.push(`Giàu chất xơ (${r.micro.fiber}g) hỗ trợ tiêu hóa & kiểm soát mỡ máu.`);
      if (!isOut && r.prepMins <= 12) pros.push(`Chế biến siêu nhanh (${r.prepMins} phút) — hợp ngày bận rộn.`);
      if (r.costVnd > 0 && r.costVnd <= 28000) pros.push(`Chi phí mềm (${formatVnd(r.costVnd)}/phần).`);
      if (r.micro && r.micro.omega3 >= 1.0) pros.push(`Giàu Omega-3 (${r.micro.omega3}g) tốt cho tim mạch & kháng viêm.`);
      if (r.micro && r.micro.iron >= 3.5) pros.push(`Bổ sung lượng Sắt đáng kể (${r.micro.iron}mg).`);
      if (r.micro && r.micro.sodium <= 400) pros.push(`Hàm lượng Natri thấp (${r.micro.sodium}mg) — an toàn cho huyết áp.`);

      if (r.micro && r.micro.sodium >= 700) cons.push(`Natri tương đối cao (${r.micro.sodium}mg) — nên pha loãng nước chấm và không húp hết nước dùng.`);
      if (r.micro && r.micro.fiber < 3 && (r.slots.includes('lunch') || r.slots.includes('dinner'))) cons.push(`Ít chất xơ (${r.micro.fiber}g) — nên ăn kèm thêm 1 đĩa rau luộc hoặc dưa leo.`);
      if (r.micro && r.micro.cholesterol >= 200) cons.push(`Cholesterol cao (${r.micro.cholesterol}mg) — người mỡ máu cao nên cân đối lại trứng/hải sản ở các bữa khác.`);
      if (r.micro && r.micro.satFat >= 8) cons.push(`Chất béo bão hòa hơi cao (${r.micro.satFat}g) — hạn chế thêm dầu/mỡ khi chế biến.`);
      if (r.giEstimate >= 70) cons.push(`Chỉ số đường huyết cao (GI ~${r.giEstimate}) — nên ăn sau 1 đĩa rau xanh và kèm đạm để làm phẳng đỉnh đường huyết.`);
      if (r.fodmapLevel === 'high') cons.push(`Chứa thành phần FODMAP cao — người đang đầy hơi/IBS nên cân nhắc đổi món.`);
      if (isOut) cons.push(`Món ăn ngoài khó kiểm soát 100% dầu/đường ẩn — cần dặn kỹ quán theo mẹo bên dưới.`);

      // Smart Meal Prep storage & reheating guidance
      let mealPrep = 'Trữ hộp kín ngăn mát 2–3 ngày (để riêng rau tươi & nước sốt). Hâm bằng nồi chiên không dầu hoặc áp chảo lửa nhỏ 2–3 phút để không bị khô.';
      if (isOut) {
        mealPrep = 'Món hàng quán nên ăn nóng tại chỗ; nếu mua mang về hãy xin để riêng nước dùng/nước chấm và rau sống.';
      } else if (/gỏi|salad|cuốn|sinh tố|dầm|bơ sáp|sữa chua/.test(titleLow) || ingIds.includes('avocado') || ingIds.includes('lettuce')) {
        mealPrep = 'Nên ăn tươi ngay sau khi làm để giữ độ giòn và tránh quả bơ/rau bị thâm; nếu prep trước chỉ sơ chế nguyên liệu khô để riêng.';
      } else if (/cá |cá,|tôm|mực|hến|nghêu/.test(titleLow) || ingIds.some(id => /salmon|mackerel|basa|snakehead|tilapia|scad|sardine|tuna|carp|goby|cobia|shrimp|squid|clam|hard_clam/.test(id))) {
        mealPrep = 'Hải sản ngon nhất khi ăn ngay hoặc trữ mát tối đa 24–36 giờ; hâm nóng lại kèm gừng/tiêu để không bị tanh.';
      } else if (/cháo|súp|canh|hầm|yến mạch/.test(titleLow)) {
        mealPrep = 'Rất hợp Meal Prep 2–3 ngày (ngâm yến mạch qua đêm hoặc chia hộp canh/hầm sẵn), hâm lại bằng bếp hoặc vi sóng 2 phút.';
      }

      // Optimal meal timing
      let bestTiming = 'Phù hợp bữa chính cân bằng năng lượng trong ngày.';
      if (r.slots.includes('breakfast') && !r.slots.includes('dinner')) {
        if (diet && diet.id === 'if-16-8') {
          bestTiming = r.carb >= 35 ? 'Lý tưởng cho bữa mở ăn (11:30–12:30) hoặc trước tập 60–90 phút trong khung ăn 8 giờ.' : 'Lý tưởng cho bữa mở ăn lúc 11:30 giàu đạm/béo giúp tỉnh táo, không vọt đường huyết.';
        } else {
          bestTiming = r.carb >= 35 ? 'Lý tưởng cho bữa sáng hoặc trước tập 60–90 phút để nạp năng lượng bền.' : 'Lý tưởng cho bữa sáng giàu đạm/béo giúp tỉnh táo, không đói sớm.';
        }
      } else if (r.protein >= 30 && r.carb >= 30) {
        bestTiming = 'Rất tối ưu cho bữa sau tập (phục hồi glycogen + tổng hợp cơ bắp) hoặc bữa trưa làm việc cường độ cao.';
      } else if (r.carb <= 20 && r.protein >= 20) {
        bestTiming = 'Rất hợp bữa tối nhẹ tinh bột (không gây nặng bụng, hỗ trợ ngủ ngon và siết mỡ).';
      } else if (r.slots.includes('snack')) {
        bestTiming = 'Hợp bữa phụ lúc 15h–16h chiều để chặn cơn thèm ngọt hoặc nạp nhẹ trước buổi tập chiều 45–60 phút.';
      }

      if (!pros.length) pros.push(`Món ăn cân đối, phù hợp chế độ ${diet ? diet.shortName : 'ăn khoa học'}.`);
      if (!cons.length) cons.push('Cân đối tốt — chỉ cần giữ đúng định lượng dầu ăn và gia vị nêm.');
      return { pros: pros.slice(0, 4), cons: cons.slice(0, 3), mealPrep, bestTiming };
    }

    function getDishPrepAndVitaminTips(r) {
      const ids = (r.items || []).map(i => i.ingId);
      const t = (r.title || '').toLowerCase();
      let prepTip = 'Rửa rau củ dưới vòi nước chảy nhẹ rồi để ráo hẳn trước khi chế biến để món không bị ra nước nhạt vị.';
      if (ids.some(id => /salmon|mackerel|basa|snakehead|tilapia|scad|sardine|tuna|carp|goby|cobia|shrimp|squid|clam|hard_clam/.test(id))) {
        prepTip = 'Khử mùi tanh cá/hải sản bằng nước muối loãng pha vài lát gừng đập dập hoặc 1 thìa nước cốt chanh/rượu trắng trong 3 phút, thấm thật khô bằng giấy bếp trước khi áp chảo/hấp.';
      } else if (ids.some(id => /chicken/.test(id))) {
        prepTip = 'Thấm khô bề mặt thịt gà trước khi ướp để gia vị bám đều; với ức gà nên khứa nhẹ hoặc thái ngang thớ dày ~1,5cm, áp chảo lửa vừa rồi cho nghỉ 2 phút trước khi cắt để thịt mọng nước.';
      } else if (ids.some(id => /pork|beef|duck|liver/.test(id))) {
        prepTip = 'Thấm khô thịt trước khi ướp, thái lát mỏng ngang thớ để thịt mềm không bị dai; xào nhanh lửa lớn hoặc luộc/hầm vừa chín tới giúp giữ trọn độ ngọt và hạn chế mất nước.';
      } else if (ids.some(id => /tofu|tempeh|chickpea|lentil|bean/.test(id))) {
        prepTip = 'Ép nhẹ đậu phụ/tempeh qua khăn giấy cho ráo nước giúp áp chảo vàng giòn với rất ít dầu; các loại đậu hạt khô nên ngâm 6–8 giờ và bỏ nước ngâm để dễ tiêu, giảm đầy hơi.';
      }

      let vitTip = 'Ưu tiên hấp, áp chảo nhanh hoặc xào lửa lớn 2–3 phút thay vì luộc lâu để giữ trọn Vitamin C và nhóm B (Folate, B1).';
      if (ids.some(id => /salmon|mackerel|sardine|tuna|cobia/.test(id))) {
        vitTip = 'Omega-3 (EPA/DHA) trong cá béo rất nhạy nhiệt: chỉ áp chảo lửa vừa, hấp gừng hoặc nướng giấy bạc dưới 180°C (tránh chiên ngập dầu cháy khét) để bảo toàn trọn vẹn EPA/DHA và Vitamin D.';
      } else if (ids.some(id => /walnut|chia_seed|flax/.test(id))) {
        vitTip = 'Hạt chia/óc chó/hạt lanh giàu Omega-3 thực vật (ALA) dễ oxy hóa ở nhiệt cao: nên ngâm nở hạt chia 10–15 phút hoặc trộn trực tiếp vào sữa chua/sinh tố/yến mạch thay vì rang cháy.';
      } else if (ids.some(id => /carrot|pumpkin|sweet_potato|spinach|broccoli|rau_ngot|bell_pepper|tomato/.test(id))) {
        vitTip = 'Rau củ giàu tiền Vitamin A/E/K (cà rốt, bí đỏ, cải bó xôi, bông cải) nên ăn kèm 1 thìa nhỏ dầu ô liu/dầu mè hoặc chất béo từ đạm để tăng hấp thu gấp 3–5 lần; không nấu rau quá nhừ tránh mất 40–60% Vitamin C.';
      }
      return { prepTip, vitTip };
    }

    const STORAGE_KEY = 'nutriflow_prototype_v14';
    const DEFAULT_STATE = {
      activeTab: 'meals',
      iosControlsOpen: false,
      hasCompletedOnboarding: false,
      profile: {
        gender: 'male', age: 28, height: 170, weight: 68, activity: 1.375, goal: -300, preference: 'balanced',
        budget: 'all', allergens: []
      },
      useAdaptiveTdee: false,
      autoScalePortions: true,
      householdSize: 1,
      selectedDietId: 'eat-clean',
      selectedWeek: 1,
      selectedDay: 'd01',
      mealRegionFilter: 'all',
      strictRegionOnly: false,
      mealSourceFilter: 'all',
      groceryScope: 'week',
      compareFilter: 'all',
      compareIds: ['eat-clean', 'high-protein', 'mediterranean'],
      mealSwaps: {},
      checkedMeals: {},
      checkedGroceries: {},
      hideBoughtGroceries: false,
      darkMode: false,
      mealFiltersOpen: false,
      mobileMealPane: 'meals',
      guideTab: 'party',
      activeProfileId: 'p1',
      memberProfiles: [
        { id: 'p1', label: 'Cá nhân (Mặc định)', profile: { gender: 'male', age: 28, height: 170, weight: 68, activity: 1.375, goal: -300, preference: 'balanced', budget: 'all', allergens: [] }, selectedDietId: 'eat-clean' }
      ],
      customPrices: {},
      customRecipes: [],
      hiddenRecipes: [],
      favoriteRecipes: [],
      waterLogs: {},
      extraLogs: {},
      weightLogs: buildSampleWeightLogs(),
      dbMode: 'recipes',
      dbCat: 'all',
      dbSource: 'all',
      dbRegion: 'all',
      dbLowGi: false,
      dbLowFodmap: false,
      dbUnder35k: false,
      fridgeItems: ['egg', 'chicken_breast', 'bok_choy', 'brown_rice'],
      fridgeRespectDiet: false,
      fridgeCat: 'popular',
      fridgeSearch: '',
      fridgeHighMatchOnly: false,
      startOnMeals: false,
      selectedNutrientId: 'protein',
      nutGroupFilter: 'all',
      inspectFoodId: 'egg',
      dbSearch: '',
      schemaVersion: 36,
      lastActiveDate: '',
      selectedDate: '',
      ifWindowStart: '11:30',
      customGroceryItems: [],
      dailyConsumedKcal: {}
    };

    function getTodayStr() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function addDaysToStr(dateStr, deltaDays) {
      const parts = String(dateStr || getTodayStr()).split('-').map(Number);
      const dt = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
      dt.setDate(dt.getDate() + deltaDays);
      return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    }

    function getDayKeyForDate(dateStr) {
      const parts = String(dateStr || getTodayStr()).split('-').map(Number);
      const dt = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
      const epochDays = Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / 86400000);
      const idx = ((epochDays % 14) + 14) % 14;
      return DAYS[idx].key;
    }

    function getActiveLogDate() {
      if (!state.selectedDate || !/^\d{4}-\d{2}-\d{2}$/.test(state.selectedDate)) {
        state.selectedDate = getTodayStr();
      }
      return state.selectedDate;
    }

    function getDateForDayKey(dayKey) {
      const activeDate = getActiveLogDate();
      const activeDayKey = getDayKeyForDate(activeDate);
      const curIdx = Math.max(0, DAYS.findIndex(d => d.key === activeDayKey));
      const targetIdx = Math.max(0, DAYS.findIndex(d => d.key === dayKey));
      return addDaysToStr(activeDate, targetIdx - curIdx);
    }

    function normalizeActiveDateOnBoot() {
      const today = getTodayStr();
      if (state.lastActiveDate !== today || !state.selectedDate || !/^\d{4}-\d{2}-\d{2}$/.test(state.selectedDate)) {
        state.selectedDate = today;
        state.selectedDay = getDayKeyForDate(today);
        const dObj = DAYS.find(d => d.key === state.selectedDay);
        if (dObj) state.selectedWeek = dObj.week;
        state.lastActiveDate = today;
        return true;
      }
      return false;
    }

    function getMealCheckKey(dietId, dayKey, slotKey, dateStr = null) {
      const dt = dateStr || getActiveLogDate();
      return `${dt}_${dietId}_${dayKey}_${slotKey}`;
    }

    function getGroceryCheckKey(scope, dietId, ingId, dayKey, weekNum) {
      if (scope === 'day') return `day_${dayKey}_${dietId}_${ingId}`;
      if (scope === 'prep3') {
        const p3 = getPrep3Days(dayKey);
        return `prep3_${p3[0].key}_${dietId}_${ingId}`;
      }
      if (scope === 'week') return `week_${weekNum || 1}_${dietId}_${ingId}`;
      return `fortnight_${dietId}_${ingId}`;
    }


    const BASE_PRICES = Object.fromEntries(Object.entries(INGREDIENTS).map(([k, v]) => [k, v.pricePer100g]));

    const _smartDayPlanCache = new Map();
    const _groceryCache = new Map();

    function syncCustomPricesAndRecipes() {
      const cp = (state && state.customPrices) || {};
      Object.keys(INGREDIENTS).forEach(k => {
        INGREDIENTS[k].pricePer100g = Number(cp[k]) > 0 ? Number(cp[k]) : BASE_PRICES[k];
      });
      const customs = Array.isArray(state && state.customRecipes) ? state.customRecipes : [];
      ENRICHED_RECIPES = [...RECIPES, ...customs].map(computeRecipeStats);
      if (typeof _smartDayPlanCache !== 'undefined') _smartDayPlanCache.clear();
      if (typeof _groceryCache !== 'undefined') _groceryCache.clear();
    }

    let dbVisibleLimit = 20;
    let state = loadState();
    syncCustomPricesAndRecipes();
    let macroChart = null;
    let compareChart = null;
    let weightChart = null;
    let toastTimer = null;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('nutriflow_prototype_v13');
        if (!raw) return structuredClone(DEFAULT_STATE);
        const parsed = JSON.parse(raw);
        const LEGACY_ING_ALIAS = {
          chickpeas_cooked: 'chickpea',
          lentils_cooked: 'lentil',
          soy_milk_unsweet: 'soy_milk_b12',
          almond_milk_unsweet: 'almond_milk',
          baby_clams_hen: 'clam_meat'
        };
        const mapIngId = id => LEGACY_ING_ALIAS[id] || id;
        const merged = {
          ...structuredClone(DEFAULT_STATE),
          ...parsed,
          profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}), allergens: Array.isArray(parsed.profile && parsed.profile.allergens) ? parsed.profile.allergens : [] },
          weightLogs: Array.isArray(parsed.weightLogs) ? parsed.weightLogs : buildSampleWeightLogs()
        };
        if (Array.isArray(merged.fridgeItems)) {
          merged.fridgeItems = Array.from(new Set(merged.fridgeItems.map(mapIngId).filter(id => INGREDIENTS[id])));
        }
        if (merged.customPrices && typeof merged.customPrices === 'object') {
          const nextCp = {};
          Object.entries(merged.customPrices).forEach(([k, v]) => {
            const nk = mapIngId(k);
            if (INGREDIENTS[nk]) nextCp[nk] = v;
          });
          merged.customPrices = nextCp;
        }
        if (Array.isArray(merged.customRecipes)) {
          merged.customRecipes = merged.customRecipes.map(r => ({
            ...r,
            items: Array.isArray(r.items)
              ? r.items.map(it => ({ ...it, ingId: mapIngId(it.ingId) })).filter(it => INGREDIENTS[it.ingId])
              : []
          }));
        }
        if (merged.extraLogs && typeof merged.extraLogs === 'object') {
          Object.keys(merged.extraLogs).forEach(dk => {
            if (Array.isArray(merged.extraLogs[dk])) {
              merged.extraLogs[dk] = merged.extraLogs[dk].map(ex => ex && ex.ingId ? { ...ex, ingId: mapIngId(ex.ingId) } : ex);
            }
          });
        }
        if (merged.inspectFoodId) merged.inspectFoodId = mapIngId(merged.inspectFoodId);
        return merged;
      } catch (e) {
        return structuredClone(DEFAULT_STATE);
      }
    }

    let _idbSaveTimer = null;

    function syncCurrentToMemberSnapshot() {
      if (!state || !Array.isArray(state.memberProfiles)) return;
      const cur = state.memberProfiles.find(x => x.id === state.activeProfileId);
      if (!cur) return;
      cur.profile = structuredClone(state.profile);
      cur.selectedDietId = state.selectedDietId;
      cur.weightLogs = structuredClone(state.weightLogs || []);
      cur.waterLogs = structuredClone(state.waterLogs || {});
      cur.extraLogs = structuredClone(state.extraLogs || {});
      cur.checkedMeals = structuredClone(state.checkedMeals || {});
      cur.mealSwaps = structuredClone(state.mealSwaps || {});
      cur.dailyConsumedKcal = structuredClone(state.dailyConsumedKcal || {});
      cur.customGroceryItems = structuredClone(state.customGroceryItems || []);
      cur.ifWindowStart = state.ifWindowStart || '11:30';
    }

    function flushIndexedDBSave() {
      if (!window.NutriStorage || !window.NutriStorage.saveToIndexedDB) return;
      clearTimeout(_idbSaveTimer);
      _idbSaveTimer = null;
      syncCurrentToMemberSnapshot();
      window.NutriStorage.saveToIndexedDB(state);
    }

    function saveState(immediateIdb = false) {
      state.schemaVersion = 36;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
      if (window.NutriStorage && window.NutriStorage.saveToIndexedDB) {
        if (immediateIdb) {
          flushIndexedDBSave();
        } else {
          clearTimeout(_idbSaveTimer);
          _idbSaveTimer = setTimeout(() => {
            _idbSaveTimer = null;
            syncCurrentToMemberSnapshot();
            window.NutriStorage.saveToIndexedDB(state);
          }, 350);
        }
      }
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden', 'toast-enter');
      void el.offsetWidth;
      el.classList.add('toast-enter');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
    }

    function armTwoTap(btn, promptText, onConfirm) {
      if (!btn) return;
      let resetTimer = null;
      const origHtml = btn.innerHTML;
      btn.addEventListener('click', () => {
        if (btn.dataset.armed === '1') {
          clearTimeout(resetTimer);
          delete btn.dataset.armed;
          btn.innerHTML = origHtml;
          onConfirm();
        } else {
          btn.dataset.armed = '1';
          btn.textContent = promptText;
          showToast('Chạm thêm 1 lần nữa trong 3 giây để xác nhận.');
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            delete btn.dataset.armed;
            btn.innerHTML = origHtml;
          }, 3000);
        }
      });
    }

    function escapeHtml(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function normalizeVi(str) {
      return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
    }

    function formatVnd(amount) { return `${Math.round(amount).toLocaleString('vi-VN')} đ`; }

    // =========================================================================
    // 5. CORE LOGIC & FILTERING
    // =========================================================================
    function getDiet(id) { return DIETS.find(d => d.id === id) || DIETS[0]; }

    function computeAdaptiveStats() {
      const logs = [...(state.weightLogs || [])].sort((a, b) => a.date.localeCompare(b.date));
      if (logs.length < 2) return { valid: false, logs, ma7Series: logs.map(l => l.weight), adaptiveTdee: null };
      const ma7Series = logs.map((_, idx) => {
        const slice = logs.slice(Math.max(0, idx - 6), idx + 1);
        return +(slice.reduce((s, x) => s + Number(x.weight), 0) / slice.length).toFixed(2);
      });
      const latest = logs[logs.length - 1];
      const first = logs[0];
      const totalDays = Math.max(1, Math.round((new Date(latest.date) - new Date(first.date)) / 86400000));
      const latestMa7 = ma7Series[ma7Series.length - 1];
      const refIdx = Math.max(0, logs.length - 8);
      const prevMa7 = ma7Series[refIdx];
      const spanDays = Math.max(1, Math.round((new Date(latest.date) - new Date(logs[refIdx].date)) / 86400000));
      const recentLogs = logs.slice(refIdx + 1);
      const avgKcal = Math.round(recentLogs.reduce((s, x) => s + Number(x.calories), 0) / Math.max(1, recentLogs.length));
      const deltaKg = latestMa7 - prevMa7;
      const weeklyRate = +(deltaKg / spanDays * 7).toFixed(2);
      const adaptiveTdee = Math.min(4500, Math.max(1200, Math.round(avgKcal - ((deltaKg * 7700) / spanDays))));
      return { valid: logs.length >= 4, isPreliminary: logs.length < 14, logs, ma7Series, latestWeight: latest.weight, totalDelta: +(latest.weight - first.weight).toFixed(1), totalDays, latestMa7, weeklyRate, avgKcal, adaptiveTdee };
    }

    function calcMetrics() {
      const p = state.profile;
      const age = Math.min(85, Math.max(15, Number(p.age) || 28));
      const height = Math.min(220, Math.max(130, Number(p.height) || 170));
      const weight = Math.min(180, Math.max(35, Number(p.weight) || 68));
      const activity = Number(p.activity) || 1.375;
      const goal = Number(p.goal) || 0;
      const bmr = Math.round(10 * weight + 6.25 * height - 5 * age + (p.gender === 'male' ? 5 : -161));
      const formulaTdee = Math.round(bmr * activity);
      const adaptive = computeAdaptiveStats();
      const usingAdaptive = state.useAdaptiveTdee && adaptive.valid && adaptive.adaptiveTdee;
      const activeTdee = usingAdaptive ? adaptive.adaptiveTdee : formulaTdee;
      const minSafe = p.gender === 'male' ? 1500 : 1200;
      const rawTarget = activeTdee + goal;
      const targetKcal = Math.max(minSafe, rawTarget);
      const heightM = height / 100;
      const bmi = +(weight / (heightM * heightM)).toFixed(1);
      let bmiLabel = 'Bình thường';
      if (bmi < 18.5) bmiLabel = 'Thiếu cân';
      else if (bmi >= 23 && bmi < 25) bmiLabel = 'Thừa cân (Tiền béo phì)';
      else if (bmi >= 25 && bmi < 30) bmiLabel = 'Béo phì độ I';
      else if (bmi >= 30) bmiLabel = 'Béo phì độ II';
      return { bmr, formulaTdee, tdee: activeTdee, usingAdaptive, targetKcal, clamped: rawTarget < minSafe, belowBmr: targetKcal < bmr, bmi, bmiLabel, waterL: (weight * 0.035).toFixed(1) };
    }

    function calcMacros(targetKcal, diet) {
      return {
        carbG: Math.round((targetKcal * (diet.macroRatio.carb / 100)) / 4),
        proteinG: Math.round((targetKcal * (diet.macroRatio.protein / 100)) / 4),
        fatG: Math.round((targetKcal * (diet.macroRatio.fat / 100)) / 9)
      };
    }

    function getRecommendedDiets() {
      const { goal, preference } = state.profile;
      return DIETS.map(d => {
        let score = 70;
        if (goal < 0 && d.goals.includes('fat-loss')) score += 10;
        if (goal > 0 && d.goals.includes('muscle-gain')) score += 14;
        if (goal === 0 && d.goals.includes('maintenance')) score += 10;
        if (preference === 'balanced' && ['eat-clean', 'mediterranean', 'dash'].includes(d.id)) score += 15;
        if (preference === 'muscle' && ['high-protein', 'eat-clean', 'low-carb'].includes(d.id)) score += 18;
        if (preference === 'fast-fat-loss' && ['low-carb', 'keto', 'if-16-8'].includes(d.id)) score += 16;
        if (preference === 'heart-bp' && ['dash', 'mediterranean', 'pescatarian'].includes(d.id)) score += 18;
        if (preference === 'blood-sugar' && ['low-gi', 'low-carb', 'keto'].includes(d.id)) score += 18;
        if (preference === 'gut' && ['low-fodmap', 'eat-clean'].includes(d.id)) score += 20;
        if (preference === 'busy' && ['if-16-8', 'eat-clean', 'high-protein'].includes(d.id)) score += 16;
        if (preference === 'plant' && ['vegan', 'lacto-ovo', 'pescatarian'].includes(d.id)) score += 18;
        return { diet: d, score: Math.min(98, score) };
      }).sort((a, b) => b.score - a.score).slice(0, 3);
    }

    function getMealSlotsForDiet(dietId) {
      if (dietId === 'if-16-8') return MEAL_SLOTS.filter(s => s.key !== 'breakfast');
      return MEAL_SLOTS;
    }

    function getFilteredRecipesFor(dietId, slotKey) {
      const blocked = state.profile.allergens || [];
      const budget = state.profile.budget || 'all';
      const source = state.mealSourceFilter || 'all';
      const region = state.mealRegionFilter || 'all';

      let pool = ENRICHED_RECIPES.filter(r => r.diets.includes(dietId) && r.slots.includes(slotKey) && !r.allergens.some(a => blocked.includes(a)));

      if (source === 'home') {
        const homeOnly = pool.filter(r => r.sourceType === 'home');
        if (homeOnly.length) pool = homeOnly;
      } else if (source === 'dining_out') {
        pool = [...pool.filter(r => r.sourceType === 'dining_out'), ...pool.filter(r => r.sourceType === 'home')];
      }

      if (region !== 'all') {
        const exact = pool.filter(r => r.region === region);
        if (state.strictRegionOnly && exact.length) {
          pool = exact;
        } else {
          pool = [...exact, ...pool.filter(r => r.region !== region)];
        }
      }

      const lowCap = slotKey === 'snack' ? 12000 : (slotKey === 'breakfast' ? 18000 : 25000);
      const midCap = slotKey === 'snack' ? 20000 : (slotKey === 'breakfast' ? 35000 : 42000);
      if (budget === 'low') {
        const cheap = pool.filter(r => r.costVnd <= lowCap);
        pool = cheap.length ? cheap.sort((a, b) => a.costVnd - b.costVnd) : [...pool].sort((a, b) => a.costVnd - b.costVnd);
      } else if (budget === 'mid') {
        const mid = pool.filter(r => r.costVnd <= midCap);
        pool = mid.length ? mid : [...pool].sort((a, b) => a.costVnd - b.costVnd);
      } else if (budget === 'high') {
        pool = [...pool].sort((a, b) => b.costVnd - a.costVnd);
      }
      const hidden = new Set(Array.isArray(state.hiddenRecipes) ? state.hiddenRecipes : []);
      if (hidden.size) {
        const visible = pool.filter(r => !hidden.has(r.id));
        if (visible.length) pool = visible;
      }
      const favs = new Set(Array.isArray(state.favoriteRecipes) ? state.favoriteRecipes : []);
      if (favs.size) {
        pool = [...pool.filter(r => favs.has(r.id)), ...pool.filter(r => !favs.has(r.id))];
      }
      return pool;
    }



    function buildSmartDayPlan(dietId, dayKey) {
      const m = calcMetrics();
      const cacheKey = `${dietId}|${dayKey}|${state.mealRegionFilter}|${state.strictRegionOnly ? 1 : 0}|${state.mealSourceFilter}|${state.profile.budget}|${(state.profile.allergens || []).join(',')}|${(state.hiddenRecipes || []).join(',')}|${(state.favoriteRecipes || []).join(',')}|${ENRICHED_RECIPES.length}|${m.targetKcal}`;
      if (_smartDayPlanCache.has(cacheKey)) return _smartDayPlanCache.get(cacheKey);

      const diet = getDiet(dietId);
      const slots = getMealSlotsForDiet(dietId);
      const dayIdx = Math.max(0, DAYS.findIndex(d => d.key === dayKey));

      // Build rotated candidate index slices per slot to keep 14-day variety
      const slotPools = slots.map(slot => {
        const pool = getFilteredRecipesFor(dietId, slot.key);
        const slotOffset = MEAL_SLOTS.findIndex(s => s.key === slot.key);
        const stride = slot.key === 'dinner' ? 3 : (slot.key === 'lunch' ? 2 : 1);
        const baseStart = pool.length ? (dayIdx * stride + slotOffset * 2) % pool.length : 0;
        const candCount = Math.min(pool.length, 4);
        const cands = [];
        for (let k = 0; k < candCount; k++) {
          cands.push((baseStart + k * (pool.length >= 12 ? 3 : 1)) % pool.length);
        }
        return { slotKey: slot.key, pool, cands };
      });

      const result = {};
      if (slotPools.some(sp => !sp.pool.length)) {
        slotPools.forEach(sp => { result[sp.slotKey] = 0; });
        _smartDayPlanCache.set(cacheKey, result);
        return result;
      }

      const targetC = diet.macroRatio.carb;
      const targetP = diet.macroRatio.protein;
      const targetF = diet.macroRatio.fat;
      const maxScale = dietId === 'if-16-8' ? 1.65 : 1.45;
      let bestScore = Infinity;
      let bestCombo = slotPools.map(sp => sp.cands[0]);

      const curCombo = new Array(slotPools.length);
      const search = (depth) => {
        if (depth === slotPools.length) {
          let kcal = 0, c = 0, p = 0, f = 0, na = 0, netC = 0;
          const usedIds = new Set();
          let dupPenalty = 0;
          for (let i = 0; i < slotPools.length; i++) {
            const rec = slotPools[i].pool[curCombo[i]];
            if (usedIds.has(rec.id)) dupPenalty += 250;
            usedIds.add(rec.id);
            kcal += rec.kcal;
            c += rec.carb;
            p += rec.protein;
            f += rec.fat;
            na += (rec.micro && rec.micro.sodium) || 0;
            netC += rec.netCarb || 0;
          }
          const macroKcal = Math.max(1, c * 4 + p * 4 + f * 9);
          const cPct = (c * 400) / macroKcal;
          const pPct = (p * 400) / macroKcal;
          const fPct = (f * 900) / macroKcal;

          let score = dupPenalty
            + Math.abs(cPct - targetC) * 1.1
            + Math.abs(pPct - targetP) * 1.4
            + Math.abs(fPct - targetF) * 1.0;

          if (dietId === 'dash' && na > 1400) score += (na - 1400) * 0.08;
          if (dietId === 'keto' && netC > 30) score += (netC - 30) * 4.0;
          if (kcal * maxScale < m.targetKcal) score += (m.targetKcal - kcal * maxScale) * 0.06;
          if (kcal * 0.70 > m.targetKcal) score += (kcal * 0.70 - m.targetKcal) * 0.06;

          if (score < bestScore) {
            bestScore = score;
            bestCombo = curCombo.slice();
          }
          return;
        }
        const cands = slotPools[depth].cands;
        for (let j = 0; j < cands.length; j++) {
          curCombo[depth] = cands[j];
          search(depth + 1);
        }
      };
      search(0);

      slotPools.forEach((sp, i) => { result[sp.slotKey] = bestCombo[i]; });
      if (_smartDayPlanCache.size > 200) _smartDayPlanCache.clear();
      _smartDayPlanCache.set(cacheKey, result);
      return result;
    }

    function getSelectedRecipeFor(dietId, dayKey, slotKey) {
      const pool = getFilteredRecipesFor(dietId, slotKey);
      const swapKey = `${dietId}_${dayKey}_${slotKey}`;
      if (!pool.length) return { recipe: null, idx: 0, total: 0, swapKey };
      const plan = buildSmartDayPlan(dietId, dayKey);
      const defaultIdx = (plan[slotKey] !== undefined ? plan[slotKey] : 0) % pool.length;
      const idx = state.mealSwaps[swapKey] !== undefined ? state.mealSwaps[swapKey] % pool.length : defaultIdx;
      return { recipe: pool[idx], idx, total: pool.length, swapKey };
    }

    // =========================================================================
    // 6. RECIPE MODAL (STEP-BY-STEP + LOW-SALT & LOW-OIL TIPS)
    // =========================================================================

    function getDaySlotScales(dietId, dayKey) {
      const slots = getMealSlotsForDiet(dietId);
      const out = {};
      if (!state.autoScalePortions) {
        slots.forEach(s => { out[s.key] = 1.0; });
        return out;
      }
      const m = calcMetrics();
      const target = m.targetKcal;
      const baseMap = {};
      let baseSum = 0;
      slots.forEach(s => {
        const { recipe } = getSelectedRecipeFor(dietId, dayKey, s.key);
        const k = recipe ? recipe.kcal : 0;
        baseMap[s.key] = k;
        baseSum += k;
      });
      if (baseSum <= 0) {
        slots.forEach(s => { out[s.key] = 1.0; });
        return out;
      }

      const shares = dietId === 'if-16-8'
        ? { lunch: 0.43, snack: 0.14, dinner: 0.43 }
        : { breakfast: 0.24, lunch: 0.33, snack: 0.13, dinner: 0.30 };
      const maxMainScale = dietId === 'if-16-8' ? 1.65 : 1.45;

      let snackScaledKcal = 0;
      const snackBase = baseMap.snack || 0;
      if (snackBase > 0 && shares.snack) {
        const snackTarget = Math.min(target * shares.snack, 310);
        const snackScale = +Math.max(0.55, Math.min(1.30, snackTarget / snackBase)).toFixed(2);
        out.snack = snackScale;
        snackScaledKcal = snackBase * snackScale;
      } else if (baseMap.snack !== undefined) {
        out.snack = 1.0;
      }

      const mainSlots = slots.filter(s => s.key !== 'snack');
      const mainShareTotal = Math.max(0.01, mainSlots.reduce((s, sl) => s + (shares[sl.key] || 0.3), 0));
      const remainingTarget = Math.max(400, target - snackScaledKcal);

      mainSlots.forEach(s => {
        const b = baseMap[s.key] || 0;
        if (b <= 0) { out[s.key] = 1.0; return; }
        const slotTarget = remainingTarget * ((shares[s.key] || 0.3) / mainShareTotal);
        out[s.key] = +Math.max(0.70, Math.min(maxMainScale, slotTarget / b)).toFixed(2);
      });
      return out;
    }

    function getDayPortionScale(dietId, dayKey) {
      if (!state.autoScalePortions) return 1.0;
      const m = calcMetrics();
      let baseKcal = 0;
      getMealSlotsForDiet(dietId).forEach(slot => {
        const { recipe } = getSelectedRecipeFor(dietId, dayKey, slot.key);
        if (recipe) baseKcal += recipe.kcal;
      });
      if (baseKcal <= 0) return 1.0;
      const raw = m.targetKcal / baseKcal;
      const maxScale = dietId === 'if-16-8' ? 1.65 : 1.45;
      return +Math.max(0.70, Math.min(maxScale, raw)).toFixed(2);
    }

    function scaleRecipe(recipe, scale, dietId = state.selectedDietId) {
      if (!recipe || !scale || Math.abs(scale - 1) < 0.02) return recipe;
      const scaledItems = recipe.items.map(({ ingId, grams }) => {
        const ing = INGREDIENTS[ingId];
        let effScale = (ing && ing.cat === 'Sữa, Hạt & Gia vị' && grams <= 15) ? 1.0 : scale;
        // Diet-aware guards: keep Keto carb-bearing items capped when scaling up; keep DASH salty sauces steady
        if (ing && scale > 1.0) {
          if (dietId === 'keto' && (ing.per100g.carb - ing.per100g.fiber) >= 8) effScale = 1.0;
          if (dietId === 'dash' && ing.per100g.sodium >= 500) effScale = 1.0;
        }
        const newGrams = Math.max(5, Math.round((grams * effScale) / 5) * 5);
        return { ingId, grams: newGrams };
      });
      return computeRecipeStats({ ...recipe, items: scaledItems });
    }

    function multiplyServings(recipe, servingsMult) {
      if (!recipe || !servingsMult || servingsMult <= 1) return recipe;
      const scaledItems = recipe.items.map(({ ingId, grams }) => ({
        ingId,
        grams: Math.max(1, Math.round(grams * servingsMult))
      }));
      return computeRecipeStats({ ...recipe, items: scaledItems });
    }

    function getDishArtwork(recipe) {
      const t = ((recipe && (recipe.title || recipe.name)) || '').toLowerCase();
      const ids = (recipe && recipe.items ? recipe.items : []).map(x => x.ingId);

      // 1. Exact Iconic Vietnamese & Signature Dishes
      if (/cà phê|nhịn sáng|if 16:8/.test(t)) return ART_ASSETS.coffeeTea;
      if (/^xôi |\+ xôi |& xôi /.test(t)) return ART_ASSETS.xoiDauXanh;
      if (/cao lầu/.test(t)) return ART_ASSETS.caoLau;
      if (/chè /.test(t)) return ART_ASSETS.cheHatSen;
      if (/pancake/.test(t)) return ART_ASSETS.almondPancake;
      if (/chuối chín.*bơ đậu phộng|bơ đậu phộng.*chuối/.test(t) && !/bánh mì/.test(t)) return ART_ASSETS.bananaPeanut;
      if (/poke bowl|quinoa trộn cá hồi/.test(t)) return ART_ASSETS.pokeBowlSalmon;
      if (/ngô nếp/.test(t)) return ART_ASSETS.boiledCornEgg;
      if (/cơm hến/.test(t)) return ART_ASSETS.comHenHue;
      if (/bánh bèo|bánh nậm|bánh lọc/.test(t)) return ART_ASSETS.banhBeoHue;
      if (/mì ống/.test(t)) return ART_ASSETS.pastaBeef;
      if (/cà ri đậu gà|đậu gà hầm/.test(t)) return ART_ASSETS.chickpeaCurry;
      if (/tempeh/.test(t)) return ART_ASSETS.tempehLemongrass;
      if (/đậu đen hầm bí đỏ/.test(t)) return ART_ASSETS.blackBeanPumpkin;
      if (/cơm chay thập cẩm|cơm chay tự chọn/.test(t)) return ART_ASSETS.comChayThapCam;
      if (/đậu phụ kho tiêu|nấm đùi gà kho tiêu/.test(t)) return ART_ASSETS.tofuBlackPepper;
      if (/canh măng tươi|đậu ngự nấu canh măng/.test(t)) return ART_ASSETS.bambooTofuSoup;
      if (/đậu phụ non hấp|đậu phụ non dầm|đậu hũ nhồi nấm/.test(t)) return ART_ASSETS.silkenTofuSteamed;
      if (/ức vịt áp chảo/.test(t)) return ART_ASSETS.duckBreastOrange;
      if (/canh cua rau đay/.test(t)) return ART_ASSETS.canhCuaRauDay;
      if (/gan gà xào|tim heo xào/.test(t)) return ART_ASSETS.liverHeartStirFry;
      if (/thịt ba chỉ áp chảo/.test(t)) return ART_ASSETS.ketoPorkBelly;
      if (/thịt thăn luộc|bắp bò luộc|thịt heo nạc luộc/.test(t)) return ART_ASSETS.boiledPorkGinger;
      if (/bún mọc/.test(t)) return ART_ASSETS.bunMocDocMung;
      if (/bún riêu/.test(t)) return ART_ASSETS.bunRieuCua;
      if (/phở gà/.test(t)) return ART_ASSETS.phoGa;
      if (/miến gà|miến dong/.test(t)) return ART_ASSETS.mienGaMangKho;
      if (/bún.*trộn|bún.*xào/.test(t)) return ART_ASSETS.bunTronNamBo;
      if (/cháo yến mạch/.test(t) && !/thịt thăn/.test(t)) return ART_ASSETS.oatmealPorridge;
      if (/bánh mì.*bơ sáp/.test(t)) return ART_ASSETS.avocadoToastEgg;
      if (/bánh mì.*bơ đậu phộng.*chuối/.test(t)) return ART_ASSETS.bananaPeanut;
      if (/cá thu sốt cà chua/.test(t)) return ART_ASSETS.mackerelTomato;
      if (/phô mai cheddar|phô mai tươi cottage|cottage/.test(t)) return ART_ASSETS.cottageCheeseBerries;
      if (/bơ sáp dầm|quả bơ dầm/.test(t)) return ART_ASSETS.mashedAvocadoNuts;
      if (/bưởi|thanh long|đu đủ|dưa hấu/.test(t)) return ART_ASSETS.tropicalFruitBowl;
      if (/khổ qua nhồi|sườn non hầm|khoai môn hầm/.test(t)) return ART_ASSETS.khoQuaHam;
      if (/lẩu/.test(t)) return ART_ASSETS.lauHaiSan;
      if (/bánh cuốn/.test(t)) return ART_ASSETS.banhCuon;
      if (/bún đậu/.test(t)) return ART_ASSETS.bunDau;
      if (/mì quảng/.test(t)) return ART_ASSETS.miQuang;
      if (/hủ tiếu/.test(t)) return ART_ASSETS.huTieuMien;
      if (/bún bò/.test(t)) return ART_ASSETS.bunBoHue;
      if (/phở/.test(t)) return ART_ASSETS.phoBeef;
      if (/cơm tấm/.test(t)) return ART_ASSETS.comTamSuon;
      if (/bún chả|bún thịt nướng/.test(t)) return ART_ASSETS.bunChaGrilled;
      if (/cháo/.test(t)) return ART_ASSETS.porridgeChao;
      if (/sinh tố|whey|lắc sữa/.test(t)) return ART_ASSETS.smoothieChia;
      if (/bò lúc lắc|bò né|thịt bò áp chảo|thịt bò xào|bò xay xào/.test(t)) return ART_ASSETS.boLucLac;
      if (/gà ta luộc|ức gà luộc/.test(t)) return ART_ASSETS.gaLuocLaChanh;
      if (/tôm hấp nước dừa/.test(t)) return ART_ASSETS.shrimpSeafood;
      if (/canh chua|canh hến/.test(t)) return ART_ASSETS.canhSoup;
      if (/cá.*kho|cá chép om/.test(t)) return ART_ASSETS.caKhoTo;
      if (/cá diêu hồng hấp|cá basa nướng|cá nục hấp/.test(t)) return ART_ASSETS.steamedFishGinger;
      if (/gỏi gà|gỏi bò|gỏi |nộm/.test(t) && !/gỏi cuốn/.test(t)) return ART_ASSETS.goiGaSalad;
      if (/gỏi cuốn|bánh tráng.*cuốn|cuốn rau/.test(t)) return ART_ASSETS.springRollSalad;
      if (/bánh mì/.test(t)) return ART_ASSETS.banhMiEgg;

      // 2. Specific Breakfast, Egg, Noodle & Snack Styles
      if (/trứng cuộn|trứng đúc|trứng bác|trứng hấp|trứng chiên/.test(t)) return ART_ASSETS.eggOmeletteTofu;
      if (/yến mạch|granola|salad đậu gà/.test(t)) return ART_ASSETS.breakfastSalad;
      if (/^khoai lang/.test(t) && !/tôm rim/.test(t)) return ART_ASSETS.sweetPotatoSnack;
      if (/(trứng|ốp la).*(bơ|salad|dưa leo|cải bó xôi|phô mai|khoai tây)/.test(t)) return ART_ASSETS.ketoEggAvocado;
      if (/bún/.test(t)) return ART_ASSETS.soupNoodle;
      if (/nước dừa tươi|sữa hạnh nhân.*óc chó|hạt macca.*trà xanh/.test(t)) return ART_ASSETS.coconutNutsDrink;
      if (/táo|ổi|cam tươi|dâu tây|hạt macca|hạt óc chó|hạnh nhân|hạt chia|sữa chua|hạt điều/.test(t)) return ART_ASSETS.fruitYogurtNuts;
      if (/khoai lang|edamame|đậu nành nhật/.test(t)) return ART_ASSETS.sweetPotatoSnack;

      // 3. Primary Protein & Cooking Method (Canonical English ingredient IDs)
      if (/cá hồi|cá thu|cá ngừ|cá trích|cá /.test(t) || ids.some(id => ['salmon','mackerel','scad_fish','sardine','tuna_fresh','canned_tuna_water','snakehead_fish','tilapia','basa_fish','carp_fish','goby_fish','anchovy_fresh','cobia_fish_ca_bop'].includes(id))) return ART_ASSETS.salmonFish;
      if (/tôm|mực|bạch tuộc/.test(t) || ids.some(id => ['shrimp','river_shrimp','squid','octopus','clam_meat','hard_clam','field_crab'].includes(id))) return ART_ASSETS.shrimpSeafood;
      if (/đậu phụ|đậu hũ|đậu ngự/.test(t) || ids.some(id => ['tofu','silken_tofu','tempeh'].includes(id))) return ART_ASSETS.tofuVegan;
      if (ids.some(id => ['chicken_liver','pork_heart'].includes(id))) return ART_ASSETS.liverHeartStirFry;
      if (ids.some(id => ['chicken_breast','chicken_thigh','chicken_ta'].includes(id))) return ART_ASSETS.gaLuocLaChanh;
      if (ids.some(id => ['egg','egg_white','quail_egg'].includes(id))) return ART_ASSETS.eggOmeletteTofu;
      if (/canh |súp /.test(t)) return ART_ASSETS.canhSoup;
      if (/thịt kho|nạc vai|thịt thăn/.test(t) || ids.some(id => ['pork_lean','pork_shoulder','pork_belly','pork_ribs','beef_lean','beef_shank','beef_minced','duck_breast'].includes(id))) return ART_ASSETS.porkBeefBraised;
      if (/rau.*xào|nấm.*xào|cải.*xào|bông cải.*xào/.test(t)) return ART_ASSETS.stirFryVeggies;
      return ART_ASSETS.plateMain;
    }

    function renderHandPortionCards() {
      const cards = [
        { title: '1 Lòng bàn tay', sub: 'Đạm ~100–120g', colorCls: 'bg-emerald-50 text-emerald-700', svg: '<svg viewBox="0 0 40 40" class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 21V11a2 2 0 1 1 4 0v7"/><path d="M18 18V9a2 2 0 1 1 4 0v9"/><path d="M22 18v-7a2 2 0 1 1 4 0v8"/><path d="M26 19v-4a2 2 0 1 1 4 0v9a10 10 0 0 1-10 10h-2a8 8 0 0 1-8-8v-5a2 2 0 1 1 4 0"/></svg>' },
        { title: '1 Nắm tay', sub: 'Cơm/Bún ~130g', colorCls: 'bg-sky-50 text-sky-700', svg: '<svg viewBox="0 0 40 40" class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="13" width="20" height="16" rx="7"/><path d="M15 13v6M20 13v6M25 13v6"/><path d="M10 21h9a3 3 0 0 1 0 6h-5"/></svg>' },
        { title: '2 Vốc tay', sub: 'Rau xanh ~150g', colorCls: 'bg-brand-50 text-brand-700', svg: '<svg viewBox="0 0 40 40" class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 22c0 6 5 10 13 10s13-4 13-10"/><path d="M14 20c0-5 3-9 6-11 3 2 6 6 6 11"/><path d="M20 9v14"/></svg>' },
        { title: '1 Đốt ngón cái', sub: 'Dầu/Hạt ~10–15g', colorCls: 'bg-amber-50 text-amber-700', svg: '<svg viewBox="0 0 40 40" class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 8c-5 7-8 11-8 16a8 8 0 1 0 16 0c0-5-3-9-8-16z"/><path d="M17 25a3 3 0 0 0 3 3"/></svg>' }
      ];
      return `<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">${cards.map(c => `
        <div class="rounded-xl border border-slate-200 bg-white p-2.5 flex items-center gap-2">
          <span class="w-9 h-9 rounded-lg ${c.colorCls} flex items-center justify-center shrink-0">${c.svg}</span>
          <div class="min-w-0"><p class="text-[11px] font-bold text-slate-900 leading-tight">${c.title}</p><p class="text-[10px] text-slate-500 truncate">${c.sub}</p></div>
        </div>
      `).join('')}</div>`;
    }

    function renderPlateDiagramSvg(d) {
      const vegPct = d.id === 'keto' ? 45 : d.id === 'high-protein' ? 40 : 50;
      const rem = 100 - vegPct;
      const totM = Math.max(1, d.macroRatio.carb + d.macroRatio.protein + d.macroRatio.fat);
      const protPct = Math.max(15, Math.round(rem * (d.macroRatio.protein / totM) + 8));
      const carbPct = d.id === 'keto' ? 5 : Math.max(8, Math.round(rem * (d.macroRatio.carb / totM)));
      const fatPct = Math.max(5, 100 - vegPct - protPct - carbPct);
      const segs = [
        { label: 'Rau củ & Xơ', pct: vegPct, color: '#166534' },
        { label: 'Chất đạm', pct: protPct, color: '#10B981' },
        { label: 'Tinh bột tốt', pct: carbPct, color: '#0EA5E9' },
        { label: 'Chất béo tốt', pct: fatPct, color: '#D97706' }
      ];
      let acc = 0;
      const R = 42, C = 2 * Math.PI * R;
      const circles = segs.map(s => {
        const len = (s.pct / 100) * C;
        const off = -(acc / 100) * C;
        acc += s.pct;
        return `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${s.color}" stroke-width="22" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 60 60)" />`;
      }).join('');
      return `
        <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col sm:flex-row items-center gap-4">
          <div class="relative shrink-0">
            <svg viewBox="0 0 120 120" class="w-28 h-28 drop-shadow-sm">
              <circle cx="60" cy="60" r="56" fill="#FFFDFB" stroke="#E5DDD0" stroke-width="2" />
              ${circles}
              <circle cx="60" cy="60" r="26" fill="#FFFDFB" />
              <text x="60" y="57" text-anchor="middle" font-size="9" font-weight="700" fill="#2B2723">Đĩa ăn</text>
              <text x="60" y="69" text-anchor="middle" font-size="8" font-weight="600" fill="#166534">${d.shortName.slice(0, 10)}</text>
            </svg>
          </div>
          <div class="flex-1 space-y-2 w-full">
            <p class="text-xs font-bold text-slate-900">🍽️ Minh họa tỷ lệ Đĩa ăn chuẩn cho ${d.shortName}</p>
            <div class="grid grid-cols-2 gap-1.5 text-xs">
              ${segs.map(s => `<div class="flex items-center justify-between gap-2 bg-white rounded-lg border border-slate-200 px-2.5 py-1.5"><span class="flex items-center gap-1.5 text-slate-700 font-medium"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${s.color}"></span>${s.label}</span><strong class="text-slate-900 tabular-nums">${s.pct}%</strong></div>`).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function formatSpoonQty(base, mult, unit) {
      const val = +(base * mult).toFixed(2);
      const mapFrac = { 0.25: '1/4', 0.33: '1/3', 0.5: '1/2', 0.75: '3/4', 1.5: '1,5', 2.5: '2,5' };
      const str = mapFrac[val] || (Number.isInteger(val) ? String(val) : String(+val.toFixed(1)).replace('.', ','));
      return `${str} ${unit}`;
    }

    function getDetailedCulinaryGuide(r, mult = 1) {
      const titleL = (r.title || '').toLowerCase();
      const ingIds = (r.items || []).map(x => x.ingId);
      const ingNames = ingIds.map(id => (INGREDIENTS[id] ? INGREDIENTS[id].name.toLowerCase() : '')).join(' ');
      const hasFishSeafood = ingIds.some(id => ['salmon','mackerel','scad_fish','sardine','tuna_fresh','canned_tuna_water','snakehead_fish','tilapia','basa_fish','carp_fish','goby_fish','anchovy_fresh','cobia_fish_ca_bop','shrimp','river_shrimp','squid','octopus','clam_meat','hard_clam','field_crab'].includes(id));
      const hasMeatPoultry = ingIds.some(id => ['chicken_breast','chicken_thigh','chicken_ta','chicken_liver','duck_breast','pork_lean','pork_shoulder','pork_belly','pork_ribs','pork_heart','beef_lean','beef_shank','beef_minced'].includes(id));
      const isVegan = r.diets && (r.diets.includes('vegan') || r.diets.includes('lacto-ovo')) && !hasMeatPoultry && !hasFishSeafood;
      const isLowFodmap = typeof state !== 'undefined' && state.selectedDietId === 'low-fodmap';
      const hasLeafyVeg = ingIds.some(id => ['broccoli','spinach','water_spinach','choy_sum','bok_choy','napa_cabbage','mustard_green','cabbage','rau_ngot','malabar_spinach','amaranth','jute_leaf','water_celery','asparagus','green_bean'].includes(id));

      const hasEgg = ingIds.some(id => ['egg', 'egg_white', 'quail_egg'].includes(id));
      const isDrinkOrRawSnack = !hasMeatPoultry && !hasFishSeafood && (
        /cà phê|trà xanh|whey|nước dừa|sữa hạnh nhân|hạt macca|hạt hướng dương|hạt chia pha nước|bưởi da xanh|phô mai cheddar/.test(titleL)
      );
      const isSweetBowl = !hasMeatPoultry && !hasFishSeafood && !/tiêu chanh/.test(titleL) && (
        /yến mạch|sữa chua|sinh tố|granola|chuối|táo|ổi|dâu|đu đủ|bơ sáp dầm|chè |pancake|xôi đậu xanh|bánh mì.*bơ đậu phộng|tàu hũ|tàu phớ|tào phớ/.test(titleL)
      );
      const isSimpleBoiled = !hasFishSeafood && !/xào|chiên|áp chảo|nướng|cuốn|kho |rim |sốt |canh |cháo |súp /.test(titleL) && (
        (/luộc|hấp/.test(titleL) && /khoai lang|ngô nếp|trứng|edamame|đậu nành nhật|ức gà luộc/.test(titleL)) ||
        /đậu phụ non dầm/.test(titleL)
      );
      const isWesternSavory = !isDrinkOrRawSnack && !isSweetBowl && !isSimpleBoiled && (
        /mì ống|pasta|spaghetti/.test(titleL) ||
        (!/cơm |bún |phở |miến |cháo |canh |súp |kho |rim |xào nấm|xào giá/.test(titleL) && (
          /bánh mì|trứng ốp|trứng bác|trứng cuộn|trứng hấp|trứng cút|toast|ba chỉ áp chảo/.test(titleL) ||
          (hasEgg && !hasMeatPoultry && !hasFishSeafood)
        ))
      );
      const isSalad = !isWesternSavory && /salad|gỏi|cuốn|trộn|nộm|bơ dầm tiêu chanh|bơ sáp.*dầm/.test(titleL);
      const isSoup = !isWesternSavory && /(?:^|[\s,(/+])(canh|cháo|súp|bún|phở|miến|hủ tiếu|mì quảng|cao lầu)(?:$|[\s,)/+])/.test(titleL) && !/xào|cuốn|trộn/.test(titleL);
      const isBraised = !isWesternSavory && /(?:^|[\s,(/+])(kho|rim|sốt|xíu mại|thịt bằm|cà ri|cary|om)(?:$|[\s,)/+])/.test(titleL);

      const fishSauceLabel = isVegan ? 'Nước tương lên men tự nhiên (Tamari/Shoyu)' : 'Nước mắm nhĩ ngon (ít muối)';
      const oysterLabel = isVegan ? 'Dầu hào nấm hương chay' : 'Dầu hào ít muối';

      let marinade = [];
      let finishing = [];
      let prepStep = '';
      let marinateStep = '';
      let finishStep = '';
      let heatNote = 'Lửa vừa';

      if (isDrinkOrRawSnack) {
        marinade = [
          { name: 'Nước lọc mát / Đá viên sạch (tùy chọn)', qty: 'Vừa đủ' },
          ...(ingIds.includes('egg') ? [{ name: 'Muối tiêu đen rắc nhẹ (ăn kèm trứng luộc)', qty: '1 nhúm nhỏ' }] : [{ name: 'Vài lát chanh tươi hoặc lá bạc hà (tăng hương vị tự nhiên)', qty: '2–3 lát' }])
        ];
        finishing = [
          { name: 'Không thêm đường tinh luyện / siro / sữa đặc', qty: '0g đường' },
          { name: 'Thưởng thức ngay sau khi pha hoặc sơ chế để giữ trọn vitamin', qty: 'Dùng tươi' }
        ];
        prepStep = 'Sơ chế & Đong định lượng: Rửa sạch trái cây (nếu có), đong đúng lượng hạt/bột/đồ uống theo khẩu phần để kiểm soát calo chính xác.';
        marinateStep = 'Pha chế nhanh: Pha đồ uống hoặc khuấy/lắc đều nguyên liệu trong bình kín; không thêm đường tinh luyện hay kem béo.';
        finishStep = 'Thưởng thức: Dùng ngay khi còn mát/tươi; nếu mang đi làm, bảo quản hạt trong hũ kín để giữ độ giòn.';
        heatNote = ingIds.includes('egg') ? 'Luộc trứng 7–8 phút / Pha nhanh' : 'Không cần lửa • Pha chế 2–3 phút';
      } else if (isSweetBowl) {
        marinade = [
          { name: 'Bột quế Ceylon (tạo thơm, hỗ trợ ổn định đường huyết)', qty: formatSpoonQty(0.25, mult, 'thìa cà phê') },
          { name: 'Nhúm muối biển tinh (kích vị ngọt tự nhiên của trái cây)', qty: '1 nhúm nhỏ' }
        ];
        finishing = [
          { name: 'Tinh chất vani tự nhiên hoặc vỏ chanh vàng bào mỏng', qty: formatSpoonQty(0.25, mult, 'thìa cà phê') },
          { name: 'Lá bạc hà tươi / hạt chia rắc mặt (tùy chọn)', qty: formatSpoonQty(1, mult, 'nhánh nhỏ') }
        ];
        prepStep = 'Sơ chế nguyên liệu: Rửa sạch trái cây với nước muối loãng, thấm khô, cắt lát vừa ăn; đong sẵn ngũ cốc/hạt theo đúng định lượng.';
        marinateStep = 'Phối vị tự nhiên: Trộn đều bột quế và nhúm muối nhỏ vào phần yến mạch/sữa chua/bột bánh trước khi xếp trái cây để mùi thơm thấm đều mà không cần thêm đường tinh luyện.';
        finishStep = 'Hoàn thiện & Thưởng thức: Xếp trái cây và hạt lên mặt ngay trước khi ăn để giữ độ giòn. Nếu chuẩn bị qua đêm (overnight oats), đậy kín hộp thủy tinh trong ngăn mát 6–8 tiếng.';
        heatNote = /pancake|chè |xôi /.test(titleL) ? 'Lửa nhỏ vừa 5–10 phút' : 'Không cần lửa / Lửa nhỏ 3–4 phút';
      } else if (isSimpleBoiled) {
        marinade = [
          { name: 'Nhúm muối biển i-ốt (cho vào nước luộc giúp đậm vị nhẹ)', qty: formatSpoonQty(0.25, mult, 'thìa cà phê') },
          { name: 'Tiêu đen xay thô (rắc mặt khi ăn)', qty: formatSpoonQty(0.25, mult, 'thìa cà phê') }
        ];
        finishing = [
          { name: isVegan ? 'Muối mè rang hoặc nước tương nhạt chấm nhẹ' : 'Muối tiêu chanh pha loãng (chấm nhẹ)', qty: formatSpoonQty(0.5, mult, 'thìa cà phê') },
          { name: 'Chanh tươi vắt nhẹ giúp tăng hấp thu sắt & tạo vị thanh', qty: '1/4 quả chanh' }
        ];
        prepStep = 'Sơ chế nhanh: Rửa sạch củ quả/rau và để ráo nước; rửa sạch vỏ trứng trước khi luộc.';
        marinateStep = 'Nêm nhẹ tối giản: Món luộc/hấp không cần ướp gia vị cầu kỳ — chỉ thêm 1 nhúm nhỏ muối vào nồi nước luộc để giữ vị ngọt tự nhiên.';
        finishStep = 'Hoàn thiện: Vớt ra để ráo, bày đĩa gọn gàng và chấm nhẹ với muối tiêu chanh/muối mè thay vì chấm đẫm sốt béo.';
        heatNote = /dầm/.test(titleL) ? 'Không cần lửa • Trộn nguội 3 phút' : 'Luộc / Hấp chín tới 5–12 phút';
      } else if (isWesternSavory) {
        const isPasta = /mì ống|pasta|spaghetti/.test(titleL);
        marinade = isPasta
          ? [
              { name: 'Lá thơm Ý khô (Oregano hoặc Húng quế)', qty: formatSpoonQty(0.5, mult, 'thìa cà phê') },
              { name: 'Tiêu đen xay thơm', qty: formatSpoonQty(0.5, mult, 'thìa cà phê') },
              { name: isLowFodmap ? 'Nhúm muối biển tinh (Low-FODMAP: bỏ tỏi tươi)' : 'Tỏi băm phi nhẹ với cà chua tươi', qty: isLowFodmap ? '1 nhúm nhỏ' : `${Math.max(1, Math.round(mult))} tép` }
            ]
          : [
              { name: 'Tiêu đen xay thơm rắc mặt trứng/thịt', qty: formatSpoonQty(0.25, mult, 'thìa cà phê') },
              { name: 'Nhúm muối biển tinh (hoặc bỏ qua nếu có phô mai/mẹ giảm muối)', qty: '1 nhúm nhỏ' },
              { name: 'Rau mùi tây / hành lá cắt nhỏ tạo thơm', qty: formatSpoonQty(1, mult, 'nhánh nhỏ') }
            ];
        finishing = isPasta
          ? [
              { name: 'Vỏ chanh bào hoặc ớt bột khô nhẹ (tùy thích)', qty: '1 nhúm nhỏ' },
              { name: 'Không rưới thêm phô mai bột mặn nếu đang kiểm soát Natri', qty: 'Ăn nóng' }
            ]
          : [
              { name: 'Chanh tươi / cà chua bi ăn kèm tăng hấp thu Vitamin C & Sắt', qty: 'Ăn kèm tươi' },
              { name: 'Không thêm mayonnaise hoặc nước tương mặn lên trứng', qty: '0g sốt béo' }
            ];
        prepStep = isPasta
          ? 'Sơ chế & Nấu sốt tươi: Cắt hạt lựu cà chua tươi nấu sốt thay cho sốt đóng lọ; đun nước sôi trước khi luộc mì.'
          : 'Sơ chế nhanh: Làm nóng chảo chống dính với lượng dầu ô liu/bơ vừa đủ; thấm khô nguyên liệu trước khi áp chảo.';
        marinateStep = isPasta
          ? 'Nêm thảo mộc tự nhiên: Xào nhanh thịt cùng cà chua tươi, tiêu đen và lá oregano 4 phút; giữ vị thanh nhẹ ít muối.'
          : 'Nêm tối giản kiểu Âu: Chỉ rắc chút tiêu đen và muối biển nhẹ trực tiếp khi áp chảo.';
        finishStep = isPasta
          ? 'Trộn nóng & Dùng ngay: Trộn mì vừa chín (al dente) với sốt 1 phút cho quyện đều.'
          : 'Dùng nóng giòn: Dùng ngay khi bánh giòn, trứng chín lòng đào/tới độ để giữ trọn hương vị và chất dinh dưỡng.';
        heatNote = isPasta ? 'Luộc mì 9p • Đun sốt lửa vừa' : 'Chảo chống dính lửa vừa 3–6 phút';
      } else if (isSalad) {
        marinade = /bơ dầm tiêu chanh|bơ sáp.*dầm/.test(titleL)
          ? [
              { name: 'Nước cốt chanh tươi (chống thâm bơ & dậy vị)', qty: formatSpoonQty(0.5, mult, 'thìa canh') },
              { name: 'Tiêu đen xay thô', qty: formatSpoonQty(0.25, mult, 'thìa cà phê') },
              { name: 'Nhúm muối biển tinh', qty: '1 nhúm nhỏ' }
            ]
          : [
              { name: 'Nước cốt chanh tươi hoặc giấm táo hữu cơ', qty: formatSpoonQty(1, mult, 'thìa canh') },
              { name: fishSauceLabel, qty: formatSpoonQty(1, mult, 'thìa cà phê') },
              { name: 'Dầu ô liu Extra Virgin hoặc dầu mè thơm', qty: formatSpoonQty(1, mult, 'thìa cà phê') },
              { name: isLowFodmap ? 'Gừng băm nhuyễn + ớt sừng bỏ hạt (Low-FODMAP: không dùng tỏi tươi)' : 'Tỏi băm nhuyễn + ớt sừng bỏ hạt thái nhỏ', qty: isLowFodmap ? `${formatSpoonQty(0.5, mult, 'thìa cà phê')} gừng + 1/2 quả ớt` : `${Math.max(1, Math.round(mult))} tép tỏi + 1/2 quả ớt` }
            ];
        finishing = /bơ dầm tiêu chanh|bơ sáp.*dầm/.test(titleL)
          ? [
              { name: 'Hạt chia hoặc mè rang rắc mặt (tùy chọn)', qty: formatSpoonQty(0.5, mult, 'thìa cà phê') }
            ]
          : [
              { name: 'Tiêu đen xay thô', qty: formatSpoonQty(0.25, mult, 'thìa cà phê') },
              { name: 'Rau thơm (ngò rí, húng lủi, rau răm) thái rối', qty: formatSpoonQty(1, mult, 'nhúm vừa') },
              { name: 'Mè trắng rang hoặc đậu phộng giã dập (nếu không dị ứng)', qty: formatSpoonQty(1, mult, 'thìa cà phê') }
            ];
        prepStep = 'Sơ chế giữ giòn: Rửa rau sống qua nước lọc, ngâm nước đá lạnh 5 phút rồi vẩy thật ráo nước để nước sốt bám đều mà rau không bị chảy nước.';
        marinateStep = 'Pha sốt trộn chuẩn vị: Khuấy tan nước cốt chanh, gia vị và dầu ô liu trong chén riêng cho hòa quyện (nếm vị chua dịu – mặn nhẹ).';
        finishStep = 'Trộn & Thưởng thức: Chỉ rưới sốt trộn nhẹ tay ngay trước khi ăn 2 phút. Nếu mang đi làm, để sốt riêng trong hũ nhỏ.';
        heatNote = 'Trộn nguội / Chần chín đạm lửa vừa';
      } else if (isSoup) {
        marinade = [
          { name: isLowFodmap ? 'Gừng lát đập dập + phần lá xanh hành lá (Low-FODMAP: bỏ củ hành tím)' : 'Hành tím đập dập (hoặc nướng sơ cho thơm nước dùng)', qty: isLowFodmap ? `${Math.max(3, Math.round(3 * mult))} lát gừng` : `${Math.max(1, Math.round(mult))} củ` },
          ...(hasFishSeafood ? [{ name: 'Gừng tươi thái lát mỏng (khử tanh hiệu quả)', qty: `${Math.max(3, Math.round(3 * mult))} lát` }] : []),
          { name: fishSauceLabel, qty: formatSpoonQty(1, mult, 'thìa cà phê') },
          { name: 'Hạt nêm nấm / muối biển i-ốt (nêm rất nhẹ)', qty: formatSpoonQty(0.33, mult, 'thìa cà phê') }
        ];
        finishing = [
          { name: 'Hành lá, ngò rí (hoặc thì là nếu nấu cá) cắt nhỏ', qty: formatSpoonQty(1, mult, 'nhánh') },
          { name: 'Tiêu đen xay thơm', qty: formatSpoonQty(0.25, mult, 'thìa cà phê') },
          { name: 'Chanh tươi + ớt lát ăn kèm khi dọn bát', qty: '1/2 quả chanh' }
        ];
        prepStep = `Sơ chế sạch mùi: ${hasFishSeafood ? 'Rửa cá/hải sản với nước muối pha vài lát gừng rồi thấm khô; ' : hasMeatPoultry ? 'Chần sơ thịt qua nước sôi 1 phút rồi rửa sạch bọt để nước dùng trong; ' : ''}rửa sạch rau củ và cắt khúc vừa ăn.`;
        marinateStep = isLowFodmap ? `Ướp đạm trước khi nấu (10 phút): Ướp phần đạm với gừng băm, 1/2 thìa cà phê ${isVegan ? 'nước tương' : 'nước mắm/nước tương'} và chút tiêu (không dùng hành tím/tỏi theo chuẩn Low-FODMAP).` : `Ướp đạm trước khi nấu (10 phút): Ướp phần đạm với 1/2 lượng hành tím băm, 1/2 thìa cà phê ${isVegan ? 'nước tương' : 'nước mắm/nước tương'} và chút tiêu để nguyên liệu đậm đà từ bên trong.`;
        finishStep = `Nêm cuối & Giữ vitamin: Cho rau lá xanh vào sau cùng, sôi lại 1–2 phút thì tắt bếp ngay, lúc này mới nêm phần ${isVegan ? 'nước tương' : 'nước mắm'} còn lại, rắc hành ngò và tiêu để dậy mùi thơm và giữ trọn Vitamin C.`;
        heatNote = 'Đun sôi lửa lớn → Hạ lửa nhỏ liu riu';
      } else if (isBraised) {
        marinade = [
          { name: fishSauceLabel, qty: formatSpoonQty(1.5, mult, 'thìa cà phê') },
          { name: isLowFodmap ? 'Gừng băm + dầu ô liu ướp tỏi lọc sạch bã (chuẩn Low-FODMAP)' : 'Hành tím băm + tỏi băm nhuyễn', qty: isLowFodmap ? formatSpoonQty(0.5, mult, 'thìa cà phê') : `${Math.max(1, Math.round(mult))} củ hành + ${Math.max(2, Math.round(2 * mult))} tép tỏi` },
          { name: 'Tiêu đen xay + ớt bột nhẹ (tùy khẩu vị)', qty: formatSpoonQty(0.5, mult, 'thìa cà phê') },
          ...(hasFishSeafood ? [{ name: 'Gừng thái sợi hoặc nghệ tươi đập dập', qty: `${Math.max(3, Math.round(3 * mult))} lát` }] : [{ name: oysterLabel, qty: formatSpoonQty(0.5, mult, 'thìa cà phê') }])
        ];
        finishing = [
          { name: isLowFodmap ? 'Phần lá xanh hành lá cắt khúc (bỏ gốc trắng theo Low-FODMAP)' : 'Hành lá cắt khúc + đầu hành trắng', qty: formatSpoonQty(1, mult, 'nhánh') },
          { name: 'Ớt tươi nguyên quả hoặc thái lát', qty: '1/2 quả' },
          { name: 'Tiêu sọ / tiêu đen rắc mặt sau khi tắt bếp', qty: formatSpoonQty(0.25, mult, 'thìa cà phê') }
        ];
        prepStep = `Sơ chế: ${hasFishSeafood ? 'Rửa cá với muối & chanh, khứa nhẹ thân cá để thấm gia vị; ' : 'Rửa sạch thịt/đậu, thấm khô bằng khăn giấy, thái miếng vuông vừa ăn (~2–3cm) để chín đều.'}`;
        marinateStep = isLowFodmap ? `Ướp thấm vị (15 phút): Trộn đều nguyên liệu chính với gừng băm, ${isVegan ? 'nước tương' : 'nước mắm/nước tương'} và tiêu đen (tránh hành tím & tỏi tươi theo Low-FODMAP), để nghỉ 15 phút trước khi nấu.` : `Ướp thấm vị (15 phút): Trộn đều nguyên liệu chính với toàn bộ gia vị ướp (hành tỏi băm, ${isVegan ? 'nước tương' : 'nước mắm/nước tương'}, tiêu) và để nghỉ 15 phút trước khi bắc bếp.`;
        finishStep = 'Sốt sánh & Trình bày: Khi nước kho/rim sánh nhẹ bám quanh miếng thịt/cá, tắt bếp, rắc hành lá và tiêu đen. Nếu Meal Prep 2–3 ngày, để nguội hẳn rồi chia hộp thủy tinh.';
        heatNote = 'Áp mặt lửa vừa → Rim lửa nhỏ 10–15 phút';
      } else {
        // Xào, áp chảo, nướng, hấp, trứng
        marinade = [
          { name: isLowFodmap ? 'Gừng băm + phần lá xanh hành lá (Low-FODMAP: thay tỏi tươi)' : 'Tỏi băm hoặc đập dập (phi thơm nhanh)', qty: isLowFodmap ? formatSpoonQty(0.5, mult, 'thìa cà phê') : `${Math.max(2, Math.round(2 * mult))} tép` },
          { name: fishSauceLabel, qty: formatSpoonQty(1, mult, 'thìa cà phê') },
          { name: oysterLabel, qty: formatSpoonQty(0.5, mult, 'thìa cà phê') },
          { name: 'Tiêu đen xay thơm', qty: formatSpoonQty(0.5, mult, 'thìa cà phê') },
          ...(hasFishSeafood || hasMeatPoultry ? [{ name: 'Gừng băm hoặc sả đập dập (tăng hương tự nhiên)', qty: formatSpoonQty(0.5, mult, 'thìa cà phê') }] : [])
        ];
        finishing = [
          { name: 'Hành lá / ngò rí cắt nhỏ', qty: formatSpoonQty(1, mult, 'nhánh') },
          { name: isVegan ? (isLowFodmap ? 'Nước chấm ăn kèm (xì dầu gừng chanh ớt loãng, không tỏi)' : 'Nước chấm ăn kèm (xì dầu tỏi ớt chanh pha loãng)') : (isLowFodmap ? 'Nước chấm ăn kèm (nước mắm gừng chanh ớt pha loãng 1:2, không tỏi)' : 'Nước chấm ăn kèm (nước mắm chanh tỏi ớt pha loãng 1:2 hoặc xì dầu tỏi ớt)'), qty: formatSpoonQty(1, mult, 'thìa canh') },
          ...(hasLeafyVeg ? [{ name: 'Chút dầu mè rưới sau khi tắt bếp (giúp tăng hấp thu Vitamin A, K)', qty: formatSpoonQty(0.5, mult, 'thìa cà phê') }] : [])
        ];
        prepStep = `Sơ chế chuẩn bếp: ${hasMeatPoultry ? 'Thái thịt mỏng ngang thớ để không bị dai; ' : hasFishSeafood ? 'Thấm thật khô bề mặt cá/tôm trước khi áp chảo để vàng giòn không bắn dầu; ' : ''}rửa rau củ và để ráo nước hoàn toàn.`;
        marinateStep = 'Ướp nhanh (10 phút): Ướp phần đạm với 1/2 lượng gia vị ướp và tiêu đen trong 10 phút; phần gia vị còn lại giữ để nêm nhẹ lúc gần tắt bếp.';
        finishStep = 'Hoàn thiện & Giữ dưỡng chất: Tắt bếp ngay khi rau vừa chín tới (xanh giòn), rắc hành ngò và tiêu. Ưu tiên chấm nhẹ thay vì chan đẫm nước sốt để kiểm soát Natri.';
        heatNote = hasLeafyVeg ? 'Xào nhanh lửa lớn 2–3 phút' : 'Áp chảo/nướng lửa vừa 5–8 phút';
      }

      // Build rich 4-5 step playbook combining structured kitchen stages + recipe's authentic core steps
      const coreSteps = (r.steps || []).map(st => ({ stage: 'Chế biến', text: st }));
      const fullSteps = [
        { stage: '1. Sơ chế', text: prepStep },
        { stage: '2. Ướp / Pha vị', text: marinateStep },
        ...coreSteps.map((s, idx) => ({ stage: `${3 + idx}. Chế biến`, text: s.text })),
        { stage: `${3 + coreSteps.length}. Hoàn thiện`, text: finishStep }
      ];

      const dietSwaps = (isDrinkOrRawSnack || isSweetBowl)
        ? [
            { diet: 'DASH / Ít muối', tip: 'Không rắc muối lên trái cây hay đồ ngọt thanh; giữ vị tự nhiên của nguyên liệu tươi.' },
            { diet: 'Keto / Low-GI', tip: 'Không thêm đường cát, siro hoặc sữa đặc; ưu tiên hạt rang mộc và trái cây ít ngọt.' },
            { diet: 'Low-FODMAP (Dạ dày nhạy cảm)', tip: 'Ưu tiên cam, ổi, dâu tây, yến mạch, hạt bí; giảm khẩu phần sữa đậu nành hoặc xoài chín nếu dễ đầy hơi.' }
          ]
        : (isWesternSavory
          ? [
              { diet: 'DASH / Ít muối', tip: 'Bỏ hẳn nhúm muối biển và hạn chế phô mai mặn; dùng tiêu đen xay, oregano hoặc vắt chanh tươi tạo vị.' },
              { diet: 'Keto / Low-GI', tip: 'Giữ trứng và dầu ô liu/bơ làm trọng tâm; có thể thay bánh mì bằng 1/2 quả bơ chín để giữ Net Carb thấp.' },
              { diet: 'Low-FODMAP (Dạ dày nhạy cảm)', tip: 'Không dùng hành tây/tỏi tươi khi áp chảo trứng; nếu nhạy cảm gluten hãy đổi bánh mì sang khoai tây luộc.' }
            ]
          : [
              { diet: 'DASH / Ít muối', tip: 'Cắt 1/2 lượng nước mắm/dầu hào, tăng gấp đôi gừng, tiêu đen và vắt thêm 1/2 quả chanh khi tắt bếp để vẫn đậm vị.' },
              { diet: 'Keto / Low-GI', tip: 'Bỏ hoàn toàn đường/mật ong/dầu hào ngọt; chỉ dùng nước mắm nguyên chất (0g carb) hoặc nước tương Tamari không đường.' },
              { diet: 'Low-FODMAP (Dạ dày nhạy cảm)', tip: 'Thay củ hành tím/tỏi băm bằng phần lá xanh của hành lá và dầu phi tỏi lọc bỏ xác để tránh đầy hơi.' }
            ]);

      return { marinade, finishing, fullSteps, heatNote, dietSwaps };
    }

    let _recipeModalSession = {
      recipeId: null,
      activeTab: 'cook',
      cookingMode: false,
      checkedIngs: {},
      checkedSteps: {},
      timerRemSec: 0
    };

    function formatKitchenTimer(sec) {
      return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }

    function openRecipeModal(recipeId, scaleFactor = 1.0, servingsMult = 1, ingOverrides = null) {
      const origR = ENRICHED_RECIPES.find(x => x.id === recipeId);
      if (!origR) return;
      const isSameRecipe = _recipeModalSession.recipeId === recipeId;
      if (!isSameRecipe) {
        if (window._kitchenTimerId) { clearInterval(window._kitchenTimerId); window._kitchenTimerId = null; }
        _recipeModalSession = {
          recipeId,
          activeTab: 'cook',
          cookingMode: false,
          checkedIngs: {},
          checkedSteps: {},
          timerRemSec: 0
        };
      }
      const overrides = ingOverrides ? { ...ingOverrides } : {};
      const swappedBase = Object.keys(overrides).length
        ? computeRecipeStats({
            ...origR,
            items: origR.items.map(it => overrides[it.ingId] && INGREDIENTS[overrides[it.ingId]] ? { ...it, ingId: overrides[it.ingId] } : it)
          })
        : origR;
      const baseR = swappedBase;
      const tdeeScale = scaleFactor || 1.0;
      const mult = servingsMult || 1;
      const scaledSingle = Math.abs(tdeeScale - 1) >= 0.02 ? scaleRecipe(baseR, tdeeScale) : baseR;
      const r = mult > 1 ? multiplyServings(scaledSingle, mult) : scaledSingle;
      const cul = !baseR || baseR.sourceType === 'dining_out' ? null : getDetailedCulinaryGuide(r, tdeeScale * mult);

      const isOut = r.sourceType === 'dining_out';
      document.getElementById('modalBadges').innerHTML = `
        <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${isOut ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'}">${isOut ? '🍜 Hàng quán' : `🏠 ${r.prepMins}p`} • ${r.region}</span>
        <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">${r.kcal} kcal • ${formatVnd(r.costVnd)}</span>
        ${r.giEstimate > 0 ? `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${r.giEstimate <= 55 ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'}">GI ${r.giEstimate}</span>` : ''}
        <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${r.fodmapLevel === 'low' ? 'bg-teal-50 text-teal-700' : r.fodmapLevel === 'moderate' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}">FODMAP ${r.fodmapLevel === 'low' ? 'Thấp' : r.fodmapLevel === 'moderate' ? 'Vừa' : 'Cao'}</span>
      `;
      document.getElementById('modalTitle').textContent = r.title;

      const bodyEl = document.getElementById('modalBody');
      const prevScroll = isSameRecipe ? bodyEl.scrollTop : 0;
      const dishEval = analyzeDishProsCons(r, getDiet(state.selectedDietId));
      const tips = getDishPrepAndVitaminTips(r);
      const activeTab = _recipeModalSession.activeTab || 'cook';
      const activeDietId = state.selectedDietId;
      const userAlg = (state.profile && state.profile.allergens) || [];
      const isSwapSafe = (altId) => {
        const o = INGREDIENTS[altId];
        if (!o) return false;
        if (userAlg.length && o.allergens.some(a => userAlg.includes(a))) return false;
        const isMeat = /^(chicken|duck|pork|beef|gio_|cha_lua|bacon|ham|ribs|liver)/.test(altId);
        const isSea = o.allergens.includes('seafood');
        const isEggDairy = o.allergens.includes('egg') || o.allergens.includes('dairy');
        if (activeDietId === 'vegan' && (isMeat || isSea || isEggDairy)) return false;
        if (activeDietId === 'lacto-ovo' && (isMeat || isSea)) return false;
        if (activeDietId === 'pescatarian' && isMeat) return false;
        if (activeDietId === 'keto' && (o.per100g.carb - o.per100g.fiber) > 10) return false;
        return true;
      };
      const visibleItems = r.items.filter(({ ingId }) => ingId !== 'seasoning_std');
      const origVisibleItems = origR.items.filter(x => x.ingId !== 'seasoning_std');
      let hasAnySwapBtn = false;
      const ingRowsHtml = visibleItems.map(({ ingId, grams }, idx) => {
        const ingObj = INGREDIENTS[ingId];
        const origItem = origVisibleItems[idx];
        const origId = origItem ? origItem.ingId : ingId;
        const altList = (SMART_SWAP_OPTIONS[origId] || []).filter(isSwapSafe);
        const nextAlt = altList.length ? (ingId === origId ? altList[0] : (altList[(altList.indexOf(ingId) + 1) % (altList.length + 1)] || origId)) : null;
        if (nextAlt && INGREDIENTS[nextAlt]) hasAnySwapBtn = true;
        const swapBtn = nextAlt && INGREDIENTS[nextAlt]
          ? `<button type="button" data-live-swap-from="${origId}" data-live-swap-to="${nextAlt}" class="ml-1 min-h-[28px] text-[11px] font-semibold px-2 py-0.5 rounded-md bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-800 transition" title="Đổi nhanh sang nguyên liệu tương đương &amp; tính lại calo/giá">🔄 ${nextAlt === origId ? 'Hoàn tác' : INGREDIENTS[nextAlt].name.split(' (')[0]}</button>`
          : '';
        const chkKey = `main_${idx}`;
        const chkOn = !!_recipeModalSession.checkedIngs[chkKey];
        return `<li class="flex items-center justify-between gap-2 text-xs sm:text-sm py-2 border-b border-slate-100"><div class="flex flex-wrap items-center gap-1 min-w-0"><label class="flex items-center gap-2 cursor-pointer select-none"><input type="checkbox" data-cook-ing-key="${chkKey}" ${chkOn ? 'checked' : ''} class="cook-check w-4 h-4 rounded border-slate-300 text-brand-600" /><span class="${chkOn ? 'line-through text-slate-400' : 'text-slate-800'} font-medium">${ingObj.name}</span></label>${swapBtn}</div><span class="text-slate-600 tabular-nums shrink-0">${formatGramsAndVn(ingObj, grams)}</span></li>`;
      }).join('');

      bodyEl.innerHTML = `
        <!-- TAB 1: PREPARE & COOK (Default Landing View — Steps Right After Main Ingredients) -->
        <div data-rec-panel="cook" class="${activeTab === 'cook' ? '' : 'hidden'} space-y-4">
          <div class="sticky top-[-20px] z-10 -mx-5 -mt-5 px-5 py-2.5 bg-white/95 dark:bg-[#151C18]/95 backdrop-blur-md border-b border-slate-200/80 space-y-2">
            ${!isOut ? `
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span class="font-bold text-brand-800">👥 Khẩu phần:</span>
                <div class="flex items-center gap-1.5">
                  ${[1, 2, 4].map(sv => `<button type="button" data-modal-servings="${sv}" class="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition ${servingsMult === sv ? 'bg-brand-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-brand-50'}">${sv} người</button>`).join('')}
                </div>
              </div>
            ` : ''}
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label class="hidden sm:flex items-center gap-1.5 font-semibold text-slate-700 cursor-pointer select-none">
                <input id="toggleCookingMode" type="checkbox" ${_recipeModalSession.cookingMode ? 'checked' : ''} class="w-4 h-4 rounded border-slate-300 text-brand-600" />
                <span>👨‍🍳 Chữ to</span>
              </label>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-slate-500 font-semibold">⏱ Hẹn giờ:</span>
                <button type="button" data-timer-min="3" class="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold">3p</button>
                <button type="button" data-timer-min="5" class="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold">5p</button>
                <button type="button" data-timer-min="10" class="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold">10p</button>
                <button type="button" data-timer-min="15" class="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold">15p</button>
                <span id="kitchenTimerDisplay" class="font-mono font-bold text-brand-700 px-2.5 py-1 rounded-lg bg-brand-50 ${_recipeModalSession.timerRemSec > 0 ? '' : 'hidden'}">${_recipeModalSession.timerRemSec > 0 ? formatKitchenTimer(_recipeModalSession.timerRemSec) : '00:00'}</span>
                <button type="button" id="btnStopTimer" class="${_recipeModalSession.timerRemSec > 0 ? '' : 'hidden'} text-rose-600 font-bold px-2 py-1">Dừng</button>
              </div>
            </div>
          </div>

          <div id="recSecIngredients">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">${hasAnySwapBtn ? 'Nguyên liệu chính (chạm 🔄 để đổi nhanh)' : 'Nguyên liệu chính'}</h4>
            <ul class="space-y-0.5">
              ${ingRowsHtml}
            </ul>
          </div>

          <div id="recSecSteps">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">${isOut ? 'Hướng dẫn gọi món &amp; ăn chuẩn tại quán' : 'Quy trình nấu từng bước (chạm bước đã xong)'}</h4>
            <ol class="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
              ${cul ? cul.fullSteps.map((st, sIdx) => {
                const minMatch = st.text.match(/(\d+)\s*(?:–|-)?\s*(?:\d+\s*)?phút/i);
                const timerBtn = minMatch ? `<button type="button" data-timer-min="${minMatch[1]}" class="ml-1.5 inline-flex items-center px-2 py-1 rounded bg-brand-50 border border-brand-200 text-brand-700 text-[11px] font-bold hover:bg-brand-100">⏱ ${minMatch[1]}p</button>` : '';
                const done = !!_recipeModalSession.checkedSteps[`st_${sIdx}`];
                return `<li class="rounded-xl bg-slate-50/70 border border-slate-200/80 px-3 py-2.5 cursor-pointer hover:border-brand-300 transition ${done ? 'line-through text-slate-400' : ''}" data-cook-step="st_${sIdx}"><span class="font-bold text-brand-700 mr-1">${st.stage}:</span><span>${st.text}</span>${timerBtn}</li>`;
              }).join('') : r.steps.map((st, sIdx) => {
                const done = !!_recipeModalSession.checkedSteps[`st_${sIdx}`];
                return `<li class="list-decimal ml-5 cursor-pointer hover:text-brand-700 transition ${done ? 'line-through text-slate-400' : ''}" data-cook-step="st_${sIdx}">${st}</li>`;
              }).join('')}
            </ol>
          </div>

          ${cul ? `
            <div class="rounded-2xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h4 class="text-xs font-bold uppercase tracking-wider text-amber-900">🧂 Gia vị &amp; Rau thơm (theo thìa Việt)</h4>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-amber-200 text-amber-800">🔥 ${cul.heatNote}</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div class="rounded-xl bg-white border border-amber-100 p-2.5 space-y-1.5">
                  <p class="text-[11px] font-bold text-slate-700">Gia vị ướp / Pha vị</p>
                  <ul class="space-y-1">
                    ${cul.marinade.map((sp, i) => {
                      const k = `mar_${i}`;
                      const on = !!_recipeModalSession.checkedIngs[k];
                      return `<li class="flex items-start justify-between gap-2"><label class="flex items-start gap-1.5 cursor-pointer select-none"><input type="checkbox" data-cook-ing-key="${k}" ${on ? 'checked' : ''} class="cook-check mt-0.5 w-3.5 h-3.5 rounded border-slate-300 text-brand-600 shrink-0" /><span class="${on ? 'line-through text-slate-400' : 'text-slate-700'}">${sp.name}</span></label><span class="font-bold text-brand-700 shrink-0 tabular-nums">${sp.qty}</span></li>`;
                    }).join('')}
                  </ul>
                </div>
                <div class="rounded-xl bg-white border border-amber-100 p-2.5 space-y-1.5">
                  <p class="text-[11px] font-bold text-slate-700">Rau thơm, Nêm cuối &amp; Ghi chú</p>
                  <ul class="space-y-1">
                    ${cul.finishing.map((sp, i) => {
                      const k = `fin_${i}`;
                      const on = !!_recipeModalSession.checkedIngs[k];
                      return `<li class="flex items-start justify-between gap-2"><label class="flex items-start gap-1.5 cursor-pointer select-none"><input type="checkbox" data-cook-ing-key="${k}" ${on ? 'checked' : ''} class="cook-check mt-0.5 w-3.5 h-3.5 rounded border-slate-300 text-brand-600 shrink-0" /><span class="${on ? 'line-through text-slate-400' : 'text-slate-700'}">${sp.name}</span></label><span class="font-bold text-amber-800 shrink-0 tabular-nums">${sp.qty}</span></li>`;
                    }).join('')}
                  </ul>
                </div>
              </div>
              <details class="group pt-1 border-t border-amber-200/70">
                <summary class="text-[11px] font-bold text-amber-900 cursor-pointer select-none list-none flex items-center justify-between">
                  <span>🎯 Biến tấu gia vị theo chế độ ăn (DASH / Keto / Low-FODMAP)</span>
                  <span class="text-[10px] text-amber-700 group-open:rotate-180 transition-transform">▾</span>
                </summary>
                <ul class="mt-2 space-y-1 text-[11px] text-slate-700">
                  ${cul.dietSwaps.map(sw => `<li><strong class="text-slate-900">${sw.diet}:</strong> ${sw.tip}</li>`).join('')}
                </ul>
              </details>
            </div>
          ` : ''}
        </div>

        <!-- TAB 2: 26 NUTRIENTS + MACRO + SALT/OIL TIPS + HAND PORTION -->
        <div data-rec-panel="nutrients" class="${activeTab === 'nutrients' ? '' : 'hidden'} space-y-4">
          <div class="grid grid-cols-4 gap-2 text-center">
            <div class="rounded-xl bg-sky-50 p-2.5"><p class="text-[11px] text-sky-700 font-medium">Carb</p><p class="font-bold text-slate-900">${r.carb}g</p></div>
            <div class="rounded-xl bg-emerald-50 p-2.5"><p class="text-[11px] text-emerald-700 font-medium">Protein</p><p class="font-bold text-slate-900">${r.protein}g</p></div>
            <div class="rounded-xl bg-amber-50 p-2.5"><p class="text-[11px] text-amber-700 font-medium">Fat</p><p class="font-bold text-slate-900">${r.fat}g</p></div>
            <div class="rounded-xl bg-slate-100 p-2.5"><p class="text-[11px] text-slate-600 font-medium">Natri / Xơ</p><p class="font-bold text-slate-900 text-xs mt-0.5">${r.micro.sodium}mg • ${r.micro.fiber}g</p></div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5 space-y-1">
              <p class="text-xs font-bold text-emerald-900">Mẹo giảm muối (Natri)</p>
              <p class="text-xs text-emerald-800 leading-relaxed">${r.healthTips.lowSalt}</p>
            </div>
            <div class="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5 space-y-1">
              <p class="text-xs font-bold text-amber-900">Mẹo giảm dầu mỡ</p>
              <p class="text-xs text-amber-800 leading-relaxed">${r.healthTips.lowOil}</p>
            </div>
          </div>

          <details class="group rounded-xl bg-slate-50 border border-slate-200 px-3 py-2.5">
            <summary class="text-xs font-bold text-slate-700 cursor-pointer select-none list-none flex items-center justify-between gap-2">
              <span>✋ Ước lượng khẩu phần bằng bàn tay (không cần cân)</span>
              <span class="text-[11px] text-brand-700 font-semibold shrink-0 group-open:rotate-180 transition-transform">▾</span>
            </summary>
            <div class="pt-2.5">${renderHandPortionCards()}</div>
          </details>

          <div id="recSecNutrients" class="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2.5">
            <div class="flex items-center justify-between">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-700">Trọn bộ 26 dưỡng chất &amp; % RDA cá nhân</h4>
              <span class="text-[11px] text-slate-500">Đường thêm: <strong>${r.addedSugar}g</strong></span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 tabular-nums">
              ${NUTRIENT_GUIDE.map(n => {
                const v = n.id === 'protein' ? r.protein : n.id === 'carb' ? r.carb : n.id === 'addedSugar' ? r.addedSugar : ((r.micro && r.micro[n.id]) || 0);
                const rda = n.rdaFn(state.profile);
                const pct = rda.target > 0 ? Math.round((v / rda.target) * 100) : 0;
                const dec = (n.id === 'vitB1' || n.id === 'vitB6') ? 2 : (v < 10 ? 1 : 0);
                return `<div class="rounded-lg bg-white border border-slate-200 px-2.5 py-1.5 flex items-center justify-between gap-1"><span class="text-[11px] text-slate-600 truncate">${n.name.split(' (')[0]}</span><span class="text-[11px] font-bold text-slate-900 shrink-0">${+v.toFixed(dec)}${n.unit} <span class="text-[10px] font-semibold text-brand-700">(${pct}%)</span></span></div>`;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- TAB 3: EVALUATION & MEAL PREP -->
        <div data-rec-panel="eval" class="${activeTab === 'eval' ? '' : 'hidden'} space-y-4">
          <div class="relative rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48 bg-slate-50">
            <img src="${getDishArtwork(r)}" alt="${escapeHtml(r.title)}" class="w-full h-full object-cover" />
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/65 via-slate-900/20 to-transparent px-3.5 py-2.5 flex items-end justify-between text-white">
              <span class="text-xs font-bold drop-shadow-sm">${isOut ? '🍜 Gợi ý gọi món chuẩn tại quán' : '🍲 Công thức bếp Việt chi tiết'}</span>
              <span class="text-[11px] font-semibold bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full">${r.kcal} kcal • ${formatVnd(r.costVnd)}</span>
            </div>
          </div>

          <div id="recSecProsCons" class="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
            <p class="text-xs font-bold uppercase tracking-wider text-slate-800">⚖️ Đánh giá Ưu – Nhược điểm món ăn &amp; Meal Prep</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div class="rounded-xl bg-emerald-50/80 border border-emerald-200 p-2.5 space-y-1">
                <p class="text-[11px] font-bold text-emerald-800">✓ Ưu điểm món này</p>
                <ul class="list-disc pl-4 space-y-1 text-emerald-950">${dishEval.pros.map(p => `<li>${p}</li>`).join('')}</ul>
              </div>
              <div class="rounded-xl bg-amber-50/80 border border-amber-200 p-2.5 space-y-1">
                <p class="text-[11px] font-bold text-amber-900">⚠️ Điểm cần lưu ý</p>
                <ul class="list-disc pl-4 space-y-1 text-amber-950">${dishEval.cons.map(c => `<li>${c}</li>`).join('')}</ul>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-700">
              <div class="rounded-xl bg-white border border-slate-200 p-2.5"><strong class="text-slate-900">🧊 Bảo quản &amp; Meal Prep:</strong> ${dishEval.mealPrep}</div>
              <div class="rounded-xl bg-white border border-slate-200 p-2.5"><strong class="text-slate-900">⏰ Thời điểm ăn tối ưu:</strong> ${dishEval.bestTiming}</div>
            </div>
            ${!isOut ? `
              <div class="rounded-xl bg-white border border-slate-200 p-3 space-y-1.5 text-[11px] text-slate-700">
                <p><strong class="text-slate-900">👨‍🍳 Sơ chế khử mùi chuẩn:</strong> ${tips.prepTip}</p>
                <p><strong class="text-slate-900">🌿 Mẹo giữ trọn Vitamin:</strong> ${tips.vitTip}</p>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      bodyEl.classList.toggle('cooking-mode-active', !!_recipeModalSession.cookingMode);
      bodyEl.scrollTop = prevScroll;
      const recHeader = document.getElementById('recipeModalHeader');
      if (recHeader && !isSameRecipe) recHeader.classList.remove('compact');
      const recProg = document.getElementById('recipeScrollProgress');
      if (recProg && !isSameRecipe) recProg.style.width = '0%';
      const recFab = document.getElementById('btnScrollTopRecipe');
      if (recFab && !isSameRecipe) recFab.classList.remove('visible');

      const syncSegTabs = (tabKey) => {
        _recipeModalSession.activeTab = tabKey;
        document.querySelectorAll('#recipeSegmentedTabs [data-rec-tab]').forEach(btn => {
          const on = btn.dataset.recTab === tabKey;
          btn.className = `rec-seg-btn py-1.5 px-2 rounded-lg text-xs transition ${on ? 'font-bold bg-white text-slate-900 shadow-sm' : 'font-semibold text-slate-600'}`;
        });
        bodyEl.querySelectorAll('[data-rec-panel]').forEach(p => {
          p.classList.toggle('hidden', p.dataset.recPanel !== tabKey);
        });
      };
      syncSegTabs(activeTab);
      document.querySelectorAll('#recipeSegmentedTabs [data-rec-tab]').forEach(btn => {
        btn.onclick = () => {
          syncSegTabs(btn.dataset.recTab);
          bodyEl.scrollTo({ top: 0, behavior: 'smooth' });
        };
      });

      const syncCookBtn = (active) => {
        const fb = document.getElementById('btnFooterCookMode');
        if (!fb) return;
        fb.classList.toggle('bg-brand-50', active);
        fb.classList.toggle('text-brand-700', active);
        fb.classList.toggle('border', active);
        fb.classList.toggle('border-brand-300', active);
        fb.classList.toggle('bg-slate-100', !active);
        fb.classList.toggle('text-slate-800', !active);
      };
      syncCookBtn(!!_recipeModalSession.cookingMode);
      const cookToggle = document.getElementById('toggleCookingMode');
      if (cookToggle) cookToggle.addEventListener('change', e => {
        _recipeModalSession.cookingMode = e.target.checked;
        bodyEl.classList.toggle('cooking-mode-active', e.target.checked);
        syncCookBtn(e.target.checked);
      });
      bodyEl.querySelectorAll('.cook-check').forEach(cb => cb.addEventListener('change', e => {
        const k = e.target.dataset.cookIngKey;
        if (k) {
          if (e.target.checked) _recipeModalSession.checkedIngs[k] = true;
          else delete _recipeModalSession.checkedIngs[k];
        }
        const sp = e.target.nextElementSibling;
        if (sp) sp.classList.toggle('line-through', e.target.checked);
        if (sp) sp.classList.toggle('text-slate-400', e.target.checked);
      }));
      bodyEl.querySelectorAll('[data-modal-servings]').forEach(btn => btn.addEventListener('click', () => {
        openRecipeModal(recipeId, scaleFactor, Number(btn.dataset.modalServings), overrides);
      }));
      bodyEl.querySelectorAll('[data-live-swap-from]').forEach(btn => btn.addEventListener('click', () => {
        const fromId = btn.dataset.liveSwapFrom;
        const toId = btn.dataset.liveSwapTo;
        const nextOv = { ...overrides };
        if (toId === fromId) delete nextOv[fromId]; else nextOv[fromId] = toId;
        openRecipeModal(recipeId, scaleFactor, servingsMult, nextOv);
        showToast(`Đã đổi nguyên liệu sang ${INGREDIENTS[toId].name} và cập nhật lại dinh dưỡng!`);
      }));
      bodyEl.querySelectorAll('[data-cook-step]').forEach(li => li.addEventListener('click', e => {
        if (e.target.closest('[data-timer-min]')) return;
        const sk = li.dataset.cookStep;
        const nowDone = !li.classList.contains('line-through');
        li.classList.toggle('line-through', nowDone);
        li.classList.toggle('text-slate-400', nowDone);
        if (sk) {
          if (nowDone) _recipeModalSession.checkedSteps[sk] = true;
          else delete _recipeModalSession.checkedSteps[sk];
        }
      }));

      // Persistent Kitchen Timer (Survives Servings / Ingredient Swaps!)
      const startTimer = (mins) => {
        if (window._kitchenTimerId) clearInterval(window._kitchenTimerId);
        _recipeModalSession.timerRemSec = mins * 60;
        const syncDisp = () => {
          const d = document.getElementById('kitchenTimerDisplay');
          const sb = document.getElementById('btnStopTimer');
          if (!d || !sb) return;
          d.textContent = formatKitchenTimer(_recipeModalSession.timerRemSec);
          d.classList.remove('hidden');
          sb.classList.remove('hidden');
        };
        syncDisp();
        window._kitchenTimerId = setInterval(() => {
          _recipeModalSession.timerRemSec -= 1;
          const d = document.getElementById('kitchenTimerDisplay');
          if (_recipeModalSession.timerRemSec <= 0) {
            clearInterval(window._kitchenTimerId); window._kitchenTimerId = null;
            _recipeModalSession.timerRemSec = 0;
            if (d) d.textContent = '00:00';
            showToast(`⏰ Hết ${mins} phút nấu bếp!`);
          } else if (d) {
            d.textContent = formatKitchenTimer(_recipeModalSession.timerRemSec);
          }
        }, 1000);
      };
      bodyEl.querySelectorAll('[data-timer-min]').forEach(btn => btn.addEventListener('click', () => startTimer(Number(btn.dataset.timerMin))));
      const stopBtn = document.getElementById('btnStopTimer');
      if (stopBtn) stopBtn.addEventListener('click', () => {
        if (window._kitchenTimerId) { clearInterval(window._kitchenTimerId); window._kitchenTimerId = null; }
        _recipeModalSession.timerRemSec = 0;
        const disp = document.getElementById('kitchenTimerDisplay');
        if (disp) disp.classList.add('hidden');
        stopBtn.classList.add('hidden');
      });

      document.getElementById('recipeModal').classList.remove('hidden');
      syncBodyScrollLock();
    }

    function syncBodyScrollLock() {
      const anyOpen = ['recipeModal', 'kpiExplainSheet', 'fridgePickerSheet', 'mobileMoreSheet', 'onboardingOverlay', 'obDietDetailSheet', 'accountSheet', 'extraLogSheet', 'dailyAuditSheet', 'mealActionSheet'].some(id => {
        const el = document.getElementById(id);
        return el && !el.classList.contains('hidden');
      });
      document.body.style.overflow = anyOpen ? 'hidden' : '';
    }

    function closeRecipeModal() {
      if (window._kitchenTimerId) { clearInterval(window._kitchenTimerId); window._kitchenTimerId = null; }
      _recipeModalSession.recipeId = null;
      _recipeModalSession.timerRemSec = 0;
      document.getElementById('recipeModal').classList.add('hidden');
      syncBodyScrollLock();
    }

    // =========================================================================
    // 7. RENDERING VIEWS
    // =========================================================================
    function switchTab(tabName) {
      if (tabName !== 'meals' && window._ifTimerId) { clearInterval(window._ifTimerId); window._ifTimerId = null; }
      state.activeTab = tabName;
      saveState();
      document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabName));
      document.querySelectorAll('.mob-tab-btn').forEach(btn => {
        const mt = btn.dataset.mobileTab;
        const isMore = ['calculator', 'compare', 'diets', 'nutrients'].includes(tabName) || (tabName === 'database' && state.dbMode !== 'fridge');
        const active =
          (mt === 'meals' && tabName === 'meals' && (state.mobileMealPane || 'meals') === 'meals') ||
          (mt === 'grocery' && tabName === 'meals' && state.mobileMealPane === 'grocery') ||
          (mt === 'fridge' && tabName === 'database' && state.dbMode === 'fridge') ||
          (mt === 'progress' && tabName === 'progress') ||
          (mt === 'more' && isMore);
        btn.classList.toggle('text-brand-700', active);
        btn.classList.toggle('text-slate-500', !active);
      });
      ['calculator', 'compare', 'diets', 'meals', 'progress', 'database', 'nutrients'].forEach(t => {
        const el = document.getElementById(`view-${t}`);
        const show = t === tabName;
        el.classList.toggle('hidden', !show);
        if (show) { el.classList.remove('tab-fade-in'); void el.offsetWidth; el.classList.add('tab-fade-in'); }
      });
      if (tabName === 'calculator') {
        renderCalculator();
        const sb = document.getElementById('calcStickyKpiBar');
        if (sb) { sb.classList.add('max-h-0', 'opacity-0', 'pointer-events-none', '!py-0', '!border-0', 'overflow-hidden'); }
      }
      if (tabName === 'compare') renderCompare();
      if (tabName === 'diets') renderDietDetail();
      if (tabName === 'meals') renderMeals();
      if (tabName === 'progress') renderProgress();
      if (tabName === 'database') renderDatabase();
      if (tabName === 'nutrients') renderNutrients();
      updateHeaderSummary();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateHeaderSummary() {
      const m = calcMetrics();
      const diet = getDiet(state.selectedDietId);
      document.getElementById('headerTargetKcal').textContent = `${m.targetKcal.toLocaleString('vi-VN')} kcal/ngày`;
      document.getElementById('headerActiveDiet').textContent = diet.shortName;
      const modeEl = document.getElementById('headerTdeeMode');
      modeEl.textContent = m.usingAdaptive ? 'Adaptive' : 'Công thức';
      modeEl.className = m.usingAdaptive ? 'text-[10px] font-semibold px-1.5 py-0.5 rounded bg-brand-100 text-brand-700' : 'text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700';

      const curMem = (state.memberProfiles || []).find(x => x.id === state.activeProfileId);
      const badgeEl = document.getElementById('headerProfileBadge');
      if (badgeEl) {
        const rawLbl = (curMem && curMem.label) ? curMem.label : 'Cá nhân';
        badgeEl.textContent = rawLbl.split(' (')[0];
      }
      const ctxEl = document.getElementById('headerContextLine');
      if (ctxEl) {
        const tabLabels = {
          meals: state.mobileMealPane === 'grocery' ? 'Đi chợ' : 'Hôm nay',
          calculator: 'Chỉ số cơ thể',
          compare: 'So sánh chế độ',
          diets: 'Chi tiết chế độ',
          progress: 'Tiến độ',
          database: state.dbMode === 'fridge' ? 'Tủ lạnh' : 'Kho dữ liệu',
          nutrients: 'Từ điển 26 chất'
        };
        const tLbl = tabLabels[state.activeTab] || 'Hôm nay';
        ctxEl.textContent = `${tLbl} • ${diet.shortName} • ${m.targetKcal.toLocaleString('vi-VN')} kcal`;
      }
    }

    function renderAllergenChipsInto(containerId) {
      const el = document.getElementById(containerId);
      const activeList = state.profile.allergens || [];
      el.innerHTML = ALLERGENS.map(a => {
        const active = activeList.includes(a.id);
        return `<button type="button" data-allergen="${a.id}" class="allergen-chip px-2.5 py-1 rounded-full text-xs font-semibold border transition ${active ? 'active' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}">${active ? '✕ ' : ''}${a.label}</button>`;
      }).join('');
      el.querySelectorAll('[data-allergen]').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.allergen;
        const cur = state.profile.allergens || [];
        state.profile.allergens = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
        saveState();
        if (state.activeTab === 'calculator') renderCalculator();
        if (state.activeTab === 'meals') renderMeals();
      }));
    }

    function renderCalculator() {
      const p = state.profile;
      document.querySelectorAll('.gender-btn').forEach(btn => {
        const isActive = btn.dataset.gender === p.gender;
        btn.className = `gender-btn py-2 px-3 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-1.5 ${isActive ? 'bg-white text-brand-700 border border-brand-200 shadow-sm' : 'text-slate-600 border border-transparent hover:text-slate-900'}`;
      });
      document.getElementById('inputAge').value = p.age;
      document.getElementById('inputHeight').value = p.height;
      document.getElementById('inputWeight').value = p.weight;
      document.getElementById('inputActivity').value = String(p.activity);
      document.getElementById('inputGoal').value = String(p.goal);
      document.getElementById('inputPreference').value = p.preference;
      document.getElementById('inputBudget').value = p.budget || 'all';
      renderAllergenChipsInto('calcAllergenChips');

      const macroSelect = document.getElementById('macroDietSelect');
      if (!macroSelect.options.length) {
        DIETS.forEach(d => { const o = document.createElement('option'); o.value = d.id; o.textContent = d.name; macroSelect.appendChild(o); });
      }
      macroSelect.value = state.selectedDietId;

      const m = calcMetrics();
      const diet = getDiet(state.selectedDietId);
      const macros = calcMacros(m.targetKcal, diet);
      updateHeaderSummary();

      document.getElementById('resBmr').textContent = m.bmr.toLocaleString('vi-VN');
      document.getElementById('resTdee').textContent = m.tdee.toLocaleString('vi-VN');
      document.getElementById('resTdeeTitle').innerHTML = m.usingAdaptive ? '<span class="border-b border-dotted border-slate-400">Adaptive TDEE</span>' : '<span class="border-b border-dotted border-slate-400">TDEE</span> (Duy trì)';
      document.getElementById('resTdeeSub').textContent = m.usingAdaptive ? 'đang áp dụng thực tế' : 'kcal/ngày';
      document.getElementById('resTarget').textContent = m.targetKcal.toLocaleString('vi-VN');
      document.getElementById('resBmi').textContent = m.bmi;
      document.getElementById('resBmiLabel').textContent = `${m.bmiLabel} • ${m.waterL}L/ngày`;
      document.getElementById('safetyFloorNotice').classList.toggle('hidden', !m.clamped);

      const mBmr = document.getElementById('calcMiniBmr'); if (mBmr) mBmr.textContent = m.bmr.toLocaleString('vi-VN');
      const mTdee = document.getElementById('calcMiniTdee'); if (mTdee) mTdee.textContent = m.tdee.toLocaleString('vi-VN');
      const mTarget = document.getElementById('calcMiniTarget'); if (mTarget) mTarget.textContent = m.targetKcal.toLocaleString('vi-VN');
      const mWater = document.getElementById('calcMiniWater'); if (mWater) mWater.textContent = `${m.waterL}L`;

      const items = [
        { label: 'Tinh bột (Carb)', pct: diet.macroRatio.carb, grams: macros.carbG, kcal: macros.carbG * 4, color: 'bg-sky-500' },
        { label: 'Chất đạm (Protein)', pct: diet.macroRatio.protein, grams: macros.proteinG, kcal: macros.proteinG * 4, color: 'bg-emerald-500' },
        { label: 'Chất béo (Fat)', pct: diet.macroRatio.fat, grams: macros.fatG, kcal: macros.fatG * 9, color: 'bg-amber-500' }
      ];
      document.getElementById('macroBreakdownList').innerHTML = items.map(it => `
        <div class="space-y-1">
          <div class="flex items-center justify-between text-xs sm:text-sm">
            <span class="font-semibold text-slate-800 flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full ${it.color}"></span>${it.label}</span>
            <span class="font-bold text-slate-900">${it.grams}g <span class="font-normal text-slate-500">(${it.pct}% • ${it.kcal} kcal)</span></span>
          </div>
          <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full ${it.color} rounded-full" style="width: ${it.pct}%"></div></div>
        </div>
      `).join('');

      document.getElementById('calcMicroBadges').innerHTML = diet.microFocus.map(mf => `<span class="text-xs px-2.5 py-1 rounded-lg border ${mf.mode === 'max' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'} font-medium">${mf.label}: <strong>${mf.mode === 'max' ? 'Tối đa' : 'Mục tiêu'} ${mf.target.toLocaleString('vi-VN')} ${mf.unit}/ngày</strong></span>`).join('');

      const ctx = document.getElementById('macroDoughnutChart').getContext('2d');
      if (macroChart) {
        macroChart.data.datasets[0].data = [diet.macroRatio.carb, diet.macroRatio.protein, diet.macroRatio.fat];
        macroChart.data.datasets[0].borderColor = state.darkMode ? '#151C18' : '#ffffff';
        macroChart.update();
      } else {
        if (typeof Chart !== 'undefined') macroChart = new Chart(ctx, {
          type: 'doughnut',
          data: { labels: ['Carb (%)', 'Protein (%)', 'Fat (%)'], datasets: [{ data: [diet.macroRatio.carb, diet.macroRatio.protein, diet.macroRatio.fat], backgroundColor: ['#0ea5e9', '#10b981', '#f59e0b'], borderWidth: 2, borderColor: state.darkMode ? '#151C18' : '#ffffff' }] },
          options: { responsive: true, maintainAspectRatio: false, cutout: '64%', plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { family: 'Inter', size: 11 } } } } }
        });
      }

      const grid = document.getElementById('recommendedDietsGrid');
      grid.innerHTML = getRecommendedDiets().map(({ diet: d, score }) => `
        <div class="rounded-xl border border-slate-200 p-4 flex flex-col justify-between gap-3 hover:border-brand-500 transition">
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2"><h4 class="font-bold text-slate-900 text-sm">${d.name}</h4><span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">Phù hợp ${score}%</span></div>
            <p class="text-xs text-slate-600 leading-relaxed">${d.tagline}</p>
            <div class="flex flex-wrap gap-1.5 pt-1"><span class="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">C ${d.macroRatio.carb}% / P ${d.macroRatio.protein}% / F ${d.macroRatio.fat}%</span><span class="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">Độ khó: ${d.difficulty}</span></div>
          </div>
          <div class="flex items-center gap-2 pt-2 border-t border-slate-100">
            <button type="button" data-open-diet="${d.id}" class="flex-1 text-xs font-semibold py-1.5 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition">Chi tiết</button>
            <button type="button" data-open-meal="${d.id}" class="flex-1 text-xs font-semibold py-1.5 px-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white transition">Thực đơn 14 ngày</button>
          </div>
        </div>
      `).join('');
      grid.querySelectorAll('[data-open-diet]').forEach(btn => btn.addEventListener('click', () => { state.selectedDietId = btn.dataset.openDiet; switchTab('diets'); }));
      grid.querySelectorAll('[data-open-meal]').forEach(btn => btn.addEventListener('click', () => { state.selectedDietId = btn.dataset.openMeal; switchTab('meals'); }));
    }

    function renderCompare() {
      const ctx = document.getElementById('compareMacroChart').getContext('2d');
      if (compareChart) {
        compareChart.update();
      } else if (typeof Chart !== 'undefined') {
        compareChart = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: DIETS.map(d => d.shortName),
            datasets: [
              { label: 'Carb (%)', data: DIETS.map(d => d.macroRatio.carb), backgroundColor: '#0ea5e9', borderRadius: 3 },
              { label: 'Protein (%)', data: DIETS.map(d => d.macroRatio.protein), backgroundColor: '#10b981', borderRadius: 3 },
              { label: 'Fat (%)', data: DIETS.map(d => d.macroRatio.fat), backgroundColor: '#f59e0b', borderRadius: 3 }
            ]
          },
          options: {
            indexAxis: 'y', responsive: true, maintainAspectRatio: false,
            scales: { x: { stacked: true, max: 100, ticks: { callback: v => v + '%' } }, y: { stacked: true, grid: { display: false } } },
            plugins: { legend: { position: 'top', labels: { boxWidth: 12, font: { family: 'Inter', size: 12 } } } }
          }
        });
      }

      document.querySelectorAll('#compareFilterBar .filter-pill').forEach(btn => btn.classList.toggle('active', btn.dataset.filter === state.compareFilter));
      const filtered = DIETS.filter(d => state.compareFilter === 'all' ? true : (state.compareFilter === 'easy' ? d.difficultyKey === 'easy' : d.goals.includes(state.compareFilter)));

      const picker = document.getElementById('comparePickerGrid');
      picker.innerHTML = filtered.map(d => {
        const selected = state.compareIds.includes(d.id);
        return `
          <button type="button" data-toggle-compare="${d.id}" class="text-left p-3 rounded-xl border transition ${selected ? 'border-brand-600 bg-brand-50/70 ring-1 ring-brand-600' : 'border-slate-200 bg-white hover:border-slate-300'}">
            <div class="flex items-center justify-between gap-2"><span class="font-bold text-xs sm:text-sm text-slate-900">${d.shortName}</span><span class="w-5 h-5 rounded-md flex items-center justify-center text-xs ${selected ? 'bg-brand-600 text-white' : 'border border-slate-300 text-transparent'}">✓</span></div>
            <p class="text-[11px] text-slate-500 mt-1 line-clamp-2">${d.tagline}</p>
            <div class="mt-2 text-[11px] font-semibold text-slate-700">C ${d.macroRatio.carb}% • P ${d.macroRatio.protein}% • F ${d.macroRatio.fat}%</div>
          </button>
        `;
      }).join('');
      picker.querySelectorAll('[data-toggle-compare]').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.toggleCompare;
        if (state.compareIds.includes(id)) {
          if (state.compareIds.length <= 1) { showToast('Cần giữ ít nhất 1 chế độ để so sánh.'); return; }
          state.compareIds = state.compareIds.filter(x => x !== id);
        } else {
          if (state.compareIds.length >= 3) { showToast('Chỉ chọn tối đa 3 chế độ cùng lúc để bảng dễ đọc.'); return; }
          state.compareIds = [...state.compareIds, id];
        }
        saveState(); renderCompare();
      }));

      const selectedDiets = state.compareIds.map(getDiet);
      const m = calcMetrics();
      const isMobile = window.innerWidth < 768;
      document.getElementById('compareCountLabel').textContent = `Đang so sánh ${selectedDiets.length} chế độ`;
      const table = document.getElementById('compareMatrixTable');
      const mobCmp = document.getElementById('compareMobileCards');
      if (!isMobile && table) {
        if (mobCmp) mobCmp.innerHTML = '';
        const rows = [
          { label: 'Tỷ lệ Macro (C / P / F)', render: d => `<span class="font-bold text-slate-900">${d.macroRatio.carb}% / ${d.macroRatio.protein}% / ${d.macroRatio.fat}%</span>` },
          { label: `Định lượng (${m.targetKcal.toLocaleString('vi-VN')} kcal)`, render: d => { const mac = calcMacros(m.targetKcal, d); return `${mac.carbG}g Carb • ${mac.proteinG}g Đạm • ${mac.fatG}g Béo`; } },
          { label: 'Vi chất trọng tâm', render: d => d.microFocus.map(x => `${x.label} (${x.mode === 'max' ? 'tối đa' : 'tối thiểu'} ${x.target}${x.unit})`).join(', ') },
          { label: 'Độ khó duy trì', render: d => `<span class="inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${d.difficultyKey === 'easy' ? 'bg-emerald-50 text-emerald-700' : d.difficultyKey === 'medium' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}">${d.difficulty}</span>` },
          { label: 'Điểm mạnh nổi bật', render: d => d.pros },
          { label: 'Nhược điểm & Rào cản', render: d => { const dp = DIET_DEEP_PROFILES[d.id]; return dp ? `<span class="text-rose-800">${dp.consList[0]}</span>` : '—'; } },
          { label: 'Hợp cơm nhà & ăn ngoài VN', render: d => { const dp = DIET_DEEP_PROFILES[d.id]; return dp ? `<span class="font-semibold text-amber-600">${'★'.repeat(dp.vnFitStars)}${'☆'.repeat(5 - dp.vnFitStars)}</span> <span class="text-xs text-slate-600 block mt-0.5">${dp.vnFitLabel}</span>` : '—'; } },
          { label: 'Chi phí đi chợ TB / người / ngày', render: d => { const hh = Math.max(1, Number(state.householdSize) || 1); const g = aggregateGroceriesV4(d.id, 'fortnight', 'd01'); return `<strong class="text-emerald-800 tabular-nums">~${formatVnd(g.totalCost / 14 / hh)}</strong><span class="text-[11px] text-slate-500 block">1 người • mua tươi 14 ngày</span>`; } },
          { label: 'Cảnh báo cần lưu ý', render: d => `<span class="text-amber-800">${d.medicalWarnings[0]}</span>` },
          { label: 'Thao tác nhanh', render: d => `<div class="flex flex-wrap gap-1.5"><button type="button" data-cmp-detail="${d.id}" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800">Chi tiết</button><button type="button" data-cmp-meal="${d.id}" class="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-700 text-xs font-semibold text-white">Thực đơn 14 ngày</button></div>` }
        ];
        table.innerHTML = `<thead><tr class="bg-slate-50 border-b border-slate-200"><th class="p-3.5 font-semibold text-slate-600 w-44">Tiêu chí</th>${selectedDiets.map(d => `<th class="p-3.5 font-bold text-slate-900 min-w-[190px]">${d.name}</th>`).join('')}</tr></thead><tbody class="divide-y divide-slate-100">${rows.map(r => `<tr class="align-top"><td class="p-3.5 font-semibold text-slate-600 bg-slate-50/40">${r.label}</td>${selectedDiets.map(d => `<td class="p-3.5 text-slate-700 leading-relaxed">${r.render(d)}</td>`).join('')}</tr>`).join('')}</tbody>`;
        table.querySelectorAll('[data-cmp-detail]').forEach(btn => btn.addEventListener('click', () => { state.selectedDietId = btn.dataset.cmpDetail; switchTab('diets'); }));
        table.querySelectorAll('[data-cmp-meal]').forEach(btn => btn.addEventListener('click', () => { state.selectedDietId = btn.dataset.cmpMeal; switchTab('meals'); }));
      }
      if (isMobile && mobCmp) {
        if (table) table.innerHTML = '';
        mobCmp.innerHTML = selectedDiets.map(d => {
          const mac = calcMacros(m.targetKcal, d);
          return `
            <div class="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5 shadow-sm">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h4 class="text-sm font-bold text-slate-900">${d.name}</h4>
                  <p class="text-[11px] font-semibold text-brand-700 mt-0.5">C ${d.macroRatio.carb}% • P ${d.macroRatio.protein}% • F ${d.macroRatio.fat}%</p>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${d.difficultyKey === 'easy' ? 'bg-emerald-50 text-emerald-700' : d.difficultyKey === 'medium' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}">${d.difficulty}</span>
              </div>
              <div class="w-full h-1.5 rounded-full overflow-hidden flex bg-slate-100">
                <div class="bg-sky-500 h-full" style="width:${d.macroRatio.carb}%"></div>
                <div class="bg-emerald-500 h-full" style="width:${d.macroRatio.protein}%"></div>
                <div class="bg-amber-400 h-full" style="width:${d.macroRatio.fat}%"></div>
              </div>
              <p class="text-xs text-slate-700 tabular-nums"><strong>${m.targetKcal.toLocaleString('vi-VN')} kcal:</strong> ${mac.carbG}g Carb • ${mac.proteinG}g Đạm • ${mac.fatG}g Béo</p>
              ${(() => {
                const dp = DIET_DEEP_PROFILES[d.id];
                const hh = Math.max(1, Number(state.householdSize) || 1);
                const g = aggregateGroceriesV4(d.id, 'fortnight', 'd01');
                return `
                  <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] bg-slate-50 rounded-xl px-2.5 py-1.5 border border-slate-200/70">
                    <span class="text-amber-600 font-semibold">${dp ? '★'.repeat(dp.vnFitStars) + '☆'.repeat(5 - dp.vnFitStars) : ''} <span class="text-slate-600 font-normal">${dp ? dp.vnFitLabel : ''}</span></span>
                    <strong class="text-emerald-800 tabular-nums">~${formatVnd(g.totalCost / 14 / hh)}/người/ngày</strong>
                  </div>
                  <details class="group">
                    <summary class="text-xs font-semibold text-brand-700 cursor-pointer select-none list-none flex items-center justify-between py-0.5">
                      <span>Ưu điểm, Nhược điểm &amp; Lưu ý y khoa</span>
                      <span class="text-[11px] group-open:rotate-180 transition-transform">▾</span>
                    </summary>
                    <div class="pt-2 space-y-2">
                      <p class="text-xs text-emerald-900"><strong>✓ Ưu điểm:</strong> ${d.pros}</p>
                      ${dp ? `<p class="text-xs text-rose-800"><strong>✕ Nhược điểm:</strong> ${dp.consList[0]}</p>` : ''}
                      <p class="text-xs text-amber-800 bg-amber-50/70 rounded-xl px-2.5 py-1.5"><strong>Lưu ý:</strong> ${d.medicalWarnings[0]}</p>
                    </div>
                  </details>
                `;
              })()}
              <div class="flex items-center gap-2 pt-1">
                <button type="button" data-cmp-detail="${d.id}" class="flex-1 min-h-[40px] py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800">Xem chi tiết</button>
                <button type="button" data-cmp-meal="${d.id}" class="flex-1 min-h-[40px] py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-xs font-semibold text-white">Mở thực đơn 14 ngày</button>
              </div>
            </div>
          `;
        }).join('');
        mobCmp.querySelectorAll('[data-cmp-detail]').forEach(btn => btn.addEventListener('click', () => { state.selectedDietId = btn.dataset.cmpDetail; switchTab('diets'); }));
        mobCmp.querySelectorAll('[data-cmp-meal]').forEach(btn => btn.addEventListener('click', () => { state.selectedDietId = btn.dataset.cmpMeal; switchTab('meals'); }));
      }
    }

    function renderDietDetail() {
      const pills = document.getElementById('dietDetailPills');
      pills.innerHTML = DIETS.map(d => `<button type="button" data-detail-pill="${d.id}" class="diet-pill shrink-0 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition ${d.id === state.selectedDietId ? 'active' : ''}">${d.shortName}</button>`).join('');
      pills.querySelectorAll('[data-detail-pill]').forEach(btn => btn.addEventListener('click', () => { state.selectedDietId = btn.dataset.detailPill; saveState(); updateHeaderSummary(); renderDietDetail(); }));

      const d = getDiet(state.selectedDietId);
      const m = calcMetrics();
      const mac = calcMacros(m.targetKcal, d);
      document.getElementById('dietDetailContent').innerHTML = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="space-y-1.5 max-w-2xl">
              <div class="flex flex-wrap items-center gap-2"><h2 class="text-xl font-bold text-slate-900">${d.name}</h2><span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${d.difficultyKey === 'easy' ? 'bg-emerald-50 text-emerald-700' : d.difficultyKey === 'medium' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}">Độ khó: ${d.difficulty}</span></div>
              <p class="text-sm text-slate-600">${d.tagline}</p>
            </div>
            <button type="button" id="btnDetailToMeal" class="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 shadow-sm"><span>Mở thực đơn 14 ngày (${m.targetKcal.toLocaleString('vi-VN')} kcal)</span>${iconSvg('arrow-right', 'w-4 h-4')}</button>
          </div>
          <div class="grid grid-cols-3 gap-3 pt-2">
            <div class="rounded-xl bg-sky-50 border border-sky-100 p-3"><p class="text-xs font-medium text-sky-700">Carb (${d.macroRatio.carb}%)</p><p class="text-lg font-bold text-slate-900">${mac.carbG}g <span class="text-xs font-normal text-slate-500">/ngày</span></p></div>
            <div class="rounded-xl bg-emerald-50 border border-emerald-100 p-3"><p class="text-xs font-medium text-emerald-700">Protein (${d.macroRatio.protein}%)</p><p class="text-lg font-bold text-slate-900">${mac.proteinG}g <span class="text-xs font-normal text-slate-500">/ngày</span></p></div>
            <div class="rounded-xl bg-amber-50 border border-amber-100 p-3"><p class="text-xs font-medium text-amber-700">Fat (${d.macroRatio.fat}%)</p><p class="text-lg font-bold text-slate-900">${mac.fatG}g <span class="text-xs font-normal text-slate-500">/ngày</span></p></div>
          </div>
          ${renderPlateDiagramSvg(d)}
          <div class="pt-1"><h3 class="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">Vi chất & chỉ số cần theo dõi sát</h3><div class="flex flex-wrap gap-2">${d.microFocus.map(mf => `<span class="text-xs px-3 py-1.5 rounded-lg border ${mf.mode === 'max' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'} font-medium">${mf.label}: <strong>${mf.mode === 'max' ? 'Trần tối đa' : 'Mục tiêu'} ${mf.target.toLocaleString('vi-VN')} ${mf.unit}/ngày</strong></span>`).join('')}</div></div>
          <div class="pt-1"><h3 class="text-sm font-bold text-slate-900 mb-1">Nguyên lý hoạt động</h3><p class="text-sm text-slate-700 leading-relaxed">${d.mechanism}</p></div>
        </div>
        ${(() => {
          const dp = DIET_DEEP_PROFILES[d.id];
          if (!dp) return '';
          const hh = Math.max(1, Number(state.householdSize) || 1);
          const avgDayCost = aggregateGroceriesV4(d.id, 'fortnight', 'd01').totalCost / 14 / hh;
          return `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div class="bg-emerald-50/60 rounded-2xl border border-emerald-200 p-5 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="text-sm font-bold text-emerald-900 flex items-center gap-2">${iconSvg('thumbs-up', 'w-4 h-4 text-emerald-600')}<span>Ưu điểm nổi bật</span></h3>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-emerald-800" title="Ước tính chi phí mua nguyên liệu tươi cho 1 người/ngày">~${formatVnd(avgDayCost)}/người/ngày</span>
                </div>
                <ul class="space-y-1.5 text-xs sm:text-sm text-emerald-950 list-disc pl-5">${dp.prosList.map(x => `<li>${x}</li>`).join('')}</ul>
              </div>
              <div class="bg-rose-50/60 rounded-2xl border border-rose-200 p-5 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="text-sm font-bold text-rose-900 flex items-center gap-2">${iconSvg('thumbs-down', 'w-4 h-4 text-rose-600')}<span>Nhược điểm &amp; Rào cản duy trì</span></h3>
                  <span class="text-[11px] font-semibold text-amber-600" title="${dp.vnFitLabel}">${'★'.repeat(dp.vnFitStars)}${'☆'.repeat(5 - dp.vnFitStars)} VN</span>
                </div>
                <ul class="space-y-1.5 text-xs sm:text-sm text-rose-950 list-disc pl-5">${dp.consList.map(x => `<li>${x}</li>`).join('')}</ul>
              </div>
            </div>
            <details class="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm" ${window.innerWidth >= 768 ? 'open' : ''}>
              <summary class="text-sm font-bold text-slate-900 flex items-center justify-between gap-2 cursor-pointer select-none list-none"><span class="flex items-center gap-2">${iconSvg('calendar-clock', 'w-4 h-4 text-brand-600')}<span>Lộ trình thích nghi 14 ngày của cơ thể</span></span><span class="text-xs text-slate-400 group-open:rotate-180 transition-transform md:hidden">▾</span></summary>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm pt-3">
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1"><p class="text-[11px] font-bold uppercase tracking-wide text-brand-700">Ngày 1 – 3 • Khởi động</p><p class="text-slate-700 leading-relaxed">${dp.adaptationTimeline.d1_3}</p></div>
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1"><p class="text-[11px] font-bold uppercase tracking-wide text-amber-700">Ngày 4 – 7 • Vượt ngưỡng</p><p class="text-slate-700 leading-relaxed">${dp.adaptationTimeline.d4_7}</p></div>
                <div class="rounded-xl bg-emerald-50/60 border border-emerald-200 p-3.5 space-y-1"><p class="text-[11px] font-bold uppercase tracking-wide text-emerald-700">Tuần 2 • Ổn định</p><p class="text-slate-700 leading-relaxed">${dp.adaptationTimeline.w2}</p></div>
              </div>
            </details>
            <details class="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm" ${window.innerWidth >= 768 ? 'open' : ''}>
              <summary class="text-sm font-bold text-slate-900 flex items-center justify-between gap-2 cursor-pointer select-none list-none"><span>⚠️ Sai lầm cần tránh &amp; Chống chỉ định</span><span class="text-xs text-slate-400 group-open:rotate-180 transition-transform md:hidden">▾</span></summary>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3">
                <div class="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                  <h4 class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">${iconSvg('alert-triangle', 'w-4 h-4 text-amber-600')}<span>3 Sai lầm hay gặp</span></h4>
                  <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-5">${dp.commonMistakes.map(x => `<li>${x}</li>`).join('')}</ul>
                </div>
                <div class="rounded-xl bg-rose-50/40 border border-rose-200/80 p-4 space-y-2">
                  <h4 class="text-xs sm:text-sm font-bold text-rose-900 flex items-center gap-2">${iconSvg('ban', 'w-4 h-4 text-rose-600')}<span>Ai KHÔNG nên tự ý áp dụng?</span></h4>
                  <ul class="space-y-1.5 text-xs sm:text-sm text-rose-900 list-disc pl-5">${dp.notFor.map(x => `<li>${x}</li>`).join('')}</ul>
                </div>
              </div>
            </details>
          `;
        })()}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 class="text-sm font-bold text-emerald-700 flex items-center gap-2">${iconSvg('check-circle-2', 'w-4 h-4')}<span>Thực phẩm nên ưu tiên</span></h3>
            <div class="space-y-3">${d.recommendedFoods.map(g => `<div><p class="text-xs font-bold text-slate-800 mb-1">${g.group}</p><div class="flex flex-wrap gap-1.5">${g.items.map(i => `<span class="text-xs px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900">${i}</span>`).join('')}</div></div>`).join('')}</div>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div><h3 class="text-sm font-bold text-rose-700 flex items-center gap-2 mb-2.5">${iconSvg('x-circle', 'w-4 h-4')}<span>Thực phẩm cần hạn chế / tránh</span></h3><ul class="space-y-1.5 text-sm text-slate-700 list-disc pl-5">${d.avoidFoods.map(f => `<li>${f}</li>`).join('')}</ul></div>
            <div class="pt-3 border-t border-slate-100"><h3 class="text-sm font-bold text-slate-900 mb-2">Đối tượng phù hợp nhất</h3><ul class="space-y-1.5 text-sm text-slate-700 list-disc pl-5">${d.bestFor.map(b => `<li>${b}</li>`).join('')}</ul></div>
          </div>
        </div>
        <div class="rounded-2xl bg-amber-50 border border-amber-200 p-5 space-y-2">
          <h3 class="text-sm font-bold text-amber-900 flex items-center gap-2">${iconSvg('shield-alert', 'w-4 h-4 text-amber-600')}<span>Lưu ý & cảnh báo an toàn</span></h3>
          <ul class="space-y-1.5 text-xs sm:text-sm text-amber-900 list-disc pl-5">${d.medicalWarnings.map(w => `<li>${w}</li>`).join('')}</ul>
        </div>
      `;
      document.getElementById('btnDetailToMeal').addEventListener('click', () => switchTab('meals'));
    }

    function formatGramsAndVn(ingObj, grams) {
      const gStr = grams >= 1000 ? `${(grams / 1000).toFixed(2).replace(/\.00$/, '')} kg` : `${Math.round(grams).toLocaleString('vi-VN')}g`;
      if (ingObj.vnUnit && ingObj.vnUnit.grams > 0) {
        const cleanUnit = ingObj.vnUnit.label.replace(/^1\s+/, '');
        const count = +(grams / ingObj.vnUnit.grams).toFixed(1);
        if (Math.abs(count - 1) <= 0.15) {
          return /^\d/.test(cleanUnit) ? `${gStr} (~${cleanUnit})` : `${gStr} (~1 ${cleanUnit})`;
        }
        if (Math.abs(count - 0.5) <= 0.1) {
          return /^\d/.test(cleanUnit) ? `${gStr} (~1/2 phần)` : `${gStr} (~1/2 ${cleanUnit})`;
        }
        if (count >= 0.7 && count <= 12) {
          const niceCnt = Math.abs(count - Math.round(count)) <= 0.2 ? String(Math.round(count)) : String(count).replace('.', ',');
          return /^\d/.test(cleanUnit) ? `${gStr} (~${niceCnt} phần)` : `${gStr} (~${niceCnt} ${cleanUnit})`;
        }
      }
      return gStr;
    }

    function getPrep3Days(dayKey) {
      const idx = Math.max(0, DAYS.findIndex(d => d.key === dayKey));
      const start = Math.min(idx, Math.max(0, DAYS.length - 3));
      return DAYS.slice(start, start + 3);
    }

    let _activeMealsSnapshot = null;

    function aggregateGroceriesV4(dietId, scope, dayKey) {
      const m = calcMetrics();
      const wk = state.selectedWeek || 1;
      const cp = (state && state.customPrices) || {};
      const cpSig = Object.keys(cp).sort().map(k => `${k}:${cp[k]}`).join(',');
      const swapSig = Object.keys(state.mealSwaps || {}).filter(k => k.startsWith(`${dietId}_`)).sort().map(k => `${k}:${state.mealSwaps[k]}`).join(',');
      const gCacheKey = `${dietId}|${scope}|${scope === 'week' ? wk : dayKey}|${state.householdSize || 1}|${state.autoScalePortions ? 1 : 0}|${state.mealRegionFilter}|${state.strictRegionOnly ? 1 : 0}|${state.mealSourceFilter}|${state.profile.budget}|${(state.profile.allergens || []).join(',')}|${(state.hiddenRecipes || []).join(',')}|${(state.favoriteRecipes || []).join(',')}|${ENRICHED_RECIPES.length}|${m.targetKcal}|${cpSig}|${swapSig}`;
      if (_groceryCache.has(gCacheKey)) return _groceryCache.get(gCacheKey);

      const days = scope === 'fortnight'
        ? DAYS.map(d => d.key)
        : (scope === 'week'
          ? DAYS.filter(d => d.week === wk).map(d => d.key)
          : (scope === 'prep3' ? getPrep3Days(dayKey).map(d => d.key) : [dayKey]));
      const map = new Map();
      const catTotals = {};
      CAT_ORDER.forEach(c => { catTotals[c] = 0; });
      let totalCost = 0;

      const hh = Math.max(1, Number(state.householdSize) || 1);
      days.forEach(dk => {
        const slotScales = getDaySlotScales(dietId, dk);
        getMealSlotsForDiet(dietId).forEach(slot => {
          const { recipe: baseRec } = getSelectedRecipeFor(dietId, dk, slot.key);
          if (!baseRec) return;
          const recipe = scaleRecipe(baseRec, slotScales[slot.key] || 1.0, dietId);
          recipe.items.forEach(({ ingId, grams }) => {
            const ingObj = INGREDIENTS[ingId];
            if (!ingObj) return;
            const totalGrams = grams * hh;
            const purchaseGrams = (ingObj.yieldFactor && ingObj.yieldFactor < 1) ? (totalGrams / ingObj.yieldFactor) : totalGrams;
            const itemCost = (ingObj.pricePer100g * purchaseGrams) / 100;
            totalCost += itemCost;
            catTotals[ingObj.cat] = (catTotals[ingObj.cat] || 0) + itemCost;
            if (!map.has(ingId)) map.set(ingId, { ingId, name: ingObj.name, cat: ingObj.cat, grams: 0, costVnd: 0, ingObj });
            const entry = map.get(ingId);
            entry.grams += totalGrams;
            entry.costVnd += itemCost;
          });
        });
      });

      const grouped = {};
      CAT_ORDER.forEach(c => { grouped[c] = []; });
      map.forEach(v => {
        if (!grouped[v.cat]) grouped[v.cat] = [];
        grouped[v.cat].push({ ...v, costVnd: Math.round(v.costVnd / 1000) * 1000 });
      });

      const res = { grouped, catTotals, totalCost: Math.round(totalCost / 1000) * 1000, uniqueCount: map.size };
      if (_groceryCache.size > 40) _groceryCache.clear();
      _groceryCache.set(gCacheKey, res);
      return res;
    }

    function updateWaterTrackerDom(dk) {
      const targetWaterMl = Math.round((state.profile.weight || 68) * 35 / 50) * 50;
      const curWaterMl = (state.waterLogs && (state.waterLogs[dk] ?? state.waterLogs[state.selectedDay])) || 0;
      const wPct = Math.min(100, Math.round((curWaterMl / Math.max(500, targetWaterMl)) * 100));
      const wTxt = document.getElementById('waterProgressText');
      if (wTxt) wTxt.textContent = `${(curWaterMl / 1000).toFixed(2).replace(/\.00$/, '')} / ${(targetWaterMl / 1000).toFixed(1)}L`;
      const wBar = document.getElementById('waterProgressBar');
      if (wBar) wBar.style.width = `${wPct}%`;
      const qWater = document.getElementById('btnIosQuickWater');
      if (qWater) qWater.textContent = `💧 ${(curWaterMl / 1000).toFixed(1)}/${(targetWaterMl / 1000).toFixed(1)}L +`;
    }

    function applyGroceryHideBoughtFilter() {
      const hideDone = !!state.hideBoughtGroceries;
      const btn = document.getElementById('btnToggleHideBought');
      if (btn) {
        btn.textContent = hideDone ? 'Hiện đã mua' : 'Ẩn đã mua';
        btn.classList.toggle('bg-brand-600', hideDone);
        btn.classList.toggle('text-white', hideDone);
        btn.classList.toggle('border-brand-600', hideDone);
        btn.classList.toggle('bg-slate-50', !hideDone);
        btn.classList.toggle('text-slate-700', !hideDone);
      }
      const list = document.getElementById('groceryList');
      if (!list) return;
      list.querySelectorAll('[data-groc-cat]').forEach(catBox => {
        let visibleCount = 0;
        catBox.querySelectorAll('li').forEach(li => {
          const cb = li.querySelector('[data-grocery-key]');
          const hideRow = hideDone && cb && cb.checked;
          li.classList.toggle('hidden', !!hideRow);
          if (!hideRow) visibleCount++;
        });
        catBox.classList.toggle('hidden', visibleCount === 0);
      });
    }

    function updateGroceryProgressSummary() {
      if (!_activeMealsSnapshot) return;
      const { diet, dayKey, allGroceryItems } = _activeMealsSnapshot;
      const gProgWrap = document.getElementById('groceryProgressWrap');
      if (!gProgWrap) return;
      const customGrocRemain = (state.customGroceryItems || []).filter(x => !x.done).reduce((s, x) => s + (Number(x.price) || 0), 0);
      const totalItems = allGroceryItems.length;
      let boughtItems = 0, remainingCost = customGrocRemain;
      const scopeKeys = [];
      allGroceryItems.forEach(item => {
        const gKey = getGroceryCheckKey(state.groceryScope, diet.id, item.ingId, dayKey, state.selectedWeek);
        scopeKeys.push(gKey);
        if (state.checkedGroceries[gKey]) boughtItems++;
        else remainingCost += item.costVnd || 0;
      });
      const gPct = totalItems > 0 ? Math.round((boughtItems / totalItems) * 100) : 0;
      gProgWrap.classList.toggle('hidden', totalItems === 0);
      gProgWrap.innerHTML = `
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="font-bold text-brand-800">🛒 Đã mua ${boughtItems}/${totalItems} món (${gPct}%)</span>
          <div class="flex items-center gap-2">
            <span class="font-bold text-slate-800 tabular-nums">Còn lại: ~${formatVnd(remainingCost)}</span>
            ${boughtItems > 0 ? `<button type="button" id="btnResetGroceryChecks" class="text-[11px] font-semibold text-rose-600 hover:underline">Bỏ tick</button>` : ''}
          </div>
        </div>
        <div class="w-full h-1.5 bg-white rounded-full overflow-hidden border border-brand-100"><div class="h-full bg-brand-600 rounded-full transition-all" style="width:${gPct}%"></div></div>
      `;
      const resetGrocBtn = document.getElementById('btnResetGroceryChecks');
      if (resetGrocBtn) resetGrocBtn.addEventListener('click', () => {
        scopeKeys.forEach(k => delete state.checkedGroceries[k]);
        saveState();
        document.querySelectorAll('#groceryList [data-grocery-key]').forEach(cb => {
          cb.checked = false;
          const lbl = cb.closest('label');
          if (lbl) {
            const nm = lbl.querySelector('[data-g-name]');
            const cs = lbl.querySelector('[data-g-cost]');
            if (nm) { nm.classList.remove('line-through', 'text-slate-400'); nm.classList.add('text-slate-800'); }
            if (cs) { cs.classList.remove('text-slate-400'); cs.classList.add('text-brand-700'); }
          }
        });
        updateGroceryProgressSummary();
        applyGroceryHideBoughtFilter();
        showToast('Đã bỏ chọn toàn bộ danh sách đi chợ.');
      });
    }

    function updateMealProgressAndMicrosDom() {
      if (!_activeMealsSnapshot) return;
      const { diet, dayKey, activeDate, m, plannedKcal, slots, dayExtras, microPlanned } = _activeMealsSnapshot;
      let completedKcal = 0;
      const microConsumed = {};
      diet.microFocus.forEach(mf => { microConsumed[mf.key] = 0; });

      let doneCount = 0;
      slots.forEach(s => {
        const isChecked = !!(state.checkedMeals[s.dateCheckKey] ?? state.checkedMeals[s.swapKey]);
        if (isChecked) {
          doneCount++;
          completedKcal += s.kcal;
          diet.microFocus.forEach(mf => {
            microConsumed[mf.key] += (s.micro && s.micro[mf.key]) || 0;
          });
        }
      });
      dayExtras.forEach(ex => {
        completedKcal += ex.kcal;
        diet.microFocus.forEach(mf => {
          microConsumed[mf.key] += (ex.micro && ex.micro[mf.key]) || 0;
        });
      });

      const denom = plannedKcal > 0 ? plannedKcal : m.targetKcal;
      const pct = denom > 0 ? Math.min(100, Math.round((completedKcal / denom) * 100)) : 0;
      document.getElementById('mealProgressText').textContent = `${completedKcal.toLocaleString('vi-VN')} / ${plannedKcal.toLocaleString('vi-VN')} kcal (${pct}%)`;
      document.getElementById('mealProgressBar').style.width = `${pct}%`;
      const ringEl = document.getElementById('mealProgressRing');
      if (ringEl) ringEl.setAttribute('stroke-dashoffset', String((144.5 * (1 - pct / 100)).toFixed(1)));
      const ringPct = document.getElementById('mealRingPct');
      if (ringPct) ringPct.textContent = `${pct}%`;
      if (!state.dailyConsumedKcal) state.dailyConsumedKcal = {};
      state.dailyConsumedKcal[activeDate] = completedKcal;
      const syncHint = document.getElementById('syncKcalHint');
      if (syncHint) syncHint.textContent = completedKcal > 0 ? `Đã nạp ${completedKcal.toLocaleString('vi-VN')} kcal (${activeDate})` : 'Tick các bữa đã ăn để đồng bộ sang Adaptive TDEE';
      const kSub = document.getElementById('iosStripKcalSub');
      if (kSub) {
        kSub.textContent = Math.abs(plannedKcal - m.targetKcal) >= 2
          ? `Đã ăn (Đích ${m.targetKcal.toLocaleString('vi-VN')})`
          : 'Calo đã ăn';
      }
      const kTxt = document.getElementById('iosStripKcalText');
      if (kTxt) kTxt.textContent = `${completedKcal.toLocaleString('vi-VN')} / ${plannedKcal.toLocaleString('vi-VN')} kcal`;
      const kBar = document.getElementById('iosStripKcalBar');
      if (kBar) kBar.style.width = `${pct}%`;

      const microHtml = diet.microFocus.map(mf => {
        const consumed = +microConsumed[mf.key].toFixed(1);
        const planned = +microPlanned[mf.key].toFixed(1);
        const ratio = mf.target > 0 ? Math.min(100, Math.round((consumed / mf.target) * 100)) : 0;
        const isOverLimit = mf.mode === 'max' && consumed > mf.target;
        const barColor = isOverLimit ? 'bg-rose-500' : mf.mode === 'max' ? 'bg-amber-500' : 'bg-emerald-500';
        const statusText = mf.mode === 'max' ? (isOverLimit ? 'Vượt trần!' : `Trần ${mf.target.toLocaleString('vi-VN')}${mf.unit}`) : `Mục tiêu ${mf.target.toLocaleString('vi-VN')}${mf.unit}`;
        return `<div class="rounded-xl border border-slate-200 p-3 space-y-1.5 bg-slate-50/60"><div class="flex items-center justify-between text-xs"><span class="font-bold text-slate-800">${mf.label}</span><span class="text-[11px] font-semibold ${isOverLimit ? 'text-rose-600' : 'text-slate-500'}">${statusText}</span></div><div class="text-sm font-bold text-slate-900">${consumed.toLocaleString('vi-VN')} <span class="text-xs font-normal text-slate-500">/ ngày ${planned.toLocaleString('vi-VN')} ${mf.unit}</span></div><div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full ${barColor} rounded-full transition-all" style="width: ${ratio}%"></div></div></div>`;
      }).join('');
      const microEl = document.getElementById('mealMicroTracker');
      if (microEl) microEl.innerHTML = microHtml;
      const mobMicroEl = document.getElementById('mobileSheetMicroWrap');
      if (mobMicroEl) mobMicroEl.innerHTML = microHtml;

      const dayBtn = document.querySelector(`#daySelectorBar [data-day="${dayKey}"]`);
      if (dayBtn) {
        let badge = dayBtn.querySelector('[data-day-badge]');
        if (doneCount > 0) {
          if (!badge) {
            badge = document.createElement('span');
            badge.dataset.dayBadge = '1';
            badge.className = 'text-[10px] px-1.5 rounded-full bg-brand-500 text-white';
            dayBtn.appendChild(badge);
          }
          badge.textContent = `${doneCount}/${slots.length}`;
        } else if (badge) {
          badge.remove();
        }
      }
    }

    function renderMeals() {
      const select = document.getElementById('mealDietSelect');
      if (!select.options.length) {
        DIETS.forEach(d => { const o = document.createElement('option'); o.value = d.id; o.textContent = d.name; select.appendChild(o); });
      }
      select.value = state.selectedDietId;
      document.getElementById('mealRegionFilter').value = state.mealRegionFilter || 'all';
      const strictWrap = document.getElementById('strictRegionWrap');
      const strictCb = document.getElementById('toggleStrictRegion');
      if (strictWrap) strictWrap.classList.toggle('hidden', (state.mealRegionFilter || 'all') === 'all');
      if (strictCb) strictCb.checked = !!state.strictRegionOnly;
      document.getElementById('mealSourceFilter').value = state.mealSourceFilter || 'all';
      document.getElementById('mealBudgetFilter').value = state.profile.budget || 'all';
      renderAllergenChipsInto('mealAllergenChips');

      document.querySelectorAll('.week-btn').forEach(btn => btn.classList.toggle('active', Number(btn.dataset.week) === (state.selectedWeek || 1)));
      const weekDays = DAYS.filter(d => d.week === (state.selectedWeek || 1));
      if (!weekDays.some(d => d.key === state.selectedDay)) state.selectedDay = weekDays[0].key;
      const dayBar = document.getElementById('daySelectorBar');
      dayBar.innerHTML = weekDays.map(day => {
        const active = day.key === state.selectedDay;
        const activeSlots = getMealSlotsForDiet(state.selectedDietId);
        const dayDate = getDateForDayKey(day.key);
        const doneCount = activeSlots.filter(s => {
          const leg = `${state.selectedDietId}_${day.key}_${s.key}`;
          const dateKey = getMealCheckKey(state.selectedDietId, day.key, s.key, dayDate);
          return !!(state.checkedMeals[dateKey] ?? state.checkedMeals[leg]);
        }).length;
        return `<button type="button" data-day="${day.key}" class="day-pill shrink-0 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition flex items-center gap-1.5 ${active ? 'active' : ''}"><span>${day.label}</span>${doneCount > 0 ? `<span data-day-badge="1" class="text-[10px] px-1.5 rounded-full ${active ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-700'}">${doneCount}/${activeSlots.length}</span>` : ''}</button>`;
      }).join('');
      dayBar.querySelectorAll('[data-day]').forEach(btn => btn.addEventListener('click', () => {
        state.selectedDay = btn.dataset.day;
        state.selectedDate = getDateForDayKey(state.selectedDay);
        saveState(); renderMeals();
      }));

      const diet = getDiet(state.selectedDietId);
      const dayObj = DAYS.find(d => d.key === state.selectedDay) || DAYS[0];
      const m = calcMetrics();
      const weekStats = aggregateGroceriesV4(diet.id, 'fortnight', state.selectedDay);

      const daySlotScales = getDaySlotScales(diet.id, state.selectedDay);
      const dayScale = getDayPortionScale(diet.id, state.selectedDay);
      const autoScaleCb = document.getElementById('toggleAutoScale');
      if (autoScaleCb) autoScaleCb.checked = !!state.autoScalePortions;
      const hhSel = document.getElementById('householdSizeSelect');
      if (hhSel) hhSel.value = String(state.householdSize || 1);

      document.getElementById('mealDayTitle').textContent = `Tiến độ ${dayObj.label}`;
      document.getElementById('mealScaleBadge').textContent = state.autoScalePortions && Math.abs(dayScale - 1) >= 0.02
        ? `Mục tiêu ${m.targetKcal.toLocaleString('vi-VN')} kcal (Căn theo bữa)`
        : `Mục tiêu ${m.targetKcal.toLocaleString('vi-VN')} kcal`;
      document.getElementById('microCardTitle').textContent = `Vi chất trọng tâm (${diet.shortName} • ${dayObj.label})`;

      let plannedKcal = 0, completedKcal = 0, dayCostVnd = 0;
      const day26Planned = {};
      NUTRIENT_GUIDE.forEach(n => { day26Planned[n.id] = 0; });
      const addRecipeTo26 = (rec) => {
        if (!rec) return;
        day26Planned.protein += rec.protein || 0;
        day26Planned.carb += rec.carb || 0;
        day26Planned.addedSugar += rec.addedSugar || 0;
        if (rec.micro) {
          ['fiber','omega3','satFat','cholesterol','sodium','potassium','calcium','iron','magnesium','zinc','iodine','selenium','choline','phosphorus','vitC','vitA','vitD','vitE','vitK','vitB1','vitB6','folate','b12'].forEach(k => {
            day26Planned[k] = (day26Planned[k] || 0) + (rec.micro[k] || 0);
          });
        }
      };
      const microPlanned = {}, microConsumed = {};
      diet.microFocus.forEach(mf => { microPlanned[mf.key] = 0; microConsumed[mf.key] = 0; });

      const container = document.getElementById('mealCardsContainer');
      const activeDate = getActiveLogDate();
      const calInput = document.getElementById('mealCalendarDate');
      if (calInput) calInput.value = activeDate;

      const ifStart = state.ifWindowStart || '11:30';
      const [ifH, ifM] = ifStart.split(':').map(Number);
      const ifEndH = (ifH + 8) % 24;
      const ifEndStr = `${String(ifEndH).padStart(2, '0')}:${String(ifM).padStart(2, '0')}`;
      const ifFastingBanner = diet.id === 'if-16-8'
        ? `<div class="bg-sky-50/80 rounded-2xl border border-sky-200 p-4 space-y-2.5">
            <div class="flex flex-wrap items-start justify-between gap-2">
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 text-lg">⏱️</div>
                <div class="space-y-0.5 text-xs sm:text-sm">
                  <p id="ifTimerStatus" class="font-bold text-sky-900">Khung ăn 8 giờ (${ifStart} – ${ifEndStr})</p>
                  <p class="text-sky-800 text-xs">Trong 16h nhịn chỉ dùng <strong>nước lọc, trà xanh hoặc cà phê đen không đường/sữa (0 kcal)</strong>.</p>
                </div>
              </div>
              <div class="flex items-center gap-1.5">
                <span id="ifCountdownClock" class="font-mono text-sm font-extrabold px-2.5 py-1 rounded-xl bg-white border border-sky-200 text-sky-900 tabular-nums">--:--:--</span>
                <select id="ifWindowSelect" class="rounded-lg border border-sky-200 bg-white px-2 py-1 text-[11px] font-semibold text-sky-900">
                  <option value="10:00" ${ifStart === '10:00' ? 'selected' : ''}>10:00–18:00</option>
                  <option value="11:30" ${ifStart === '11:30' ? 'selected' : ''}>11:30–19:30</option>
                  <option value="12:00" ${ifStart === '12:00' ? 'selected' : ''}>12:00–20:00</option>
                </select>
              </div>
            </div>
            <div class="w-full h-1.5 bg-sky-100 rounded-full overflow-hidden"><div id="ifWindowBar" class="h-full bg-sky-600 rounded-full transition-all duration-500" style="width:0%"></div></div>
          </div>`
        : '';
      const snapshotSlots = [];
      container.innerHTML = ifFastingBanner + getMealSlotsForDiet(diet.id).map(slot => {
        const { recipe: baseRecipe, idx, total, swapKey } = getSelectedRecipeFor(diet.id, state.selectedDay, slot.key);
        if (!baseRecipe) {
          return `<div class="bg-amber-50 rounded-2xl border border-amber-200 p-4 text-xs sm:text-sm text-amber-900"><strong>${slot.label}:</strong> Không có món phù hợp sau khi áp bộ lọc dị ứng hiện tại.</div>`;
        }
        const slotScale = daySlotScales[slot.key] || 1.0;
        const recipe = scaleRecipe(baseRecipe, slotScale);
        const dateCheckKey = getMealCheckKey(diet.id, state.selectedDay, slot.key);
        const isChecked = !!(state.checkedMeals[dateCheckKey] ?? state.checkedMeals[swapKey]);
        plannedKcal += recipe.kcal;
        dayCostVnd += recipe.costVnd;
        if (isChecked) completedKcal += recipe.kcal;
        addRecipeTo26(recipe);
        diet.microFocus.forEach(mf => {
          const val = (recipe.micro && recipe.micro[mf.key]) || 0;
          microPlanned[mf.key] += val;
          if (isChecked) microConsumed[mf.key] += val;
        });
        snapshotSlots.push({ slotKey: slot.key, dateCheckKey, swapKey, kcal: recipe.kcal, micro: recipe.micro });

        const isOut = recipe.sourceType === 'dining_out';
        const isFav = (state.favoriteRecipes || []).includes(recipe.id);
        const totM = Math.max(1, recipe.carb * 4 + recipe.protein * 4 + recipe.fat * 9);
        const cP = Math.round((recipe.carb * 4 / totM) * 100);
        const pP = Math.round((recipe.protein * 4 / totM) * 100);
        const fP = Math.max(0, 100 - cP - pP);
        return `
          <div data-meal-card class="bg-white rounded-2xl border transition p-3.5 shadow-sm meal-accent-${slot.key} ${isChecked ? 'border-brand-500 bg-brand-50/30' : 'border-slate-200'}">
            <div class="flex items-start gap-2.5 sm:gap-3">
              <button type="button" data-check-meal="${dateCheckKey}" data-legacy-check="${swapKey}" data-checked-now="${isChecked ? '1' : '0'}" class="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 text-base font-bold transition ${isChecked ? 'bg-brand-600 border-brand-600 text-white shadow-sm' : 'border-slate-300 bg-white hover:border-brand-500 text-transparent'}" aria-label="Hoàn thành ${slot.label}">✓</button>
              <button type="button" data-open-recipe="${recipe.id}" data-recipe-scale="${slotScale}" class="flex items-start gap-2.5 sm:gap-3 flex-1 min-w-0 text-left group">
                <img src="${getDishArtwork(recipe)}" alt="${escapeHtml(recipe.title)}" class="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0 shadow-sm" loading="lazy" />
                <div class="space-y-1 flex-1 min-w-0">
                  <div class="flex items-center gap-1.5 text-[11px] text-slate-500 min-w-0">
                    <span class="font-bold uppercase tracking-wide text-brand-700 shrink-0">${slot.label}</span>
                    <span class="truncate">· ${isOut ? '🍜 Hàng quán' : `🏠 ${recipe.prepMins}p`} · ${recipe.region === 'Phổ biến' ? '3 miền' : recipe.region}</span>
                    ${isFav ? '<span class="text-rose-500 font-bold shrink-0" title="Món yêu thích">♥</span>' : ''}
                  </div>
                  <h4 data-meal-title class="text-[15px] font-bold leading-snug line-clamp-2 group-hover:text-brand-700 transition ${isChecked ? 'line-through text-slate-500' : 'text-slate-900'}">${escapeHtml(recipe.title)}</h4>
                  <div class="space-y-0.5 tabular-nums">
                    <p class="text-xs font-medium text-slate-700"><strong class="text-slate-900">${recipe.kcal} kcal</strong> · <strong class="text-brand-700">${formatVnd(recipe.costVnd)}</strong></p>
                    <p class="text-[11px] font-medium text-slate-500">Đạm <strong class="text-slate-800">${recipe.protein}g</strong> · Bột <strong class="text-slate-800">${recipe.carb}g</strong> · Béo <strong class="text-slate-800">${recipe.fat}g</strong></p>
                  </div>
                  <div class="w-full h-1 rounded-full overflow-hidden flex bg-slate-100" title="Tỷ lệ Calo: Carb ${cP}% • Protein ${pP}% • Fat ${fP}%"><div class="bg-sky-500 h-full" style="width:${cP}%"></div><div class="bg-emerald-500 h-full" style="width:${pP}%"></div><div class="bg-amber-400 h-full" style="width:${fP}%"></div></div>
                </div>
              </button>
              <div class="flex flex-col items-end gap-2 shrink-0">
                <button type="button" data-swap-meal="${swapKey}" data-slot="${slot.key}" class="h-10 min-w-[60px] px-2.5 rounded-xl bg-slate-100 hover:bg-brand-50 text-slate-700 hover:text-brand-700 text-xs font-semibold flex items-center justify-center gap-1 transition" title="Đổi món (${idx + 1}/${total})">
                  ${iconSvg('shuffle', 'w-3.5 h-3.5')}
                  <span>Đổi</span>
                </button>
                <button type="button" data-meal-menu="${recipe.id}" data-meal-slot="${escapeHtml(slot.label)}" data-meal-scale="${slotScale}" class="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 flex items-center justify-center transition" aria-label="Tùy chọn món ăn" title="Mẹo muối/dầu, Yêu thích, Ẩn món">
                  ${iconSvg('more-horizontal', 'w-4 h-4')}
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      // Include Ad-hoc Extra Food / Drink Logs for this day
      const activeDateForLogs = getActiveLogDate();
      const dayExtras = (state.extraLogs && (state.extraLogs[activeDateForLogs] || state.extraLogs[state.selectedDay])) || [];
      let extraKcalSum = 0, extraSugarSum = 0;
      dayExtras.forEach(ex => {
        extraKcalSum += ex.kcal;
        extraSugarSum += ex.addedSugar || 0;
        completedKcal += ex.kcal;
        dayCostVnd += ex.costVnd || 0;
        if (ex.ingId && INGREDIENTS[ex.ingId]) {
          const fEx = (ex.grams || 0) / 100;
          const ingEx = INGREDIENTS[ex.ingId];
          NUTRIENT_GUIDE.forEach(n => {
            day26Planned[n.id] = (day26Planned[n.id] || 0) + getIngMetricValue(ingEx, n.metricKey) * fEx;
          });
        }
        diet.microFocus.forEach(mf => {
          const val = (ex.micro && ex.micro[mf.key]) || 0;
          microConsumed[mf.key] += val;
        });
      });

      const extraSel = document.getElementById('extraIngSelect');
      if (extraSel && !extraSel.options.length) {
        const sortedIngs = Object.entries(INGREDIENTS).sort((a, b) => {
          if (a[1].cat === 'Đồ uống & Calo ẩn' && b[1].cat !== 'Đồ uống & Calo ẩn') return -1;
          if (b[1].cat === 'Đồ uống & Calo ẩn' && a[1].cat !== 'Đồ uống & Calo ẩn') return 1;
          return a[1].name.localeCompare(b[1].name, 'vi');
        });
        sortedIngs.forEach(([id, obj]) => {
          const opt = document.createElement('option');
          opt.value = id;
          opt.textContent = `[${obj.cat}] ${obj.name} (${obj.per100g.kcal} kcal/100g)`;
          extraSel.appendChild(opt);
        });
      }
      const extraBadge = document.getElementById('extraLogSummaryBadge');
      if (extraBadge) {
        extraBadge.textContent = extraKcalSum > 0 ? `+${extraKcalSum} kcal • +${extraSugarSum.toFixed(1)}g đường` : '+0 kcal phát sinh';
      }
      const extraSub = document.getElementById('extraLogTriggerSub');
      if (extraSub) {
        extraSub.textContent = dayExtras.length
          ? `${dayExtras.length} mục đã ghi • +${extraKcalSum} kcal • +${extraSugarSum.toFixed(1)}g đường`
          : 'Cà phê, trà sữa, ăn vặt ngoài thực đơn...';
      }
      const extraListEl = document.getElementById('extraLogList');
      if (extraListEl) {
        extraListEl.innerHTML = dayExtras.length ? dayExtras.map(ex => `
          <div class="flex items-center justify-between gap-2 rounded-xl bg-amber-50/70 border border-amber-200 px-3 py-2 text-xs">
            <div>
              <span class="font-bold text-slate-900">${escapeHtml(ex.name)}</span>
              <span class="text-slate-500"> (${ex.grams}g/ml)</span>
              <span class="block text-[11px] text-amber-900">+${ex.kcal} kcal • Đường thêm ${ex.addedSugar}g • Natri ${ex.micro.sodium}mg • ${formatVnd(ex.costVnd)}</span>
            </div>
            <button type="button" data-del-extra="${ex.id}" class="text-rose-600 hover:text-rose-800 font-bold px-2 py-1 rounded hover:bg-rose-50">×</button>
          </div>
        `).join('') : '<p class="text-[11px] text-slate-400 italic">Chưa ghi nhận đồ uống hay món phát sinh nào trong ngày này.</p>';
        extraListEl.querySelectorAll('[data-del-extra]').forEach(btn => btn.addEventListener('click', () => {
          const delDate = getActiveLogDate();
          if (state.extraLogs && state.extraLogs[delDate]) state.extraLogs[delDate] = state.extraLogs[delDate].filter(x => x.id !== btn.dataset.delExtra);
          else if (state.extraLogs && state.extraLogs[state.selectedDay]) state.extraLogs[state.selectedDay] = state.extraLogs[state.selectedDay].filter(x => x.id !== btn.dataset.delExtra);
          saveState(); renderMeals(); showToast('Đã xóa mục phát sinh.');
        }));
      }

      const denom = plannedKcal > 0 ? plannedKcal : m.targetKcal;
      const pct = denom > 0 ? Math.min(100, Math.round((completedKcal / denom) * 100)) : 0;
      document.getElementById('mealProgressText').textContent = `${completedKcal.toLocaleString('vi-VN')} / ${plannedKcal.toLocaleString('vi-VN')} kcal (${pct}%)`;
      document.getElementById('mealProgressBar').style.width = `${pct}%`;
      const ringEl = document.getElementById('mealProgressRing');
      if (ringEl) ringEl.setAttribute('stroke-dashoffset', String((144.5 * (1 - pct / 100)).toFixed(1)));
      const ringPct = document.getElementById('mealRingPct');
      if (ringPct) ringPct.textContent = `${pct}%`;
      // Water Tracker
      const targetWaterMl = Math.round((state.profile.weight || 68) * 35 / 50) * 50;
      if (!state.dailyConsumedKcal) state.dailyConsumedKcal = {};
      state.dailyConsumedKcal[getActiveLogDate()] = completedKcal;
      const syncHint = document.getElementById('syncKcalHint');
      if (syncHint) syncHint.textContent = completedKcal > 0 ? `Đã nạp ${completedKcal.toLocaleString('vi-VN')} kcal (${getActiveLogDate()})` : 'Tick các bữa đã ăn để đồng bộ sang Adaptive TDEE';
      const curWaterMl = (state.waterLogs && (state.waterLogs[getActiveLogDate()] ?? state.waterLogs[state.selectedDay])) || 0;
      const wPct = Math.min(100, Math.round((curWaterMl / Math.max(500, targetWaterMl)) * 100));
      const wTxt = document.getElementById('waterProgressText');
      if (wTxt) wTxt.textContent = `${(curWaterMl / 1000).toFixed(2).replace(/\.00$/, '')} / ${(targetWaterMl / 1000).toFixed(1)}L`;
      const wBar = document.getElementById('waterProgressBar');
      if (wBar) wBar.style.width = `${wPct}%`;

      // Collapsible Filters & Mobile Sub-tab visibility
      const fPanel = document.getElementById('mealFiltersCollapsible');
      if (fPanel) fPanel.classList.toggle('hidden', !state.mealFiltersOpen);
      const activeFiltersCount = [state.mealRegionFilter !== 'all', state.mealSourceFilter !== 'all', state.profile.budget !== 'all', (state.profile.allergens || []).length > 0].filter(Boolean).length;
      const fLabel = document.getElementById('mealFiltersSummaryLabel');
      if (fLabel) fLabel.textContent = activeFiltersCount > 0 ? `Bộ lọc (${activeFiltersCount} đang bật)` : 'Bộ lọc (Miền • Quán • Giá • Dị ứng)';

      const isMobile = window.innerWidth < 768;
      const pane = state.mobileMealPane || 'meals';
      document.querySelectorAll('.mobile-pane-btn').forEach(btn => {
        const on = btn.dataset.mobileMealPane === pane;
        btn.className = `mobile-pane-btn py-2 rounded-lg text-xs font-bold transition ${on ? 'bg-brand-600 text-white' : 'text-slate-700'}`;
      });
      const mealsCol = document.getElementById('mealsPaneCol');
      const grocCol = document.getElementById('groceryPaneCol');
      const ctrlCard = document.getElementById('mealControlsCard');
      const iosStrip = document.getElementById('iosTodayStrip');
      if (mealsCol && grocCol) {
        mealsCol.classList.toggle('hidden', isMobile && pane !== 'meals');
        grocCol.classList.toggle('hidden', isMobile && pane !== 'grocery');
      }
      if (isMobile) {
        if (iosStrip) iosStrip.classList.toggle('hidden', pane !== 'meals');
        if (ctrlCard) ctrlCard.classList.toggle('hidden', pane !== 'meals' || !state.iosControlsOpen);
      } else {
        if (ctrlCard) ctrlCard.classList.remove('hidden');
      }
      const dLbl = document.getElementById('iosStripDateLabel');
      if (dLbl) dLbl.textContent = getActiveLogDate() === getTodayStr() ? `Hôm nay (${dayObj.short})` : `${getActiveLogDate().slice(5).split('-').reverse().join('/')} (${dayObj.short})`;
      const dPill = document.getElementById('iosStripDietPill');
      if (dPill) dPill.textContent = diet.shortName;
      const kSub = document.getElementById('iosStripKcalSub');
      if (kSub) {
        kSub.textContent = Math.abs(plannedKcal - m.targetKcal) >= 2
          ? `Đã ăn (Đích ${m.targetKcal.toLocaleString('vi-VN')})`
          : 'Calo đã ăn';
      }
      const kTxt = document.getElementById('iosStripKcalText');
      if (kTxt) kTxt.textContent = `${completedKcal.toLocaleString('vi-VN')} / ${plannedKcal.toLocaleString('vi-VN')} kcal`;
      const kBar = document.getElementById('iosStripKcalBar');
      if (kBar) kBar.style.width = `${pct}%`;
      const qWater = document.getElementById('btnIosQuickWater');
      if (qWater) qWater.textContent = `💧 ${(curWaterMl / 1000).toFixed(1)}/${(targetWaterMl / 1000).toFixed(1)}L +`;
      const tglCtrl = document.getElementById('btnIosToggleControls');
      if (tglCtrl) tglCtrl.textContent = state.iosControlsOpen ? 'Thu gọn ▴' : 'Đổi ngày / Lọc ▾';

      document.getElementById('mealDayCost').textContent = formatVnd(dayCostVnd);
      document.getElementById('mealWeekCost').textContent = `${formatVnd(weekStats.totalCost)} (~${formatVnd(weekStats.totalCost / 14)}/ngày)`;

      const microHtml = diet.microFocus.map(mf => {
        const consumed = +microConsumed[mf.key].toFixed(1);
        const planned = +microPlanned[mf.key].toFixed(1);
        const ratio = mf.target > 0 ? Math.min(100, Math.round((consumed / mf.target) * 100)) : 0;
        const isOverLimit = mf.mode === 'max' && consumed > mf.target;
        const barColor = isOverLimit ? 'bg-rose-500' : mf.mode === 'max' ? 'bg-amber-500' : 'bg-emerald-500';
        const statusText = mf.mode === 'max' ? (isOverLimit ? 'Vượt trần!' : `Trần ${mf.target.toLocaleString('vi-VN')}${mf.unit}`) : `Mục tiêu ${mf.target.toLocaleString('vi-VN')}${mf.unit}`;
        return `<div class="rounded-xl border border-slate-200 p-3 space-y-1.5 bg-slate-50/60"><div class="flex items-center justify-between text-xs"><span class="font-bold text-slate-800">${mf.label}</span><span class="text-[11px] font-semibold ${isOverLimit ? 'text-rose-600' : 'text-slate-500'}">${statusText}</span></div><div class="text-sm font-bold text-slate-900">${consumed.toLocaleString('vi-VN')} <span class="text-xs font-normal text-slate-500">/ ngày ${planned.toLocaleString('vi-VN')} ${mf.unit}</span></div><div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full ${barColor} rounded-full transition-all" style="width: ${ratio}%"></div></div></div>`;
      }).join('');
      const microEl = document.getElementById('mealMicroTracker');
      if (microEl) microEl.innerHTML = microHtml;
      const mobMicroEl = document.getElementById('mobileSheetMicroWrap');
      if (mobMicroEl) mobMicroEl.innerHTML = microHtml;

      // V17 Package 1: 26-Nutrient Daily Audit & Smart Gap-Fill Advisor
      const auditWrap = document.getElementById('meal26AuditWrap');
      if (auditWrap) {
        const auditItems = NUTRIENT_GUIDE.map(n => {
          const val = day26Planned[n.id] || 0;
          const rda = n.rdaFn(state.profile);
          const pct = rda.target > 0 ? Math.round((val / rda.target) * 100) : 0;
          const isMax = n.mode === 'max' || (diet.id === 'keto' && n.id === 'carb');
          const status = isMax ? (pct > 100 ? 'over' : 'ok') : (pct < 75 ? 'low' : 'ok');
          return { n, val, rda, pct, isMax, status };
        });
        const okCount = auditItems.filter(x => x.status === 'ok').length;
        const lowItems = auditItems.filter(x => x.status === 'low').sort((a, b) => a.pct - b.pct);
        const overItems = auditItems.filter(x => x.status === 'over').sort((a, b) => b.pct - a.pct);

        const isIngredientAllowedForDiet = (id, o, dId) => {
          const isMeat = /^(chicken|duck|pork|beef|gio_|cha_lua|bacon|ham|ribs|liver)/.test(id);
          const isSeafood = (o.allergens || []).includes('seafood') || /^(salmon|mackerel|scad|sardine|tuna|snakehead|tilapia|basa|carp|goby|anchovy|shrimp|river_shrimp|squid|octopus|clam|hard_clam|field_crab|cobia|oyster|fish|mam_)/.test(id);
          const isEggDairy = (o.allergens || []).includes('egg') || (o.allergens || []).includes('dairy') || id === 'pure_honey';
          if (dId === 'vegan' && (isMeat || isSeafood || isEggDairy)) return false;
          if (dId === 'lacto-ovo' && (isMeat || isSeafood)) return false;
          if (dId === 'pescatarian' && isMeat) return false;
          if (dId === 'low-fodmap' && o.fodmap === 'high') return false;
          if (dId === 'keto') {
            const uG = (o.vnUnit && o.vnUnit.grams) || 100;
            const unitNetCarb = Math.max(0, (o.per100g.carb || 0) - (o.per100g.fiber || 0)) * (uG / 100);
            if (unitNetCarb > 6) return false;
          }
          if (dId === 'low-gi' && (o.gi || 0) > 55) return false;
          return true;
        };

        const pickBestFoodFor = (n) => {
          const cands = Object.entries(INGREDIENTS)
            .filter(([, o]) => o.cat !== 'Món ăn hàng quán' && o.cat !== 'Đồ uống & Calo ẩn')
            .filter(([, o]) => !state.profile.allergens.length || !o.allergens.some(a => state.profile.allergens.includes(a)))
            .filter(([id, o]) => isIngredientAllowedForDiet(id, o, diet.id))
            .map(([id, o]) => {
              const uG = o.vnUnit.grams || 100;
              const perUnit = getIngMetricValue(o, n.metricKey) * (uG / 100);
              return { id, o, perUnit };
            })
            .filter(x => x.perUnit > 0)
            .sort((a, b) => b.perUnit - a.perUnit);
          return cands[0] || null;
        };

        const gapSuggestions = lowItems.slice(0, 3).map(item => {
          const best = pickBestFoodFor(item.n);
          if (!best) return '';
          const dec = (item.n.id === 'vitB1' || item.n.id === 'vitB6') ? 2 : (best.perUnit < 10 ? 1 : 0);
          return `<li class="text-xs text-slate-700"><strong class="text-amber-800">${item.n.name.split(' (')[0]} (${item.pct}%):</strong> Gợi ý thêm <strong>${best.o.vnUnit.label} ${best.o.name}</strong> (+${+best.perUnit.toFixed(dec)} ${item.n.unit})</li>`;
        }).filter(Boolean).join('');

        const dailyEval = analyzeDailyPlanProsCons(diet, plannedKcal, m.targetKcal, day26Planned, auditItems, dayCostVnd, getMealSlotsForDiet(diet.id).length);
        const daBadge = document.getElementById('dailyAuditBadge');
        if (daBadge) daBadge.textContent = `Đạt ${okCount}/26 chất`;
        const miniOk = document.getElementById('miniAuditOk');
        if (miniOk) miniOk.textContent = `${okCount}/26`;
        const miniNa = document.getElementById('miniAuditNa');
        if (miniNa) miniNa.textContent = `${Math.round(day26Planned.sodium || 0).toLocaleString('vi-VN')}mg`;
        const miniFib = document.getElementById('miniAuditFiber');
        if (miniFib) miniFib.textContent = `${Math.round(day26Planned.fiber || 0)}g`;
        const miniCost = document.getElementById('miniAuditCost');
        if (miniCost) miniCost.textContent = `${Math.round(dayCostVnd / 1000)}k`;
        const deskChips = document.getElementById('desktopAuditChips');
        if (deskChips) {
          deskChips.innerHTML = `<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">✓ Đạt ${okCount}/26</span>${lowItems.length ? `<span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800">↓ Thiếu ${lowItems.length}</span>` : ''}${overItems.length ? `<span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700">↑ Vượt trần ${overItems.length}</span>` : ''}`;
        }
        const daSub = document.getElementById('dailyAuditSheetSub');
        if (daSub) daSub.textContent = `${diet.shortName} • ${dayObj.label} • Chi phí ${formatVnd(dayCostVnd)} (14 ngày: ${formatVnd(weekStats.totalCost)})`;

        auditWrap.innerHTML = `
          <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold text-slate-900">⚖️ Đánh giá nhanh Ưu – Nhược điểm thực đơn hôm nay (${diet.shortName})</span>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">Tự cập nhật</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              <div class="rounded-xl bg-emerald-50/80 border border-emerald-200 p-3 space-y-1">
                <p class="text-[11px] font-bold text-emerald-800">✓ Điểm mạnh của ngày này</p>
                <ul class="list-disc pl-4 space-y-1 text-emerald-950">${dailyEval.pros.map(p => `<li>${p}</li>`).join('')}</ul>
              </div>
              <div class="rounded-xl bg-amber-50/80 border border-amber-200 p-3 space-y-1">
                <p class="text-[11px] font-bold text-amber-900">⚠️ Hạn chế &amp; Cách tối ưu ngay</p>
                <ul class="list-disc pl-4 space-y-1 text-amber-950">${dailyEval.cons.map(c => `<li>${c}</li>`).join('')}</ul>
              </div>
            </div>
          </div>
          <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 py-1">
              <span class="text-xs font-bold text-slate-800">🔬 Kiểm toán trọn bộ 26 dưỡng chất cả ngày</span>
              <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">✓ Đạt ${okCount}/26</span>
                ${lowItems.length ? `<span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800">↓ Thiếu ${lowItems.length}</span>` : ''}
                ${overItems.length ? `<span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700">↑ Vượt trần ${overItems.length}</span>` : ''}
              </div>
            </div>
            ${(gapSuggestions || overItems.length) ? `
              <div class="rounded-xl bg-amber-50/70 border border-amber-200 p-3 space-y-1.5">
                <p class="text-xs font-bold text-amber-900">💡 Gợi ý cân bằng nhanh cho ngày này</p>
                ${gapSuggestions ? `<ul class="list-disc pl-4 space-y-1">${gapSuggestions}</ul>` : ''}
                ${overItems.length ? `<p class="text-xs text-rose-700 pt-1"><strong>⚠️ Cần tiết chế:</strong> ${overItems.map(x => `${x.n.name.split(' (')[0]} (${x.pct}% trần)`).join(', ')} — thử đổi 1 món hoặc giảm nước chấm/dầu mỡ.</p>` : ''}
              </div>
            ` : '<p class="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 font-medium">✓ Thực đơn ngày này đạt cân bằng rất tốt trên cả 26 dưỡng chất!</p>'}
            ${[
              { key: 'macro', title: 'Đa lượng & Béo (7)' },
              { key: 'vitamin', title: 'Vitamin & Hoạt chất (10)' },
              { key: 'mineral', title: 'Khoáng chất (9)' }
            ].map(sec => `
              <div class="space-y-1.5">
                <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">${sec.title}</p>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  ${auditItems.filter(x => x.n.group === sec.key).map(({ n, val, rda, pct, isMax, status }) => {
                    const dec = (n.id === 'vitB1' || n.id === 'vitB6') ? 2 : (val < 10 ? 1 : 0);
                    const barCls = status === 'over' ? 'bg-rose-500' : status === 'low' ? 'bg-amber-400' : 'bg-emerald-500';
                    const txtCls = status === 'over' ? 'text-rose-600' : status === 'low' ? 'text-amber-700' : 'text-emerald-700';
                    return `
                      <div class="rounded-xl border border-slate-200 bg-white p-2 space-y-1">
                        <div class="flex items-center justify-between gap-1">
                          <span class="text-[11px] font-bold text-slate-700 truncate">${n.name.split(' (')[0]}</span>
                          <span class="text-[10px] font-bold ${txtCls} tabular-nums">${pct}%</span>
                        </div>
                        <p class="text-xs font-bold text-slate-900 tabular-nums">${+val.toFixed(dec)} <span class="text-[10px] font-normal text-slate-400">/ ${rda.target}${n.unit}</span></p>
                        <div class="w-full h-1 bg-slate-100 rounded-full overflow-hidden"><div class="h-full ${barCls}" style="width:${Math.min(100, pct)}%"></div></div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
          <details class="group pt-3 border-t border-slate-200">
            <summary class="flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none list-none py-1">
              <span class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <span>🧭 Cẩm nang xử lý 5 tình huống thực tế (Tiệc • Văn phòng • Thèm ngọt • Công tác • Chững cân)</span>
                <span class="text-[10px] text-slate-400 group-open:rotate-180 transition-transform">▾</span>
              </span>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">Mẹo giữ nhịp</span>
            </summary>
            <div class="mt-2.5 grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${VN_SURVIVAL_GUIDE.map((sg, idx) => `
                <div class="rounded-xl border border-slate-200 bg-white p-3 space-y-1 text-xs ${idx === VN_SURVIVAL_GUIDE.length - 1 && VN_SURVIVAL_GUIDE.length % 2 === 1 ? 'md:col-span-2' : ''}">
                  <p class="font-bold text-slate-900">${sg.icon} ${sg.title}</p>
                  <p class="text-slate-600 leading-relaxed">${sg.strategy}</p>
                </div>
              `).join('')}
            </div>
          </details>
        `;
      }

      container.querySelectorAll('[data-check-meal]').forEach(btn => btn.addEventListener('click', () => {
        const nextVal = btn.dataset.checkedNow !== '1';
        state.checkedMeals[btn.dataset.checkMeal] = nextVal;
        if (btn.dataset.legacyCheck && !nextVal) delete state.checkedMeals[btn.dataset.legacyCheck];
        btn.dataset.checkedNow = nextVal ? '1' : '0';
        btn.className = `w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 text-base font-bold transition ${nextVal ? 'bg-brand-600 border-brand-600 text-white shadow-sm' : 'border-slate-300 bg-white hover:border-brand-500 text-transparent'}`;
        const card = btn.closest('[data-meal-card]');
        if (card) {
          card.classList.toggle('border-brand-500', nextVal);
          card.classList.toggle('bg-brand-50/30', nextVal);
          card.classList.toggle('border-slate-200', !nextVal);
          const titleEl = card.querySelector('[data-meal-title]');
          if (titleEl) {
            titleEl.classList.toggle('line-through', nextVal);
            titleEl.classList.toggle('text-slate-500', nextVal);
            titleEl.classList.toggle('text-slate-900', !nextVal);
          }
        }
        updateMealProgressAndMicrosDom();
        saveState();
      }));
      container.querySelectorAll('[data-open-recipe]').forEach(btn => btn.addEventListener('click', () => openRecipeModal(btn.dataset.openRecipe, Number(btn.dataset.recipeScale || 1))));
      container.querySelectorAll('[data-meal-menu]').forEach(btn => btn.addEventListener('click', () => {
        const recId = btn.dataset.mealMenu;
        const slotLbl = btn.dataset.mealSlot || 'Món ăn';
        const mealScale = Number(btn.dataset.mealScale || 1);
        const rec = ENRICHED_RECIPES.find(x => x.id === recId);
        const sheet = document.getElementById('mealActionSheet');
        if (!rec || !sheet) return;
        const isFav = (state.favoriteRecipes || []).includes(recId);
        document.getElementById('mealActSlot').textContent = slotLbl;
        document.getElementById('mealActTitle').textContent = rec.title;
        const mBody = document.getElementById('mealActionBody');
        mBody.innerHTML = `
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1.5">
            <p class="text-[11px] font-bold text-emerald-700">🧂 Mẹo giảm muối: <span class="font-normal text-slate-700">${rec.healthTips.lowSalt}</span></p>
            <p class="text-[11px] font-bold text-amber-700">🛢️ Mẹo giảm dầu: <span class="font-normal text-slate-700">${rec.healthTips.lowOil}</span></p>
          </div>
          <div class="grid grid-cols-1 gap-2">
            <button type="button" id="btnActOpenRecipe" class="w-full py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition">🍳 Mở Chi tiết công thức &amp; 26 chất</button>
            <button type="button" id="btnActFav" class="w-full py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 text-xs font-bold ${isFav ? 'text-rose-600' : 'text-slate-700'} transition">${isFav ? '💔 Bỏ đánh dấu yêu thích' : '♥ Đánh dấu yêu thích (ưu tiên hiện đầu)'}</button>
            <button type="button" id="btnActHide" class="w-full py-2.5 px-4 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition">🙈 Ẩn món này khỏi thực đơn 14 ngày</button>
          </div>
        `;
        const closeAct = () => { sheet.classList.add('hidden'); syncBodyScrollLock(); };
        mBody.querySelector('#btnActOpenRecipe').addEventListener('click', () => { closeAct(); openRecipeModal(recId, mealScale); });
        mBody.querySelector('#btnActFav').addEventListener('click', () => {
          const set = new Set(Array.isArray(state.favoriteRecipes) ? state.favoriteRecipes : []);
          if (set.has(recId)) { set.delete(recId); showToast('Đã bỏ yêu thích món này.'); }
          else { set.add(recId); showToast('Đã đánh dấu món yêu thích.'); }
          state.favoriteRecipes = Array.from(set);
          closeAct(); saveState(); renderMeals();
        });
        mBody.querySelector('#btnActHide').addEventListener('click', () => {
          const set = new Set(Array.isArray(state.hiddenRecipes) ? state.hiddenRecipes : []);
          set.add(recId);
          state.hiddenRecipes = Array.from(set);
          closeAct(); saveState(); renderMeals();
          showToast('Đã ẩn món này (có thể hiện lại trong Hồ sơ & Cài đặt).');
        });
        sheet.classList.remove('hidden');
        syncBodyScrollLock();
      }));
      // Conflict Detector Banner (Diet vs Allergens)
      const cBanner = document.getElementById('mealConflictBanner');
      if (cBanner) {
        const alg = state.profile.allergens || [];
        let conflictHtml = '';
        if (diet.id === 'pescatarian' && alg.includes('seafood')) {
          conflictHtml = `<span><strong>⚠️ Xung đột chế độ & dị ứng:</strong> Chế độ <strong>Pescatarian</strong> cần cá & hải sản nhưng bạn đang bật lọc dị ứng Hải sản.</span><button type="button" data-quick-diet="lacto-ovo" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0">Đổi sang Chay trứng sữa</button>`;
        } else if (diet.id === 'keto' && alg.includes('egg') && alg.includes('dairy')) {
          conflictHtml = `<span><strong>⚠️ Lưu ý rổ món hẹp:</strong> Keto kết hợp kiêng cả Trứng và Sữa sẽ làm ít món sáng.</span><button type="button" data-quick-diet="low-carb" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0">Chuyển sang Low-Carb linh hoạt</button>`;
        } else if (diet.id === 'vegan' && alg.includes('soy') && alg.includes('peanut')) {
          conflictHtml = `<span><strong>⚠️ Lưu ý đạm thực vật:</strong> Thuần chay kèm dị ứng Đậu nành & Đậu phộng làm giảm nguồn đạm chính (đậu phụ, tempeh).</span><button type="button" data-quick-diet="lacto-ovo" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0">Xem Chay trứng sữa</button>`;
        }
        cBanner.innerHTML = conflictHtml;
        cBanner.classList.toggle('hidden', !conflictHtml);
        cBanner.querySelectorAll('[data-quick-diet]').forEach(b => b.addEventListener('click', () => {
          state.selectedDietId = b.dataset.quickDiet;
          saveState(); updateHeaderSummary(); renderMeals();
          showToast('Đã chuyển sang chế độ ăn phù hợp với danh sách dị ứng!');
        }));
      }

      const unhideLbl = document.getElementById('unhideAllLabel');
      if (unhideLbl) unhideLbl.textContent = `Hiện lại món đã ẩn (${(state.hiddenRecipes || []).length})`;

      container.querySelectorAll('[data-fav-recipe]').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.favRecipe;
        const set = new Set(Array.isArray(state.favoriteRecipes) ? state.favoriteRecipes : []);
        if (set.has(id)) { set.delete(id); showToast('Đã bỏ yêu thích món này.'); }
        else { set.add(id); showToast('Đã đánh dấu món yêu thích (ưu tiên hiện đầu danh sách).'); }
        state.favoriteRecipes = Array.from(set);
        saveState(); renderMeals();
      }));
      container.querySelectorAll('[data-hide-recipe]').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.hideRecipe;
        const set = new Set(Array.isArray(state.hiddenRecipes) ? state.hiddenRecipes : []);
        set.add(id);
        state.hiddenRecipes = Array.from(set);
        saveState(); renderMeals();
        showToast('Đã ẩn món này khỏi thực đơn 14 ngày (có thể hiện lại trong ⚙️ Cài đặt).');
      }));

      container.querySelectorAll('[data-swap-meal]').forEach(btn => btn.addEventListener('click', () => {
        const cur = getSelectedRecipeFor(diet.id, state.selectedDay, btn.dataset.slot);
        if (cur.total <= 1) { showToast('Không còn món khác phù hợp bộ lọc hiện tại.'); return; }
        state.mealSwaps[btn.dataset.swapMeal] = (cur.idx + 1) % cur.total;
        saveState(); renderMeals(); showToast('Đã đổi món và cập nhật lại dự toán chi phí.');
      }));

      // Grocery List & Cost Breakdown
      document.querySelectorAll('[data-grocery-scope]').forEach(btn => btn.classList.toggle('active', btn.dataset.groceryScope === state.groceryScope));
      const gData = state.groceryScope === 'fortnight' ? weekStats : aggregateGroceriesV4(diet.id, state.groceryScope, state.selectedDay);
      const customGrocAll = Array.isArray(state.customGroceryItems) ? state.customGroceryItems : [];
      const customGrocTotal = customGrocAll.reduce((s, x) => s + (Number(x.price) || 0), 0);
      const customGrocRemain = customGrocAll.filter(x => !x.done).reduce((s, x) => s + (Number(x.price) || 0), 0);
      document.getElementById('groceryTotalCost').textContent = formatVnd(gData.totalCost + customGrocTotal);
      document.getElementById('groceryCostBreakdown').innerHTML = CAT_ORDER.filter(c => gData.catTotals[c] > 0).map(c => `<div class="flex justify-between"><span>${c}</span><span class="font-semibold text-slate-800">${formatVnd(gData.catTotals[c])}</span></div>`).join('');
      const hhLabel = (state.householdSize || 1) > 1 ? ` • ${state.householdSize} người ăn` : '';
      const prep3List = getPrep3Days(state.selectedDay);
      const prep3RangeText = `${prep3List[0].short}–${prep3List[prep3List.length - 1].short}`;
      const prepBox = document.getElementById('mealPrepGuideBox');
      if (prepBox) {
        prepBox.classList.toggle('hidden', state.groceryScope !== 'prep3');
        if (state.groceryScope === 'prep3') {
          document.getElementById('mealPrepDaysBadge').textContent = `${prep3RangeText}${hhLabel}`;
          const proteins = (gData.grouped['Thịt, cá & Đạm'] || []).slice(0, 3).map(x => x.name).join(', ') || 'đạm chính';
          document.getElementById('mealPrepTipsText').textContent = `Nấu 1 mẻ cho ${prep3List.map(d => d.label).join(' → ')}: ướp & áp chảo/hấp trước ${proteins}, chia hộp thủy tinh (ngăn mát dùng 3 ngày). Rau lá rửa sạch để ráo hộp lót giấy ăn để giữ giòn.`;
        }
      }
      document.getElementById('grocerySummaryText').textContent = state.groceryScope === 'fortnight'
        ? `Cộng dồn ${gData.uniqueCount} mục cho 14 ngày (${diet.shortName}${hhLabel}).`
        : (state.groceryScope === 'week'
          ? `Cộng dồn ${gData.uniqueCount} mục cho Tuần ${state.selectedWeek || 1} — 7 ngày (${diet.shortName}${hhLabel}).`
          : (state.groceryScope === 'prep3'
            ? `Cộng dồn ${gData.uniqueCount} mục Meal Prep 3 ngày (${prep3RangeText} • ${diet.shortName}${hhLabel}).`
            : `Cộng dồn ${gData.uniqueCount} mục cho ${dayObj.label} (${diet.shortName}${hhLabel}).`));

      const allGroceryItems = CAT_ORDER.flatMap(c => gData.grouped[c] || []);
      _activeMealsSnapshot = {
        diet,
        dayKey: state.selectedDay,
        dayObj,
        activeDate,
        m,
        plannedKcal,
        slots: snapshotSlots,
        dayExtras,
        microPlanned,
        allGroceryItems
      };
      updateGroceryProgressSummary();
      const groceryEl = document.getElementById('groceryList');
      groceryEl.innerHTML = CAT_ORDER.filter(c => gData.grouped[c] && gData.grouped[c].length).map(cat => `
        <div data-groc-cat="${cat}" class="space-y-1.5">
          <h4 class="text-[11px] font-bold uppercase tracking-wider text-slate-500">${cat}</h4>
          <ul class="space-y-1">
            ${gData.grouped[cat].map(item => {
              const gKey = getGroceryCheckKey(state.groceryScope, diet.id, item.ingId, state.selectedDay, state.selectedWeek);
              const done = !!state.checkedGroceries[gKey];
              return `<li><label class="flex items-start justify-between gap-2 cursor-pointer select-none py-1.5 px-2 rounded-lg hover:bg-slate-50"><span class="flex items-start gap-2 min-w-0"><input type="checkbox" data-grocery-key="${gKey}" ${done ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500 shrink-0" /><span class="min-w-0"><span data-g-name class="block text-xs sm:text-sm font-medium ${done ? 'line-through text-slate-400' : 'text-slate-800'}">${item.name}</span><span class="block text-[11px] text-slate-400">${formatGramsAndVn(item.ingObj, item.grams)}${item.ingObj.yieldFactor && item.ingObj.yieldFactor !== 1 ? ` • <strong class="text-slate-600">Mua sống ~${Math.round(item.grams / item.ingObj.yieldFactor)}g</strong>` : ''}</span></span></span><span data-g-cost class="text-xs font-bold shrink-0 ${done ? 'text-slate-400' : 'text-brand-700'}">${formatVnd(item.costVnd)}</span></label></li>`;
            }).join('')}
          </ul>
        </div>
      `).join('');
      applyGroceryHideBoughtFilter();
      groceryEl.querySelectorAll('[data-grocery-key]').forEach(cb => cb.addEventListener('change', () => {
        state.checkedGroceries[cb.dataset.groceryKey] = cb.checked;
        const lbl = cb.closest('label');
        if (lbl) {
          const nm = lbl.querySelector('[data-g-name]');
          const cs = lbl.querySelector('[data-g-cost]');
          if (nm) { nm.classList.toggle('line-through', cb.checked); nm.classList.toggle('text-slate-400', cb.checked); nm.classList.toggle('text-slate-800', !cb.checked); }
          if (cs) { cs.classList.toggle('text-slate-400', cb.checked); cs.classList.toggle('text-brand-700', !cb.checked); }
        }
        updateGroceryProgressSummary();
        applyGroceryHideBoughtFilter();
        saveState();
      }));

      // V28: Custom extra grocery items list
      const cgList = document.getElementById('customGroceryList');
      const customItems = Array.isArray(state.customGroceryItems) ? state.customGroceryItems : [];
      if (cgList) {
        cgList.innerHTML = customItems.length
          ? customItems.map(it => `<div class="flex items-center justify-between gap-2 py-1 px-2 rounded-lg hover:bg-slate-50 text-xs"><label class="flex items-center gap-2 cursor-pointer min-w-0"><input type="checkbox" data-cg-check="${it.id}" ${it.done ? 'checked' : ''} class="w-4 h-4 rounded border-slate-300 text-brand-600" /><span data-cg-name class="truncate ${it.done ? 'line-through text-slate-400' : 'text-slate-800 font-medium'}">${escapeHtml(it.name)}</span></label><div class="flex items-center gap-1.5 shrink-0">${it.price > 0 ? `<span class="text-[11px] font-bold text-brand-700">${formatVnd(it.price)}</span>` : ''}<button type="button" data-cg-del="${it.id}" class="text-rose-500 hover:text-rose-700 font-bold px-1">×</button></div></div>`).join('')
          : '<p class="text-[11px] text-slate-400 italic">Chưa có mục mua thêm.</p>';
        cgList.querySelectorAll('[data-cg-check]').forEach(cb => cb.addEventListener('change', () => {
          const item = (state.customGroceryItems || []).find(x => x.id === cb.dataset.cgCheck);
          if (item) {
            item.done = cb.checked;
            const row = cb.closest('label');
            const nm = row && row.querySelector('[data-cg-name]');
            if (nm) { nm.classList.toggle('line-through', cb.checked); nm.classList.toggle('text-slate-400', cb.checked); nm.classList.toggle('text-slate-800', !cb.checked); }
            updateGroceryProgressSummary();
            saveState();
          }
        }));
        cgList.querySelectorAll('[data-cg-del]').forEach(btn => btn.addEventListener('click', () => {
          state.customGroceryItems = (state.customGroceryItems || []).filter(x => x.id !== btn.dataset.cgDel);
          saveState(); renderMeals();
        }));
      }

      // V28: Live IF 16:8 Countdown Timer
      if (window._ifTimerId) { clearInterval(window._ifTimerId); window._ifTimerId = null; }
      const ifSel = document.getElementById('ifWindowSelect');
      if (ifSel) {
        ifSel.addEventListener('change', e => { state.ifWindowStart = e.target.value; saveState(); renderMeals(); });
      }
      if (diet.id === 'if-16-8') {
        const updateIfClock = () => {
          const clockEl = document.getElementById('ifCountdownClock');
          const statusEl = document.getElementById('ifTimerStatus');
          const barEl = document.getElementById('ifWindowBar');
          if (!clockEl || !statusEl) return;
          const now = new Date();
          const curSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
          const [sh, sm] = (state.ifWindowStart || '11:30').split(':').map(Number);
          const startSec = sh * 3600 + sm * 60;
          const endSec = startSec + 8 * 3600;
          const inEat = curSec >= startSec && curSec < endSec;
          let remSec, pct;
          if (inEat) {
            remSec = endSec - curSec;
            pct = Math.round(((curSec - startSec) / (8 * 3600)) * 100);
            statusEl.textContent = `🍽️ Đang trong KHUNG ĂN 8h — Còn lại trước khi đóng bếp`;
          } else {
            remSec = curSec < startSec ? (startSec - curSec) : (86400 - curSec + startSec);
            pct = Math.round((((16 * 3600) - remSec) / (16 * 3600)) * 100);
            statusEl.textContent = `⏱️ Đang trong KHUNG NHỊN 16h — Còn lại đến bữa mở ăn (${state.ifWindowStart || '11:30'})`;
          }
          const hh = String(Math.floor(remSec / 3600)).padStart(2, '0');
          const mm = String(Math.floor((remSec % 3600) / 60)).padStart(2, '0');
          const ss = String(remSec % 60).padStart(2, '0');
          clockEl.textContent = `${hh}:${mm}:${ss}`;
          if (barEl) barEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        };
        updateIfClock();
        window._ifTimerId = setInterval(updateIfClock, 1000);
      }
    }

    function renderProgress() {
      const m = calcMetrics();
      // Weekly Nutrition Insights (7 days of selectedWeek)
      const diet = getDiet(state.selectedDietId);
      const wk = state.selectedWeek || 1;
      const weekDays = DAYS.filter(d => d.week === wk);
      let sumKcal = 0, sumSodium = 0, sumSugar = 0, sumCost = 0, sumWaterMl = 0, waterHitDays = 0;
      const targetWaterMl = Math.round((state.profile.weight || 68) * 35 / 50) * 50;
      weekDays.forEach(d => {
        const slotScales = getDaySlotScales(diet.id, d.key);
        getMealSlotsForDiet(diet.id).forEach(s => {
          const { recipe: bRec } = getSelectedRecipeFor(diet.id, d.key, s.key);
          if (!bRec) return;
          const r = scaleRecipe(bRec, slotScales[s.key] || 1.0, diet.id);
          sumKcal += r.kcal; sumSodium += r.micro.sodium; sumSugar += r.addedSugar || 0; sumCost += r.costVnd;
        });
        const calKey = getDateForDayKey(d.key);
        ((state.extraLogs && (state.extraLogs[calKey] || state.extraLogs[d.key])) || []).forEach(ex => {
          sumKcal += ex.kcal; sumSodium += (ex.micro && ex.micro.sodium) || 0; sumSugar += ex.addedSugar || 0; sumCost += ex.costVnd || 0;
        });
        const wMl = (state.waterLogs && (state.waterLogs[calKey] ?? state.waterLogs[d.key])) || 0;
        sumWaterMl += wMl;
        if (wMl >= targetWaterMl) waterHitDays++;
      });
      const avgKcal = Math.round(sumKcal / 7);
      const avgNa = Math.round(sumSodium / 7);
      const avgSugar = +(sumSugar / 7).toFixed(1);
      const avgWaterL = +(sumWaterMl / 7000).toFixed(2);
      const wkTitle = document.getElementById('weeklyInsightTitle');
      if (wkTitle) wkTitle.textContent = `Tổng kết dinh dưỡng 7 ngày (Tuần ${wk})`;
      const wkBadge = document.getElementById('weeklyInsightDietBadge');
      if (wkBadge) wkBadge.textContent = diet.shortName;
      const wkGrid = document.getElementById('weeklyInsightsGrid');
      if (wkGrid) {
        wkGrid.innerHTML = `
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <p class="text-[11px] text-slate-500">Calo TB / ngày</p>
            <p class="text-base font-bold text-slate-900 mt-0.5">${avgKcal.toLocaleString('vi-VN')} kcal</p>
            <p class="text-[11px] ${Math.abs(avgKcal - m.targetKcal) <= 120 ? 'text-emerald-700' : 'text-amber-700'}">Mục tiêu ${m.targetKcal.toLocaleString('vi-VN')} kcal</p>
          </div>
          <div class="rounded-xl bg-sky-50 border border-sky-200 p-3">
            <p class="text-[11px] text-sky-800">Nước uống TB</p>
            <p class="text-base font-bold text-sky-900 mt-0.5">${avgWaterL} L/ngày</p>
            <p class="text-[11px] text-sky-700">Đạt mục tiêu: ${waterHitDays}/7 ngày</p>
          </div>
          <div class="rounded-xl bg-amber-50 border border-amber-200 p-3">
            <p class="text-[11px] text-amber-800">Natri & Đường thêm TB</p>
            <p class="text-sm font-bold text-amber-900 mt-0.5">${avgNa.toLocaleString('vi-VN')}mg • ${avgSugar}g</p>
            ${(() => {
              const naCap = diet.id === 'dash' ? 1500 : (diet.id === 'keto' ? 4000 : 2000);
              const sugCap = state.profile.gender === 'male' ? 30 : 25;
              const ok = avgNa <= naCap && avgSugar <= sugCap;
              return `<p class="text-[11px] ${ok ? 'text-emerald-700' : 'text-rose-600'}">${ok ? 'Trong ngưỡng an toàn' : 'Nên giảm muối/đồ ngọt'}</p>`;
            })()}
          </div>
          <div class="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
            <p class="text-[11px] text-emerald-800">Tổng chi thực tế 7 ngày</p>
            <p class="text-base font-bold text-emerald-900 mt-0.5">${formatVnd(sumCost)}</p>
            <p class="text-[11px] text-emerald-700">~${formatVnd(sumCost / 7)} / ngày</p>
          </div>
        `;
      }
      const stats = computeAdaptiveStats();
      document.getElementById('progFormulaTdee').textContent = `${m.formulaTdee.toLocaleString('vi-VN')} kcal`;
      const toggleBtn = document.getElementById('btnToggleAdaptive');
      if (stats.valid) {
        document.getElementById('progLatestWeight').textContent = `${stats.latestWeight.toFixed(1)} kg`;
        const sign = stats.totalDelta > 0 ? '+' : '';
        const deltaEl = document.getElementById('progWeightDelta');
        deltaEl.textContent = `${sign}${stats.totalDelta} kg sau ${stats.totalDays} ngày`;
        const isGoalAligned = (Number(state.profile.goal) || 0) > 0 ? stats.totalDelta >= 0 : stats.totalDelta <= 0;
        deltaEl.className = `text-[11px] font-medium mt-0.5 ${isGoalAligned ? 'text-emerald-700' : 'text-amber-700'}`;
        document.getElementById('progAvg7').textContent = `${stats.latestMa7.toFixed(1)} kg`;
        const rateSign = stats.weeklyRate > 0 ? '+' : '';
        document.getElementById('progTrendRate').textContent = `${rateSign}${stats.weeklyRate} kg/tuần`;
        document.getElementById('progAdaptiveTdee').textContent = `${stats.adaptiveTdee.toLocaleString('vi-VN')} kcal`;
        const diff = stats.adaptiveTdee - m.formulaTdee;
        document.getElementById('adaptiveInsightText').innerHTML = `Dựa trên lượng nạp trung bình <strong>${stats.avgKcal.toLocaleString('vi-VN')} kcal/ngày</strong> và tốc độ thay đổi cân nặng trượt 7 ngày (<strong>${rateSign}${stats.weeklyRate} kg/tuần</strong>), mức tiêu hao thực tế (Adaptive TDEE) ước tính khoảng <strong>${stats.adaptiveTdee.toLocaleString('vi-VN')} kcal/ngày</strong> — ${diff >= 0 ? `cao hơn ${diff}` : `thấp hơn ${Math.abs(diff)}`} kcal so với công thức Mifflin-St Jeor.${stats.isPreliminary ? ' <em>(Ước tính sơ bộ vì chưa đủ 14 ngày ghi nhận — hãy nhập đều 2 tuần để số ổn định nhất.)</em>' : ''}`;
        toggleBtn.disabled = false;
        toggleBtn.textContent = state.useAdaptiveTdee ? 'Đang bật (Tắt)' : 'Áp dụng mức này';
        toggleBtn.className = state.useAdaptiveTdee ? 'mt-2 w-full min-h-[38px] py-2 px-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold transition' : 'mt-2 w-full min-h-[38px] py-2 px-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm transition';
      } else {
        document.getElementById('progLatestWeight').textContent = stats.logs.length ? `${stats.logs[stats.logs.length - 1].weight} kg` : '—';
        document.getElementById('progWeightDelta').textContent = 'Cần tối thiểu 4 ngày dữ liệu';
        document.getElementById('progAvg7').textContent = '—';
        document.getElementById('progTrendRate').textContent = 'Đang thu thập...';
        document.getElementById('progAdaptiveTdee').textContent = 'Chưa đủ dữ liệu';
        document.getElementById('adaptiveInsightText').textContent = 'Hãy ghi ít nhất 4 ngày cân nặng và calo thực nạp để hệ thống tính toán Adaptive TDEE thực tế.';
        toggleBtn.disabled = true;
        toggleBtn.textContent = 'Cần thêm dữ liệu';
        toggleBtn.className = 'mt-2 w-full min-h-[38px] py-2 px-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700/70 dark:text-emerald-300/60 text-xs font-semibold cursor-not-allowed';
      }

      const labels = stats.logs.map(l => l.date.slice(5).replace('-', '/'));
      const ctx = document.getElementById('weightTrendChart').getContext('2d');
      if (weightChart) {
        weightChart.data.labels = labels;
        weightChart.data.datasets[0].data = stats.logs.map(l => l.weight);
        weightChart.data.datasets[1].data = stats.ma7Series;
        weightChart.update();
      } else {
        if (typeof Chart !== 'undefined') weightChart = new Chart(ctx, {
          type: 'line',
          data: {
            labels,
            datasets: [
              { label: 'Cân nặng hằng ngày (kg)', data: stats.logs.map(l => l.weight), borderColor: '#94a3b8', backgroundColor: '#94a3b8', borderDash: [4, 4], borderWidth: 1.5, pointRadius: 3.5, tension: 0.2 },
              { label: 'Trung bình trượt 7 ngày (kg)', data: stats.ma7Series, borderColor: '#059669', backgroundColor: 'rgba(5, 150, 105, 0.1)', borderWidth: 3, pointRadius: 2, fill: true, tension: 0.35 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top', labels: { boxWidth: 12, font: { family: 'Inter', size: 12 } } } }, scales: { y: { ticks: { callback: v => `${v} kg` } } } }
        });
      }

      const dateInput = document.getElementById('logDate');
      const activeLogDate = getActiveLogDate();
      if (!dateInput.value) dateInput.value = activeLogDate;
      const calPrefill = document.getElementById('logCalories');
      const trackedKcal = state.dailyConsumedKcal && state.dailyConsumedKcal[dateInput.value];
      if (calPrefill && trackedKcal > 0 && !calPrefill.value) calPrefill.value = trackedKcal;
      document.getElementById('logCountBadge').textContent = `${stats.logs.length} bản ghi`;
      const isMobProg = window.innerWidth < 768;
      const tbody = document.getElementById('weightLogTableBody');
      const mobList = document.getElementById('weightLogMobileList');
      const rows = stats.logs.map((l, idx) => ({ ...l, ma7: stats.ma7Series[idx] })).reverse();
      if (isMobProg && mobList) {
        if (tbody) tbody.innerHTML = '';
        mobList.innerHTML = !rows.length
          ? '<p class="p-6 text-center text-xs text-slate-400">Chưa có bản ghi nào.</p>'
          : rows.map(row => `
            <div class="px-4 py-3 flex items-center justify-between gap-3">
              <div class="min-w-0 space-y-0.5">
                <div class="flex items-center gap-2 text-xs">
                  <span class="font-bold text-slate-900 tabular-nums">${Number(row.weight).toFixed(1)} kg</span>
                  <span class="text-[11px] font-semibold text-brand-700 bg-brand-50 px-1.5 py-0.5 rounded tabular-nums">TB7: ${Number(row.ma7).toFixed(2)} kg</span>
                </div>
                <p class="text-[11px] text-slate-500 tabular-nums">${row.date} • ${Number(row.calories).toLocaleString('vi-VN')} kcal</p>
              </div>
              <button type="button" data-del-log="${row.date}" class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold shrink-0">Xóa</button>
            </div>
          `).join('');
        mobList.querySelectorAll('[data-del-log]').forEach(btn => btn.addEventListener('click', () => { state.weightLogs = state.weightLogs.filter(x => x.date !== btn.dataset.delLog); if (state.weightLogs.length < 4) state.useAdaptiveTdee = false; saveState(); updateHeaderSummary(); renderProgress(); showToast('Đã xóa bản ghi.'); }));
      } else {
        if (mobList) mobList.innerHTML = '';
        tbody.innerHTML = !rows.length
          ? '<tr><td colspan="5" class="p-6 text-center text-slate-400">Chưa có bản ghi nào.</td></tr>'
          : rows.map(row => `<tr class="hover:bg-slate-50"><td class="p-3 font-medium text-slate-700">${row.date}</td><td class="p-3 font-bold text-slate-900">${Number(row.weight).toFixed(1)} kg</td><td class="p-3 font-semibold text-brand-700">${Number(row.ma7).toFixed(2)} kg</td><td class="p-3 text-slate-700">${Number(row.calories).toLocaleString('vi-VN')} kcal</td><td class="p-3 text-right"><button type="button" data-del-log="${row.date}" class="text-rose-600 hover:text-rose-800 text-xs font-semibold px-2 py-1 rounded hover:bg-rose-50">Xóa</button></td></tr>`).join('');
        tbody.querySelectorAll('[data-del-log]').forEach(btn => btn.addEventListener('click', () => { state.weightLogs = state.weightLogs.filter(x => x.date !== btn.dataset.delLog); if (state.weightLogs.length < 4) state.useAdaptiveTdee = false; saveState(); updateHeaderSummary(); renderProgress(); showToast('Đã xóa bản ghi.'); }));
      }
    }

    function renderDatabase() {
      const ingList = Object.entries(INGREDIENTS).map(([id, v]) => ({ id, ...v }));
      document.getElementById('dbIngCount').textContent = ingList.length;
      document.getElementById('dbRecCount').textContent = ENRICHED_RECIPES.length;
      document.querySelectorAll('.db-mode-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.dbMode === state.dbMode));
      const isFridge = state.dbMode === 'fridge';
      document.getElementById('dbCatFilter').classList.toggle('hidden', state.dbMode !== 'ingredients');
      document.getElementById('dbCatFilter').value = state.dbCat || 'all';
      document.getElementById('dbSourceFilter').classList.toggle('hidden', state.dbMode !== 'recipes');
      document.getElementById('dbSourceFilter').value = state.dbSource || 'all';
      document.getElementById('dbRegionFilter').classList.toggle('hidden', state.dbMode !== 'recipes');
      document.getElementById('dbRegionFilter').value = state.dbRegion || 'all';
      document.getElementById('btnDbUnder35k').classList.toggle('hidden', state.dbMode !== 'recipes');
      const styleToggle = (id, active) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.className = `px-2.5 py-1 rounded-full border text-xs font-semibold transition ${active ? 'bg-brand-600 border-brand-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`;
      };
      styleToggle('btnDbLowGi', !!state.dbLowGi);
      styleToggle('btnDbLowFodmap', !!state.dbLowFodmap);
      styleToggle('btnDbUnder35k', !!state.dbUnder35k);
      document.getElementById('dbSearchInput').value = state.dbSearch || '';
      const rstPriceBtn = document.getElementById('btnResetCustomPrices');
      if (rstPriceBtn) rstPriceBtn.classList.toggle('hidden', state.dbMode !== 'ingredients' || !Object.keys(state.customPrices || {}).length);

      const q = normalizeVi(state.dbSearch || '').trim();
      const wrap = document.getElementById('dbContentGrid');

      if (state.dbMode === 'ingredients') {
        const filtered = ingList.filter(it => {
          if (state.dbCat && state.dbCat !== 'all' && it.cat !== state.dbCat) return false;
          if (state.dbLowGi && (it.gi || 0) > 55) return false;
          if (state.dbLowFodmap && (it.fodmap || 'low') !== 'low') return false;
          return !q || normalizeVi([it.name, it.cat, ...(it.synonyms || [])].join(' ')).includes(q);
        });
        const shownIng = filtered.slice(0, dbVisibleLimit);
        const isMobDb = window.innerWidth < 768;
        const headerBar = `<div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 text-xs text-slate-600"><span>Hiển thị <strong>${shownIng.length}</strong> / <strong>${filtered.length}</strong> nguyên liệu</span><span class="text-[11px] text-slate-400">Chạm giá để chỉnh theo chợ</span></div>`;
        const ingContent = isMobDb
          ? `<div class="divide-y divide-slate-100">${shownIng.map(it => `
              <div class="p-3.5 space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <p class="font-bold text-slate-900 text-sm leading-snug">${it.name}</p>
                    <p class="text-[11px] text-slate-500">${it.cat} • ${it.vnUnit.label} (${it.vnUnit.grams}g)</p>
                  </div>
                  ${it.allergens.length ? `<div class="flex flex-wrap justify-end gap-1 shrink-0">${it.allergens.map(a => `<span class="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold">${(ALLERGENS.find(x => x.id === a) || {}).label || a}</span>`).join('')}</div>` : ''}
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div class="text-slate-600 tabular-nums">
                    <strong class="text-slate-900">${it.per100g.kcal} kcal</strong> • C ${it.per100g.carb}g • P ${it.per100g.protein}g • F ${it.per100g.fat}g
                    <span class="block text-[11px] text-slate-400">GI ${it.gi || 0} • Sống→Chín ×${it.yieldFactor || 1} • FODMAP ${it.fodmap === 'low' ? 'Thấp' : it.fodmap === 'high' ? 'Cao' : 'Vừa'}</span>
                  </div>
                  <div class="flex items-center gap-1 shrink-0">
                    <input type="number" min="1000" max="500000" step="1000" data-edit-price="${it.id}" value="${it.pricePer100g}" class="w-24 rounded-lg border border-slate-300 px-2 py-1 text-xs font-bold text-brand-700 bg-white tabular-nums" title="Sửa giá chợ (đ/100g)" />
                    <span class="text-[11px] text-slate-400">đ/100g</span>
                  </div>
                </div>
              </div>
            `).join('') || '<p class="p-6 text-center text-xs text-slate-400">Không tìm thấy nguyên liệu phù hợp.</p>'}</div>`
          : `<div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead class="bg-slate-50 border-b border-slate-200"><tr><th class="p-3 font-semibold text-slate-600">Nguyên liệu & Đồng nghĩa</th><th class="p-3 font-semibold text-slate-600">Đơn vị Việt</th><th class="p-3 font-semibold text-slate-600">Dinh dưỡng / 100g</th><th class="p-3 font-semibold text-slate-600">Giá tham khảo</th><th class="p-3 font-semibold text-slate-600">Dị ứng</th></tr></thead><tbody class="divide-y divide-slate-100">${shownIng.map(it => `<tr class="hover:bg-slate-50"><td class="p-3"><p class="font-bold text-slate-900">${it.name}</p><p class="text-[11px] text-slate-400">${it.cat}${it.synonyms && it.synonyms.length ? ` • ${it.synonyms.join(', ')}` : ''}</p></td><td class="p-3 text-slate-700">${it.vnUnit.label} <span class="text-slate-400">(${it.vnUnit.grams}g)</span></td><td class="p-3 text-slate-700"><strong>${it.per100g.kcal} kcal</strong> • C ${it.per100g.carb}g • P ${it.per100g.protein}g • F ${it.per100g.fat}g<div class="text-[11px] text-slate-400">GI ${it.gi || 0} • Đường thêm ${it.addedSugar || 0}g • Sống→Chín ×${it.yieldFactor || 1} • FODMAP: <span class="${it.fodmap === 'low' ? 'text-teal-700 font-semibold' : it.fodmap === 'high' ? 'text-rose-600 font-semibold' : 'text-amber-700'}">${it.fodmap === 'low' ? 'Thấp' : it.fodmap === 'high' ? 'Cao' : 'Vừa'}</span></div><div class="text-[11px] text-slate-400">Ca ${it.per100g.calcium}mg • VitD ${it.per100g.vitD}µg • Zn ${it.per100g.zinc}mg • Folate ${it.per100g.folate}µg</div></td><td class="p-3"><div class="flex items-center gap-1"><input type="number" min="1000" max="500000" step="1000" data-edit-price="${it.id}" value="${it.pricePer100g}" class="w-20 rounded-lg border border-slate-300 px-2 py-1 text-xs font-bold text-brand-700 bg-white" title="Sửa giá chợ địa phương (đ/100g)" /><span class="text-[11px] text-slate-400">đ/100g</span></div></td><td class="p-3">${it.allergens.length ? it.allergens.map(a => `<span class="inline-block text-[11px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-medium mr-1">${(ALLERGENS.find(x => x.id === a) || {}).label || a}</span>`).join('') : '<span class="text-xs text-slate-400">Không</span>'}</td></tr>`).join('') || '<tr><td colspan="5" class="p-6 text-center text-slate-400">Không tìm thấy nguyên liệu phù hợp.</td></tr>'}</tbody></table></div>`;
        wrap.innerHTML = `${headerBar}${ingContent}${filtered.length > shownIng.length ? `<div class="p-3 text-center border-t border-slate-100"><button type="button" id="btnDbLoadMore" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition">Xem thêm (${filtered.length - shownIng.length} mục còn lại)</button></div>` : ''}`;
        wrap.querySelectorAll('[data-edit-price]').forEach(inp => inp.addEventListener('change', e => {
          const id = e.target.dataset.editPrice;
          const val = Math.max(1000, Math.round(Number(e.target.value) / 1000) * 1000);
          if (!state.customPrices) state.customPrices = {};
          state.customPrices[id] = val;
          syncCustomPricesAndRecipes();
          saveState();
          showToast(`Đã cập nhật giá ${INGREDIENTS[id].name}: ${formatVnd(val)}/100g`);
        }));
      } else if (isFridge) {
        const fridgeSet = new Set(Array.isArray(state.fridgeItems) ? state.fridgeItems : []);
        const POPULAR_FRIDGE = [
          'chicken_breast', 'egg', 'pork_lean', 'beef_lean', 'shrimp', 'salmon', 'mackerel', 'tofu',
          'bok_choy', 'broccoli', 'spinach', 'water_spinach', 'cucumber', 'tomato', 'carrot', 'bell_pepper', 'king_mushroom',
          'brown_rice', 'white_rice', 'sweet_potato', 'oats', 'avocado', 'banana', 'yogurt'
        ].filter(id => INGREDIENTS[id]);

        const FRIDGE_CATS = [
          { id: 'popular', label: '⭐ Phổ biến', count: POPULAR_FRIDGE.length },
          { id: 'Thịt, cá & Đạm', label: '🥩 Đạm', count: Object.values(INGREDIENTS).filter(o => o.cat === 'Thịt, cá & Đạm').length },
          { id: 'Rau củ & Trái cây', label: '🥬 Rau quả', count: Object.values(INGREDIENTS).filter(o => o.cat === 'Rau củ & Trái cây').length },
          { id: 'Tinh bột & Đồ khô', label: '🍚 Tinh bột', count: Object.values(INGREDIENTS).filter(o => o.cat === 'Tinh bột & Đồ khô').length },
          { id: 'Sữa, Hạt & Gia vị', label: '🥛 Sữa & Hạt', count: Object.values(INGREDIENTS).filter(o => o.cat === 'Sữa, Hạt & Gia vị').length },
          { id: 'Đồ uống & Calo ẩn', label: '🥤 Đồ uống', count: Object.values(INGREDIENTS).filter(o => o.cat === 'Đồ uống & Calo ẩn').length }
        ];

        const scoredAll = ENRICHED_RECIPES
          .filter(r => r.sourceType === 'home')
          .filter(r => !state.fridgeRespectDiet || r.diets.includes(state.selectedDietId))
          .filter(r => !state.profile.allergens.length || !r.allergens.some(a => state.profile.allergens.includes(a)))
          .filter(r => !state.dbLowGi || (r.giEstimate || 0) <= 55)
          .filter(r => !state.dbLowFodmap || r.fodmapLevel === 'low')
          .map(r => {
            const mainItems = r.items.filter(({ ingId, grams }) => {
              const ing = INGREDIENTS[ingId];
              return !(ing && ing.cat === 'Sữa, Hạt & Gia vị' && grams <= 15);
            });
            const matched = mainItems.filter(it => fridgeSet.has(it.ingId));
            const missing = mainItems.filter(it => !fridgeSet.has(it.ingId));
            const pct = mainItems.length ? Math.round((matched.length / mainItems.length) * 100) : 0;
            return { recipe: r, matched, missing, pct };
          })
          .filter(x => x.matched.length > 0)
          .sort((a, b) => (b.pct - a.pct) || (a.missing.length - b.missing.length) || (b.matched.length - a.matched.length));

        const scored = state.fridgeHighMatchOnly ? scoredAll.filter(x => x.pct >= 70 || x.missing.length <= 1) : scoredAll;
        const readyNow = scored.filter(x => x.missing.length === 0);
        const almostReady = scored.filter(x => x.missing.length > 0);
        const activeDiet = getDiet(state.selectedDietId);

        const renderFridgeCard = ({ recipe: r, matched, missing, pct }) => {
          const missNames = missing.map(x => (INGREDIENTS[x.ingId] && INGREDIENTS[x.ingId].name) || x.ingId).filter(Boolean);
          const pushPayload = missNames.join('||');
          const giPart = r.giEstimate > 0 ? ` • GI ~${r.giEstimate}` : '';
          return `
            <div class="rounded-2xl border ${missing.length === 0 ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-white'} p-3.5 flex flex-col justify-between gap-2.5 shadow-sm">
              <div class="flex items-start gap-3">
                <img src="${getDishArtwork(r)}" alt="${escapeHtml(r.title)}" class="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0" loading="lazy" />
                <div class="min-w-0 flex-1 space-y-1">
                  <div class="flex items-center justify-between gap-1.5">
                    <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${missing.length === 0 ? 'bg-emerald-600 text-white' : missing.length === 1 ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-700'}">
                      ${missing.length === 0 ? '✓ Nấu ngay' : `Thiếu ${missing.length} món`}
                    </span>
                    <span class="text-[11px] font-semibold text-slate-500 tabular-nums">${r.kcal} kcal • ${r.prepMins}p</span>
                  </div>
                  <h5 class="text-sm font-bold text-slate-900 leading-snug line-clamp-2">${escapeHtml(r.title)}</h5>
                  ${missing.length === 0
                    ? `<p class="text-[11px] text-emerald-700 font-medium truncate">Đủ 100% nguyên liệu trong tủ</p>`
                    : `<p class="text-[11px] text-amber-800 truncate"><strong>Cần thêm:</strong> ${missNames.join(', ')}</p>`}
                  <p class="text-[11px] font-medium text-slate-500 tabular-nums">C${r.carb}g • P${r.protein}g • F${r.fat}g${giPart}</p>
                </div>
              </div>
              <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                ${missing.length > 0
                  ? `<button type="button" data-push-grocery="${escapeHtml(pushPayload)}" class="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-[11px] font-bold transition">${missing.length === 1 ? '+ Vào Đi chợ' : `+ Thêm ${missing.length} món đi chợ`}</button>`
                  : `<span class="text-[11px] font-semibold text-emerald-700">✓ Sẵn sàng nấu</span>`}
                <button type="button" data-db-recipe="${r.id}" class="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">Xem cách nấu</button>
              </div>
            </div>
          `;
        };

        wrap.innerHTML = `
          <div class="p-4 sm:p-5 space-y-4">
            <div class="rounded-2xl border border-brand-200 bg-brand-50/40 p-3.5 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <h3 class="text-sm font-extrabold text-slate-900">🧊 Tủ lạnh có <span class="text-brand-700">${fridgeSet.size} nguyên liệu</span></h3>
                  <p class="text-[11px] text-slate-500">Bấm thêm đồ đang có → gợi ý món nấu ngay</p>
                </div>
                <button type="button" id="btnOpenFridgePicker" class="px-3.5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm active:scale-95 transition shrink-0">+ Thêm đồ</button>
              </div>
              ${fridgeSet.size > 0
                ? `<div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">${Array.from(fridgeSet).filter(id => INGREDIENTS[id]).map(id => `<span class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-brand-300 text-brand-800 text-xs font-semibold shadow-sm">${INGREDIENTS[id].name}<button type="button" data-fridge-toggle="${id}" class="text-brand-500 hover:text-rose-600 font-bold ml-1 px-0.5" title="Bỏ chọn">×</button></span>`).join('')}</div>`
                : `<div class="space-y-2">
                    <p class="text-xs text-slate-600">Chưa chọn đồ nào. Chọn nhanh combo tủ lạnh phổ biến:</p>
                    <div class="flex flex-wrap gap-1.5">
                      <button type="button" data-fridge-preset="basic" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-brand-400 text-xs font-semibold text-slate-800">🥚 Cơ bản (Trứng, Đậu, Cải)</button>
                      <button type="button" data-fridge-preset="eatclean" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-brand-400 text-xs font-semibold text-slate-800">🍗 Eat Clean (Ức gà, Bông cải, Gạo lứt)</button>
                      <button type="button" data-fridge-preset="keto" class="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-brand-400 text-xs font-semibold text-slate-800">🥑 Keto (Cá hồi, Bơ, Trứng)</button>
                    </div>
                  </div>`}
              <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-brand-200/60">
                <div class="inline-flex bg-white p-0.5 rounded-xl border border-slate-200 text-xs font-semibold">
                  <button type="button" data-fridge-filter="all" class="px-2.5 py-1 rounded-lg transition ${!state.fridgeHighMatchOnly ? 'bg-brand-600 text-white' : 'text-slate-600'}">Tất cả (${scoredAll.length})</button>
                  <button type="button" data-fridge-filter="high" class="px-2.5 py-1 rounded-lg transition ${state.fridgeHighMatchOnly ? 'bg-brand-600 text-white' : 'text-slate-600'}">Đủ / Thiếu 1</button>
                </div>
                <label class="flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer bg-white border border-slate-200 px-2.5 py-1.5 rounded-xl">
                  <input id="toggleFridgeDiet" type="checkbox" ${state.fridgeRespectDiet ? 'checked' : ''} class="w-4 h-4 rounded border-slate-300 text-brand-600" />
                  <span>Hợp ${activeDiet.shortName}</span>
                </label>
              </div>
            </div>

            ${readyNow.length ? `
              <div class="space-y-2.5">
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-emerald-700">🟢 Nấu được ngay — Đủ 100% (${readyNow.length} món)</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${readyNow.slice(0, 12).map(renderFridgeCard).join('')}</div>
              </div>
            ` : ''}

            ${almostReady.length ? `
              <div class="space-y-2.5">
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">🟡 Gần đủ nguyên liệu (${almostReady.length} món)</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${almostReady.slice(0, 18).map(renderFridgeCard).join('')}</div>
              </div>
            ` : (!readyNow.length ? '<p class="text-sm text-slate-400 text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">Bấm <strong>+ Thêm đồ</strong> hoặc chọn 1 combo phía trên để gợi ý món nấu ngay.</p>' : '')}
          </div>
        `;

        const renderFridgeSheet = () => {
          const sheetCats = document.getElementById('fridgeSheetCats');
          const sheetGrid = document.getElementById('fridgeSheetGrid');
          const sheetDone = document.getElementById('btnFridgeSheetDone');
          const sheetSearch = document.getElementById('fridgeSheetSearch');
          if (!sheetCats || !sheetGrid) return;
          const curCat = state.fridgeCat || 'popular';
          const qNorm = normalizeVi((state.fridgeSearch || '').trim());
          if (sheetSearch && sheetSearch.value !== (state.fridgeSearch || '')) sheetSearch.value = state.fridgeSearch || '';

          let entries = [];
          if (qNorm) {
            entries = Object.entries(INGREDIENTS)
              .filter(([, o]) => o.cat !== 'Món ăn hàng quán')
              .filter(([, o]) => normalizeVi(o.name).includes(qNorm) || (o.synonyms || []).some(s => normalizeVi(s).includes(qNorm)))
              .sort((a, b) => a[1].name.localeCompare(b[1].name, 'vi'));
          } else if (curCat === 'popular') {
            entries = POPULAR_FRIDGE.map(id => [id, INGREDIENTS[id]]);
          } else {
            entries = Object.entries(INGREDIENTS)
              .filter(([, o]) => o.cat === curCat)
              .sort((a, b) => a[1].name.localeCompare(b[1].name, 'vi'));
          }

          sheetCats.innerHTML = FRIDGE_CATS.map(c => {
            const on = !qNorm && curCat === c.id;
            return `<button type="button" data-sheet-fcat="${c.id}" class="shrink-0 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${on ? 'bg-brand-600 border-brand-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'}">${c.label}</button>`;
          }).join('');
          sheetCats.querySelectorAll('[data-sheet-fcat]').forEach(b => b.addEventListener('click', () => {
            state.fridgeCat = b.dataset.sheetFcat; state.fridgeSearch = ''; saveState(); renderFridgeSheet();
          }));

          sheetGrid.innerHTML = entries.map(([id, o]) => {
            const on = fridgeSet.has(id);
            return `<button type="button" data-sheet-ftoggle="${id}" class="px-3 py-2 rounded-xl border text-xs font-semibold transition active:scale-95 ${on ? 'bg-brand-600 border-brand-600 text-white shadow-sm' : 'bg-white border-slate-200 text-slate-700 hover:border-brand-400'}">${on ? '✓ ' : '+ '}${o.name}</button>`;
          }).join('') || '<p class="text-xs text-slate-400 py-8 text-center w-full">Không tìm thấy nguyên liệu phù hợp.</p>';

          sheetGrid.querySelectorAll('[data-sheet-ftoggle]').forEach(b => b.addEventListener('click', () => {
            const id = b.dataset.sheetFtoggle;
            const cur = new Set(Array.isArray(state.fridgeItems) ? state.fridgeItems : []);
            if (cur.has(id)) cur.delete(id); else cur.add(id);
            state.fridgeItems = Array.from(cur);
            saveState(); renderDatabase();
          }));
          if (sheetDone) sheetDone.textContent = `Xem ${scored.length} món nấu ngay →`;
        };
        renderFridgeSheet();

        const openPickerBtn = document.getElementById('btnOpenFridgePicker');
        if (openPickerBtn) openPickerBtn.addEventListener('click', () => {
          renderFridgeSheet();
          const sh = document.getElementById('fridgePickerSheet');
          if (sh) { sh.classList.remove('hidden'); syncBodyScrollLock(); }
        });
        wrap.querySelectorAll('[data-fridge-toggle]').forEach(btn => btn.addEventListener('click', () => {
          const id = btn.dataset.fridgeToggle;
          const cur = new Set(Array.isArray(state.fridgeItems) ? state.fridgeItems : []);
          if (cur.has(id)) cur.delete(id); else cur.add(id);
          state.fridgeItems = Array.from(cur);
          saveState(); renderDatabase();
        }));
        wrap.querySelectorAll('[data-fridge-preset]').forEach(btn => btn.addEventListener('click', () => {
          const pMap = {
            basic: ['egg', 'tofu', 'bok_choy', 'brown_rice', 'tomato'],
            eatclean: ['chicken_breast', 'broccoli', 'brown_rice', 'sweet_potato', 'egg'],
            keto: ['salmon', 'avocado', 'egg', 'cucumber', 'olive_oil']
          };
          state.fridgeItems = pMap[btn.dataset.fridgePreset] || [];
          saveState(); renderDatabase(); showToast('Đã nạp nhanh combo nguyên liệu tủ lạnh!');
        }));
        wrap.querySelectorAll('[data-fridge-filter]').forEach(btn => btn.addEventListener('click', () => {
          state.fridgeHighMatchOnly = btn.dataset.fridgeFilter === 'high';
          saveState(); renderDatabase();
        }));
        wrap.querySelectorAll('[data-push-grocery]').forEach(btn => btn.addEventListener('click', () => {
          const names = (btn.dataset.pushGrocery || '').split('||').map(s => s.trim()).filter(Boolean);
          if (!names.length) return;
          if (!Array.isArray(state.customGroceryItems)) state.customGroceryItems = [];
          let added = 0;
          names.forEach((itemName, idx) => {
            if (!state.customGroceryItems.some(x => x.name === itemName && !x.done)) {
              state.customGroceryItems.push({ id: `cg_${Date.now()}_${idx}`, name: itemName, price: 0, done: false });
              added++;
            }
          });
          if (added > 0) saveState();
          showToast(names.length === 1 ? `Đã thêm "${names[0]}" vào Tab Đi chợ!` : `Đã thêm ${names.length} nguyên liệu thiếu vào Tab Đi chợ!`);
        }));
        const dietCb = document.getElementById('toggleFridgeDiet');
        if (dietCb) dietCb.addEventListener('change', e => { state.fridgeRespectDiet = e.target.checked; saveState(); renderDatabase(); });
        wrap.querySelectorAll('[data-db-recipe]').forEach(btn => btn.addEventListener('click', () => openRecipeModal(btn.dataset.dbRecipe)));
      } else {
        const filtered = ENRICHED_RECIPES.filter(r => {
          if (state.dbSource && state.dbSource !== 'all' && r.sourceType !== state.dbSource) return false;
          if (state.dbRegion !== 'all' && r.region !== state.dbRegion) return false;
          if (state.dbLowGi && (r.giEstimate || 0) > 55) return false;
          if (state.dbLowFodmap && r.fodmapLevel !== 'low') return false;
          if (state.dbUnder35k && r.costVnd > 35000) return false;
          if (!q) return true;
          return normalizeVi([r.title, r.region, r.sourceType === 'dining_out' ? 'hang quan an ngoai' : 'tu nau', ...r.diets].join(' ')).includes(q);
        });
        const shownRec = filtered.slice(0, dbVisibleLimit);
        const isMobRec = window.innerWidth < 768;
        const recHeaderBar = `<div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 text-xs text-slate-600"><span>Hiển thị <strong>${shownRec.length}</strong> / <strong>${filtered.length}</strong> món ăn</span><span class="text-[11px] text-slate-400">Chạm để mở công thức</span></div>`;
        const recContent = isMobRec
          ? `<div class="divide-y divide-slate-100">${shownRec.map(r => `
              <div class="p-3.5 space-y-2.5">
                <div class="flex items-start gap-3">
                  <img src="${getDishArtwork(r)}" alt="${escapeHtml(r.title)}" class="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0" loading="lazy" />
                  <div class="min-w-0 flex-1 space-y-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${r.sourceType === 'dining_out' ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'}">${r.sourceType === 'dining_out' ? '🍜 Hàng quán' : '🏠 Tự nấu'}</span>
                      <span class="text-[11px] text-slate-400">${r.region}</span>
                    </div>
                    <p class="font-bold text-slate-900 text-sm leading-snug">${escapeHtml(r.title)}</p>
                    <p class="text-xs text-slate-600 tabular-nums"><strong class="text-slate-900">${r.kcal} kcal</strong> • <strong class="text-brand-700">${formatVnd(r.costVnd)}</strong> • C ${r.carb}g P ${r.protein}g F ${r.fat}g</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" data-db-recipe="${r.id}" class="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition">Xem công thức &amp; bước làm</button>
                  ${r.id.startsWith('custom_') ? `<button type="button" data-edit-custom="${r.id}" class="px-3 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-bold">Sửa</button><button type="button" data-del-custom="${r.id}" class="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold">Xóa</button>` : ''}
                </div>
              </div>
            `).join('') || '<p class="p-6 text-center text-xs text-slate-400">Không tìm thấy món ăn phù hợp.</p>'}</div>`
          : `<div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead class="bg-slate-50 border-b border-slate-200"><tr><th class="p-3 font-semibold text-slate-600">Món ăn & Mẹo ít muối/dầu</th><th class="p-3 font-semibold text-slate-600">Loại / Miền</th><th class="p-3 font-semibold text-slate-600">Dinh dưỡng</th><th class="p-3 font-semibold text-slate-600">Chi phí</th><th class="p-3 font-semibold text-slate-600 text-right">Công thức</th></tr></thead><tbody class="divide-y divide-slate-100">${shownRec.map(r => `<tr class="hover:bg-slate-50"><td class="p-3"><p class="font-bold text-slate-900">${escapeHtml(r.title)}</p><p class="text-[11px] text-emerald-700 mt-0.5">Ít muối: ${r.healthTips.lowSalt}</p></td><td class="p-3"><span class="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full ${r.sourceType === 'dining_out' ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'}">${r.sourceType === 'dining_out' ? '🍜 Hàng quán' : '🏠 Tự nấu'}</span><span class="block text-[11px] text-slate-400 mt-0.5">${r.region}</span></td><td class="p-3 text-slate-700"><strong>${r.kcal} kcal</strong> • C ${r.carb}g • P ${r.protein}g • F ${r.fat}g<div class="text-[11px] text-slate-400">${r.giEstimate > 0 ? `GI ~${r.giEstimate} • ` : ''}Đường thêm ${r.addedSugar}g • FODMAP ${r.fodmapLevel === 'low' ? 'Thấp' : r.fodmapLevel === 'high' ? 'Cao' : 'Vừa'}</div></td><td class="p-3 font-semibold text-brand-700">${formatVnd(r.costVnd)}</td><td class="p-3 text-right"><div class="inline-flex items-center gap-1"><button type="button" data-db-recipe="${r.id}" class="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">Xem bước làm</button>${r.id.startsWith('custom_') ? `<button type="button" data-edit-custom="${r.id}" class="px-2 py-1 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-semibold">Sửa</button><button type="button" data-del-custom="${r.id}" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold">Xóa</button>` : ''}</div></td></tr>`).join('') || '<tr><td colspan="5" class="p-6 text-center text-slate-400">Không tìm thấy món ăn phù hợp.</td></tr>'}</tbody></table></div>`;
        wrap.innerHTML = `${recHeaderBar}${recContent}${filtered.length > shownRec.length ? `<div class="p-3 text-center border-t border-slate-100"><button type="button" id="btnDbLoadMore" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition">Xem thêm (${filtered.length - shownRec.length} món còn lại)</button></div>` : ''}`;
        wrap.querySelectorAll('[data-db-recipe]').forEach(btn => btn.addEventListener('click', () => openRecipeModal(btn.dataset.dbRecipe)));
        wrap.querySelectorAll('[data-edit-custom]').forEach(btn => btn.addEventListener('click', () => {
          const rec = (state.customRecipes || []).find(x => x.id === btn.dataset.editCustom);
          if (rec && typeof window._openCustomRecipeEditor === 'function') window._openCustomRecipeEditor(rec);
        }));
        wrap.querySelectorAll('[data-del-custom]').forEach(btn => btn.addEventListener('click', () => {
          state.customRecipes = (state.customRecipes || []).filter(x => x.id !== btn.dataset.delCustom);
          syncCustomPricesAndRecipes(); saveState(); renderDatabase();
          showToast('Đã xóa món gia đình khỏi kho.');
        }));
      }
      const loadMoreBtn = document.getElementById('btnDbLoadMore');
      if (loadMoreBtn) loadMoreBtn.addEventListener('click', () => { dbVisibleLimit += 20; renderDatabase(); });
    }


    function getIngMetricValue(ing, metricKey) {
      if (metricKey === 'addedSugar') return Number(ing.addedSugar || 0);
      return Number((ing.per100g && ing.per100g[metricKey]) || 0);
    }

    function renderSingleFoodInspector() {
      const sel = document.getElementById('singleFoodInspectSelect');
      const grid = document.getElementById('singleFoodInspectGrid');
      if (!sel || !grid) return;
      if (!sel.options.length) {
        Object.entries(INGREDIENTS)
          .sort((a, b) => a[1].name.localeCompare(b[1].name, 'vi'))
          .forEach(([id, o]) => {
            const opt = document.createElement('option');
            opt.value = id;
            opt.textContent = `${o.name} (${o.vnUnit.label} = ${o.vnUnit.grams}g)`;
            sel.appendChild(opt);
          });
      }
      const fid = INGREDIENTS[state.inspectFoodId] ? state.inspectFoodId : 'egg';
      sel.value = fid;
      const ing = INGREDIENTS[fid];
      const uGrams = ing.vnUnit.grams || 100;
      const uFactor = uGrams / 100;
      const uCost = Math.round((ing.pricePer100g * uFactor) / 500) * 500;

      grid.innerHTML = `
        <div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span class="font-bold text-slate-900 text-sm">${ing.name}</span>
            <span class="text-slate-500"> • ${ing.cat}</span>
            <span class="block text-[11px] text-slate-500 mt-0.5">Đơn vị Việt: <strong>${ing.vnUnit.label} (${uGrams}g)</strong> • GI: <strong>${ing.gi || 0}</strong> • Sống→Chín: <strong>×${ing.yieldFactor || 1}</strong> • FODMAP: <strong>${ing.fodmap === 'low' ? 'Thấp' : ing.fodmap === 'high' ? 'Cao' : 'Vừa'}</strong></span>
          </div>
          <div class="text-right tabular-nums">
            <span class="block font-bold text-brand-700">${Math.round(ing.per100g.kcal * uFactor)} kcal / ${ing.vnUnit.label}</span>
            <span class="text-[11px] text-slate-500">${ing.per100g.kcal} kcal/100g • ~${formatVnd(uCost)}/${ing.vnUnit.label}</span>
          </div>
        </div>
        ${[
          { key: 'macro', title: 'Đa lượng & Chất béo (7)' },
          { key: 'vitamin', title: 'Vitamin & Hoạt chất (10)' },
          { key: 'mineral', title: 'Khoáng chất (9)' }
        ].map(sec => `
          <div class="space-y-2">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-slate-500">${sec.title}</h4>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-xs">
              ${NUTRIENT_GUIDE.filter(n => n.group === sec.key).map(n => {
                const per100 = getIngMetricValue(ing, n.metricKey);
                const dec = (n.id === 'vitB1' || n.id === 'vitB6') ? 2 : (per100 < 10 ? 1 : 0);
                const perUnit = +(per100 * uFactor).toFixed(dec);
                const rda = n.rdaFn(state.profile);
                const pct = rda.target > 0 ? Math.round((perUnit / rda.target) * 100) : 0;
                const isMax = n.mode === 'max';
                return `
                  <div class="rounded-xl border border-slate-200 bg-white p-2.5 space-y-1">
                    <p class="text-[11px] font-bold text-slate-700 truncate">${n.name.split(' (')[0]}</p>
                    <p class="text-sm font-bold ${isMax && pct >= 30 ? 'text-rose-600' : 'text-slate-900'} tabular-nums">${perUnit} ${n.unit} <span class="text-[10px] font-normal text-slate-400">/ ${ing.vnUnit.label}</span></p>
                    <div class="flex items-center justify-between text-[10px] text-slate-500 tabular-nums">
                      <span>${+per100.toFixed(dec)}${n.unit}/100g</span>
                      <span class="font-semibold ${isMax && pct >= 30 ? 'text-rose-600' : 'text-brand-700'}">${pct}% ${isMax ? 'trần' : 'ngày'}</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      `;
    }

    function renderNutrients() {
      const grp = state.nutGroupFilter || 'all';
      document.querySelectorAll('.nut-grp-btn').forEach(btn => {
        const on = btn.dataset.nutGroup === grp;
        btn.className = `nut-grp-btn px-2.5 py-1 rounded-lg text-xs font-semibold transition ${on ? 'bg-brand-600 text-white' : 'text-slate-700 hover:bg-slate-200'}`;
      });

      const qNut = (state.nutSearchQuery || '').trim().toLowerCase();
      let list = grp === 'all' ? NUTRIENT_GUIDE : NUTRIENT_GUIDE.filter(x => x.group === grp);
      if (qNut) {
        const filtered = list.filter(x => (x.name + ' ' + (x.summary || '') + ' ' + (x.badge || '') + ' ' + x.id).toLowerCase().includes(qNut));
        if (filtered.length) list = filtered;
      }
      if (!list.some(x => x.id === state.selectedNutrientId)) state.selectedNutrientId = list[0].id;

      const pillBar = document.getElementById('nutrientPillBar');
      pillBar.innerHTML = list.map(n => {
        const on = n.id === state.selectedNutrientId;
        return `<button type="button" data-select-nut="${n.id}" class="px-3 py-1.5 rounded-full border text-xs font-semibold transition ${on ? 'bg-brand-600 border-brand-600 text-white shadow-sm' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}">${n.name}</button>`;
      }).join('');
      pillBar.querySelectorAll('[data-select-nut]').forEach(btn => btn.addEventListener('click', () => {
        state.selectedNutrientId = btn.dataset.selectNut;
        saveState(); renderNutrients();
      }));

      const n = NUTRIENT_GUIDE.find(x => x.id === state.selectedNutrientId) || NUTRIENT_GUIDE[0];
      const rda = n.rdaFn(state.profile);
      const isMax = n.mode === 'max';

      // Auto-rank Top 12 Vietnamese foods from the 200-ingredient database
      const topFoods = Object.entries(INGREDIENTS)
        .filter(([, o]) => o.cat !== 'Món ăn hàng quán')
        .map(([id, o]) => {
          const per100 = getIngMetricValue(o, n.metricKey);
          const uGrams = o.vnUnit.grams || 100;
          const perUnit = per100 * (uGrams / 100);
          const pctDay = rda.target > 0 ? Math.round((perUnit / rda.target) * 100) : 0;
          const unitCost = Math.round((o.pricePer100g * (uGrams / 100)) / 500) * 500;
          return { id, ing: o, per100, perUnit, pctDay, unitCost };
        })
        .filter(x => x.per100 > 0)
        .sort((a, b) => b.perUnit - a.perUnit)
        .slice(0, 12);

      const panel = document.getElementById('nutrientDetailPanel');
      panel.innerHTML = `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div class="space-y-1 max-w-3xl">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-lg sm:text-xl font-bold text-slate-900">${n.name}</h3>
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${isMax ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'}">${n.badge}</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${n.summary}</p>
            </div>
            <div class="rounded-2xl ${isMax ? 'bg-amber-50 border-amber-200' : 'bg-brand-50 border-brand-200'} border px-4 py-3 text-right shrink-0">
              <p class="text-[11px] font-semibold ${isMax ? 'text-amber-800' : 'text-brand-700'}">${isMax ? 'Giới hạn trần / ngày' : 'Mục tiêu tham khảo / ngày'}</p>
              <p class="text-xl font-bold ${isMax ? 'text-amber-900' : 'text-brand-700'} tabular-nums">${isMax ? '≤ ' : ''}${rda.target.toLocaleString('vi-VN')} ${n.unit}</p>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
              <p class="font-bold text-slate-900">🔬 Cơ chế &amp; Vai trò sinh học</p>
              <p class="text-slate-700 leading-relaxed">${n.mechanism}</p>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <p class="font-bold text-slate-900">📏 Nhu cầu cá nhân hóa &amp; Cách quy đổi đơn vị</p>
              <p class="text-slate-700 leading-relaxed"><strong>Nhu cầu:</strong> ${rda.text}</p>
              <p class="text-slate-600 text-xs leading-relaxed border-t border-slate-200 pt-2"><strong>Quy đổi đơn vị thực tế:</strong> ${n.unitGuide}</p>
            </div>
          </div>

          <!-- Top 12 Foods Table (per 100g & per Vietnamese Unit) -->
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="text-xs sm:text-sm font-bold text-slate-900">${isMax ? '⚠️ Top 12 thực phẩm/đồ uống có hàm lượng CAO nhất cần chú ý kiểm soát' : '🥗 Top 12 thực phẩm Việt Nam giàu chất này nhất (tính tự động từ kho 188 nguyên liệu)'}</h4>
              <span class="text-[11px] text-slate-500">Xếp hạng theo 1 đơn vị Việt thực tế</span>
            </div>
            <div class="md:hidden space-y-2">
              ${topFoods.slice(0, 6).map((f, idx) => `
                <div class="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <p class="text-xs font-bold text-slate-900 truncate"><span class="text-brand-700 mr-1">#${idx + 1}</span>${f.ing.name}</p>
                      <p class="text-[10px] text-slate-400">${f.ing.cat} • ${+f.per100.toFixed(1)} ${n.unit}/100g</p>
                    </div>
                    <span class="text-xs font-bold ${isMax && f.pctDay >= 40 ? 'text-rose-600' : 'text-brand-700'} shrink-0 tabular-nums">${f.pctDay}% ${isMax ? 'trần' : 'ngày'}</span>
                  </div>
                  <div class="flex items-center justify-between text-xs tabular-nums">
                    <span><strong class="${isMax ? 'text-amber-800' : 'text-slate-900'}">${+(f.perUnit).toFixed(f.perUnit < 10 ? 1 : 0)} ${n.unit}</strong> <span class="text-[11px] text-slate-500">/ ${f.ing.vnUnit.label} (${f.ing.vnUnit.grams}g)</span></span>
                    <span class="text-[11px] font-semibold text-slate-600">~${formatVnd(f.unitCost)}</span>
                  </div>
                  <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full ${isMax ? 'bg-amber-500' : 'bg-brand-600'}" style="width:${Math.min(100, f.pctDay)}%"></div></div>
                </div>
              `).join('')}
              ${topFoods.length > 6 ? `
                <details class="group">
                  <summary class="w-full py-2.5 px-3 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 text-center cursor-pointer select-none list-none">Xem thêm Top 7–${topFoods.length} thực phẩm ▾</summary>
                  <div class="space-y-2 mt-2">
                    ${topFoods.slice(6).map((f, idx) => `
                      <div class="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5">
                        <div class="flex items-start justify-between gap-2">
                          <div class="min-w-0">
                            <p class="text-xs font-bold text-slate-900 truncate"><span class="text-brand-700 mr-1">#${idx + 7}</span>${f.ing.name}</p>
                            <p class="text-[10px] text-slate-400">${f.ing.cat} • ${+f.per100.toFixed(1)} ${n.unit}/100g</p>
                          </div>
                          <span class="text-xs font-bold ${isMax && f.pctDay >= 40 ? 'text-rose-600' : 'text-brand-700'} shrink-0 tabular-nums">${f.pctDay}% ${isMax ? 'trần' : 'ngày'}</span>
                        </div>
                        <div class="flex items-center justify-between text-xs tabular-nums">
                          <span><strong class="${isMax ? 'text-amber-800' : 'text-slate-900'}">${+(f.perUnit).toFixed(f.perUnit < 10 ? 1 : 0)} ${n.unit}</strong> <span class="text-[11px] text-slate-500">/ ${f.ing.vnUnit.label} (${f.ing.vnUnit.grams}g)</span></span>
                          <span class="text-[11px] font-semibold text-slate-600">~${formatVnd(f.unitCost)}</span>
                        </div>
                        <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full ${isMax ? 'bg-amber-500' : 'bg-brand-600'}" style="width:${Math.min(100, f.pctDay)}%"></div></div>
                      </div>
                    `).join('')}
                  </div>
                </details>
              ` : ''}
            </div>
            <div class="hidden md:block overflow-x-auto rounded-xl border border-slate-200">
              <table class="w-full text-left border-collapse text-xs sm:text-sm">
                <thead class="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th class="p-3 font-semibold text-slate-600">Thực phẩm</th>
                    <th class="p-3 font-semibold text-slate-600">Trên 100g</th>
                    <th class="p-3 font-semibold text-slate-600">Trên 1 đơn vị Việt</th>
                    <th class="p-3 font-semibold text-slate-600">% ${isMax ? 'Trần ngày' : 'Nhu cầu ngày'}</th>
                    <th class="p-3 font-semibold text-slate-600 text-right">Giá / đơn vị</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 tabular-nums">
                  ${topFoods.map(f => `
                    <tr class="hover:bg-slate-50">
                      <td class="p-3"><span class="font-bold text-slate-900">${f.ing.name}</span><span class="block text-[11px] text-slate-400">${f.ing.cat}</span></td>
                      <td class="p-3 text-slate-700 font-medium">${+f.per100.toFixed(1)} ${n.unit}</td>
                      <td class="p-3"><strong class="${isMax ? 'text-amber-800' : 'text-brand-700'}">${+(f.perUnit).toFixed(f.perUnit < 10 ? 1 : 0)} ${n.unit}</strong> <span class="text-xs text-slate-500">/ ${f.ing.vnUnit.label} (${f.ing.vnUnit.grams}g)</span></td>
                      <td class="p-3">
                        <div class="flex items-center gap-2">
                          <div class="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full ${isMax ? 'bg-amber-500' : 'bg-brand-600'}" style="width:${Math.min(100, f.pctDay)}%"></div></div>
                          <span class="text-xs font-bold ${isMax && f.pctDay >= 40 ? 'text-rose-600' : 'text-slate-700'}">${f.pctDay}%</span>
                        </div>
                      </td>
                      <td class="p-3 text-right font-semibold text-slate-700">~${formatVnd(f.unitCost)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div class="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
              <p class="font-bold text-emerald-900">💡 Mẹo tối ưu hấp thu &amp; chế biến giữ trọn chất</p>
              <ul class="list-disc pl-4 space-y-1.5 text-emerald-900/90 leading-relaxed">
                ${n.tips.map(t => `<li>${t}</li>`).join('')}
              </ul>
            </div>
            <div class="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-2">
              <p class="font-bold text-amber-900">⚠️ Dấu hiệu thiếu/thừa &amp; Lưu ý an toàn</p>
              <ul class="list-disc pl-4 space-y-1.5 text-amber-900/90 leading-relaxed">
                ${n.warnings.map(w => `<li>${w}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      `;

      renderSingleFoodInspector();
    }

    // =========================================================================
    // 8. INIT & EVENTS
    // =========================================================================
    function copyText(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(successMsg));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(successMsg);
      }
    }


    // =========================================================================
    // V30: 3-STEP GUIDED ONBOARDING (iOS 13 Pro Max Friendly + Deep Diet Pros/Cons)
    // =========================================================================
    let obStep = 1;
    let obShowAllDiets = false;
    let obDetailDietId = null;

    function getScoredDietsForOnboarding() {
      const { goal, preference, allergens } = state.profile;
      const alg = allergens || [];
      return DIETS.map(d => {
        let score = 68;
        if (goal < 0 && d.goals.includes('fat-loss')) score += 10;
        if (goal > 0 && d.goals.includes('muscle-gain')) score += 14;
        if (goal === 0 && d.goals.includes('maintenance')) score += 10;
        if (preference === 'balanced' && ['eat-clean', 'mediterranean', 'dash'].includes(d.id)) score += 16;
        if (preference === 'muscle' && ['high-protein', 'eat-clean', 'low-carb'].includes(d.id)) score += 18;
        if (preference === 'fast-fat-loss' && ['low-carb', 'keto', 'if-16-8'].includes(d.id)) score += 17;
        if (preference === 'heart-bp' && ['dash', 'mediterranean', 'pescatarian'].includes(d.id)) score += 18;
        if (preference === 'blood-sugar' && ['low-gi', 'low-carb', 'keto'].includes(d.id)) score += 18;
        if (preference === 'gut' && ['low-fodmap', 'eat-clean'].includes(d.id)) score += 20;
        if (preference === 'busy' && ['if-16-8', 'eat-clean', 'high-protein'].includes(d.id)) score += 17;
        if (preference === 'plant' && ['vegan', 'lacto-ovo', 'pescatarian'].includes(d.id)) score += 18;

        let conflictMsg = '';
        if (d.id === 'pescatarian' && alg.includes('seafood')) { score -= 35; conflictMsg = 'Xung đột: Bạn đang kiêng Hải sản/Cá.'; }
        if (d.id === 'keto' && alg.includes('egg') && alg.includes('dairy')) { score -= 18; conflictMsg = 'Rổ món hẹp khi kiêng cả Trứng & Sữa.'; }
        if (d.id === 'vegan' && alg.includes('soy') && alg.includes('peanut')) { score -= 18; conflictMsg = 'Ít nguồn đạm chay khi kiêng Đậu nành & Đậu phộng.'; }
        return { diet: d, score: Math.max(40, Math.min(98, score)), conflictMsg };
      }).sort((a, b) => b.score - a.score);
    }

    function openObDietDetail(dietId) {
      const d = getDiet(dietId);
      const dp = DIET_DEEP_PROFILES[d.id];
      const m = calcMetrics();
      const mac = calcMacros(m.targetKcal, d);
      const hh = Math.max(1, Number(state.householdSize) || 1);
      const avgDayCost = aggregateGroceriesV4(d.id, 'fortnight', 'd01').totalCost / 14 / hh;
      obDetailDietId = d.id;

      document.getElementById('obDetailBadge').textContent = `${d.difficulty} • ~${formatVnd(avgDayCost)}/ngày${dp ? ` • ${'★'.repeat(dp.vnFitStars)}${'☆'.repeat(5 - dp.vnFitStars)} VN` : ''}`;
      document.getElementById('obDetailTitle').textContent = d.name;
      document.getElementById('obDetailBody').innerHTML = `
        <p class="text-slate-600 leading-relaxed">${d.tagline}. ${d.mechanism}</p>
        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="rounded-xl bg-sky-50 border border-sky-100 p-2.5"><p class="text-[11px] font-semibold text-sky-700">Carb (${d.macroRatio.carb}%)</p><p class="text-base font-extrabold text-slate-900 tabular-nums">${mac.carbG}g</p></div>
          <div class="rounded-xl bg-emerald-50 border border-emerald-100 p-2.5"><p class="text-[11px] font-semibold text-emerald-700">Đạm (${d.macroRatio.protein}%)</p><p class="text-base font-extrabold text-slate-900 tabular-nums">${mac.proteinG}g</p></div>
          <div class="rounded-xl bg-amber-50 border border-amber-100 p-2.5"><p class="text-[11px] font-semibold text-amber-700">Béo (${d.macroRatio.fat}%)</p><p class="text-base font-extrabold text-slate-900 tabular-nums">${mac.fatG}g</p></div>
        </div>
        ${dp ? `
          <div class="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3.5 space-y-1.5">
            <p class="text-xs font-extrabold text-emerald-900">✓ Ưu điểm nổi bật</p>
            <ul class="list-disc pl-4 space-y-1 text-emerald-950">${dp.prosList.map(x => `<li>${x}</li>`).join('')}</ul>
          </div>
          <div class="rounded-2xl bg-amber-50/80 border border-amber-200 p-3.5 space-y-1.5">
            <p class="text-xs font-extrabold text-amber-900">⚠️ Nhược điểm &amp; Rào cản thực tế</p>
            <ul class="list-disc pl-4 space-y-1 text-amber-950">${dp.consList.map(x => `<li>${x}</li>`).join('')}</ul>
          </div>
          <div class="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
            <p class="text-xs font-extrabold text-slate-900">🗓️ Lộ trình thích nghi 14 ngày</p>
            <div class="space-y-1.5 text-xs text-slate-700">
              <p><strong class="text-brand-700">Ngày 1–3:</strong> ${dp.adaptationTimeline.d1_3}</p>
              <p><strong class="text-amber-700">Ngày 4–7:</strong> ${dp.adaptationTimeline.d4_7}</p>
              <p><strong class="text-emerald-700">Tuần 2:</strong> ${dp.adaptationTimeline.w2}</p>
            </div>
          </div>
          <div class="rounded-2xl bg-rose-50/70 border border-rose-200 p-3.5 space-y-1.5">
            <p class="text-xs font-extrabold text-rose-900">⛔ Ai KHÔNG nên tự ý áp dụng?</p>
            <ul class="list-disc pl-4 space-y-1 text-rose-900">${dp.notFor.map(x => `<li>${x}</li>`).join('')}</ul>
          </div>
        ` : ''}
      `;
      document.getElementById('btnObDetailChoose').textContent = `Chọn chế độ ${d.shortName}`;
      document.getElementById('obDietDetailSheet').classList.remove('hidden');
      syncBodyScrollLock();
    }

    function closeObDietDetail() {
      const el = document.getElementById('obDietDetailSheet');
      if (el) el.classList.add('hidden');
      syncBodyScrollLock();
    }

    function updateObPreviewBar() {
      const m = calcMetrics();
      const prevTxt = document.getElementById('obLivePreviewText');
      if (prevTxt) prevTxt.textContent = `${m.targetKcal.toLocaleString('vi-VN')} kcal/ngày • BMI ${m.bmi} • ${m.waterL}L nước`;
    }

    function renderOnboardingStep() {
      const area = document.getElementById('obContentArea');
      const backBtn = document.getElementById('btnObBack');
      const nextBtn = document.getElementById('btnObNext');
      const stepLbl = document.getElementById('obStepLabel');
      if (!area) return;

      [1, 2, 3].forEach(n => {
        const bar = document.getElementById(`obStepBar${n}`);
        if (bar) bar.className = `h-1.5 flex-1 rounded-full transition-all ${n <= obStep ? 'bg-brand-600' : 'bg-slate-200'}`;
      });
      if (backBtn) backBtn.classList.toggle('invisible', obStep === 1);
      updateObPreviewBar();

      const p = state.profile;
      if (obStep === 1) {
        stepLbl.textContent = 'Bước 1 / 3 • Cơ thể & Mục tiêu';
        nextBtn.textContent = 'Tiếp tục: Gu ăn uống →';
        area.innerHTML = `
          <div class="space-y-1">
            <span class="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">🌿 Chào mừng đến NutriFlow</span>
            <h2 class="text-xl font-extrabold text-slate-900 leading-snug">Thiết lập nhanh cho riêng cơ thể bạn</h2>
            <p class="text-xs text-slate-500">Chỉ mất ~30 giây để tính chuẩn BMR/TDEE và căn khẩu phần từng bữa.</p>
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-bold text-slate-700">Giới tính</label>
            <div class="grid grid-cols-2 gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
              <button type="button" data-ob-gender="male" class="py-3 rounded-xl text-sm font-bold transition ${p.gender === 'male' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}">👨 Nam</button>
              <button type="button" data-ob-gender="female" class="py-3 rounded-xl text-sm font-bold transition ${p.gender === 'female' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}">👩 Nữ</button>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-1.5 sm:gap-2.5">
            <div class="bg-white rounded-2xl border border-slate-200 p-2.5 sm:p-3 shadow-sm min-w-0">
              <label for="obAge" class="block text-[11px] font-bold text-slate-500 mb-1 truncate">Tuổi</label>
              <input id="obAge" type="number" min="15" max="85" value="${p.age}" class="w-full text-lg font-extrabold text-slate-900 bg-transparent focus:outline-none tabular-nums" />
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-2.5 sm:p-3 shadow-sm min-w-0">
              <label for="obHeight" class="block text-[11px] font-bold text-slate-500 mb-1 truncate">Cao (cm)</label>
              <input id="obHeight" type="number" min="130" max="220" value="${p.height}" class="w-full text-lg font-extrabold text-slate-900 bg-transparent focus:outline-none tabular-nums" />
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-2.5 sm:p-3 shadow-sm min-w-0">
              <label for="obWeight" class="block text-[11px] font-bold text-slate-500 mb-1 truncate">Nặng (kg)</label>
              <input id="obWeight" type="number" min="35" max="180" step="0.5" value="${p.weight}" class="w-full text-lg font-extrabold text-slate-900 bg-transparent focus:outline-none tabular-nums" />
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-bold text-slate-700">Mục tiêu cân nặng</label>
            <div class="grid grid-cols-2 gap-2">
              ${[
                { v: -300, ic: '🌿', t: 'Giảm mỡ bền', s: '-300 kcal/ngày' },
                { v: -500, ic: '🔥', t: 'Giảm mỡ nhanh', s: '-500 kcal/ngày' },
                { v: 0, ic: '⚖️', t: 'Giữ cân khỏe', s: 'Đúng mức TDEE' },
                { v: 300, ic: '💪', t: 'Tăng cơ sạch', s: '+300 kcal/ngày' }
              ].map(g => {
                const on = Number(p.goal) === g.v;
                return `<button type="button" data-ob-goal="${g.v}" class="p-3 rounded-2xl border text-left transition active:scale-[0.98] ${on ? 'bg-brand-50 border-brand-600 ring-1 ring-brand-600' : 'bg-white border-slate-200'}"><span class="text-base">${g.ic}</span><p class="text-xs font-extrabold text-slate-900 mt-1">${g.t}</p><p class="text-[11px] text-slate-500">${g.s}</p></button>`;
              }).join('')}
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-bold text-slate-700">Mức độ vận động hàng tuần</label>
            <div class="space-y-1.5">
              ${[
                { v: 1.2, t: 'Ít vận động', s: 'Ngồi văn phòng, ít đi lại' },
                { v: 1.375, t: 'Vận động nhẹ', s: 'Tập 1–3 buổi/tuần hoặc đi bộ đều' },
                { v: 1.55, t: 'Vận động vừa', s: 'Tập gym/thể thao 3–5 buổi/tuần' },
                { v: 1.725, t: 'Vận động nhiều', s: 'Tập nặng 6–7 buổi/tuần' }
              ].map(a => {
                const on = Math.abs(Number(p.activity) - a.v) < 0.01;
                return `<button type="button" data-ob-act="${a.v}" class="w-full px-3.5 py-2.5 rounded-2xl border flex items-center justify-between text-left transition ${on ? 'bg-brand-50 border-brand-600 ring-1 ring-brand-600' : 'bg-white border-slate-200'}"><div><p class="text-xs font-extrabold text-slate-900">${a.t}</p><p class="text-[11px] text-slate-500">${a.s}</p></div><span class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${on ? 'bg-brand-600 text-white' : 'border border-slate-300 text-transparent'}">✓</span></button>`;
              }).join('')}
            </div>
          </div>
        `;
        area.querySelectorAll('[data-ob-gender]').forEach(b => b.addEventListener('click', () => { state.profile.gender = b.dataset.obGender; saveState(); renderOnboardingStep(); }));
        area.querySelectorAll('[data-ob-goal]').forEach(b => b.addEventListener('click', () => { state.profile.goal = Number(b.dataset.obGoal); saveState(); renderOnboardingStep(); }));
        area.querySelectorAll('[data-ob-act]').forEach(b => b.addEventListener('click', () => { state.profile.activity = Number(b.dataset.obAct); saveState(); renderOnboardingStep(); }));
        [['obAge', 'age'], ['obHeight', 'height'], ['obWeight', 'weight']].forEach(([id, key]) => {
          const inp = document.getElementById(id);
          if (inp) inp.addEventListener('input', e => { state.profile[key] = Number(e.target.value) || state.profile[key]; saveState(); updateObPreviewBar(); });
        });
      } else if (obStep === 2) {
        stepLbl.textContent = 'Bước 2 / 3 • Gu ăn uống & Dị ứng';
        nextBtn.textContent = 'Xem gợi ý chế độ ăn phù hợp →';
        const prefs = [
          { v: 'balanced', ic: '🍚', t: 'Hợp cơm Việt', s: 'Dễ nấu, dễ duy trì' },
          { v: 'muscle', ic: '💪', t: 'Gym & Giàu đạm', s: 'Tăng cơ, no lâu' },
          { v: 'fast-fat-loss', ic: '🥑', t: 'Giảm tinh bột', s: 'Siết mỡ nhanh' },
          { v: 'busy', ic: '⏱️', t: 'Bận rộn / Ít bữa', s: 'Gọn 2–3 bữa/ngày' },
          { v: 'heart-bp', ic: '❤️', t: 'Tim mạch / Huyết áp', s: 'Ít muối, giàu Kali' },
          { v: 'blood-sugar', ic: '🩸', t: 'Đường huyết ổn', s: 'Low-GI, không buồn ngủ' },
          { v: 'gut', ic: '🌿', t: 'Dạ dày / IBS', s: 'Êm bụng, ít đầy hơi' },
          { v: 'plant', ic: '🥗', t: 'Ăn chay / Thực vật', s: 'Thuần chay hoặc trứng sữa' }
        ];
        area.innerHTML = `
          <div class="space-y-1">
            <h2 class="text-xl font-extrabold text-slate-900 leading-snug">Bạn ưu tiên điều gì nhất?</h2>
            <p class="text-xs text-slate-500">NutriFlow sẽ chấm điểm 12 chế độ ăn và chỉ rõ ưu/nhược điểm từng loại ở bước tiếp theo.</p>
          </div>

          <div class="grid grid-cols-2 gap-2">
            ${prefs.map(pr => {
              const on = p.preference === pr.v;
              return `<button type="button" data-ob-pref="${pr.v}" class="p-3 rounded-2xl border text-left transition active:scale-[0.98] ${on ? 'bg-brand-50 border-brand-600 ring-1 ring-brand-600' : 'bg-white border-slate-200'}"><span class="text-lg">${pr.ic}</span><p class="text-xs font-extrabold text-slate-900 mt-1">${pr.t}</p><p class="text-[11px] text-slate-500 leading-tight mt-0.5">${pr.s}</p></button>`;
            }).join('')}
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-bold text-slate-700">Ngân sách ăn uống dự kiến / ngày</label>
            <div class="grid grid-cols-4 gap-1.5">
              ${[
                { v: 'all', t: 'Mọi mức' },
                { v: 'low', t: '< 70k' },
                { v: 'mid', t: '70–120k' },
                { v: 'high', t: '> 120k' }
              ].map(b => {
                const on = (p.budget || 'all') === b.v;
                return `<button type="button" data-ob-budget="${b.v}" class="py-2.5 px-2 rounded-xl border text-xs font-bold transition ${on ? 'bg-brand-600 border-brand-600 text-white' : 'bg-white border-slate-200 text-slate-700'}">${b.t}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="text-xs font-bold text-slate-700">Dị ứng hoặc kiêng tuyệt đối (nếu có)</label>
            <div class="flex flex-wrap gap-2">
              ${ALLERGENS.map(a => {
                const on = (p.allergens || []).includes(a.id);
                return `<button type="button" data-ob-alg="${a.id}" class="px-3 py-2 rounded-xl border text-xs font-bold transition ${on ? 'bg-rose-50 border-rose-400 text-rose-700' : 'bg-white border-slate-200 text-slate-700'}">${on ? '✕ ' : '+ '}${a.label}</button>`;
              }).join('')}
            </div>
          </div>
        `;
        area.querySelectorAll('[data-ob-pref]').forEach(b => b.addEventListener('click', () => { state.profile.preference = b.dataset.obPref; saveState(); renderOnboardingStep(); }));
        area.querySelectorAll('[data-ob-budget]').forEach(b => b.addEventListener('click', () => { state.profile.budget = b.dataset.obBudget; saveState(); renderOnboardingStep(); }));
        area.querySelectorAll('[data-ob-alg]').forEach(b => b.addEventListener('click', () => {
          const id = b.dataset.obAlg;
          const cur = state.profile.allergens || [];
          state.profile.allergens = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
          saveState(); renderOnboardingStep();
        }));
      } else {
        stepLbl.textContent = 'Bước 3 / 3 • Chọn Chế độ ăn';
        const ranked = getScoredDietsForOnboarding();
        if (!ranked.some(x => x.diet.id === state.selectedDietId)) state.selectedDietId = ranked[0].diet.id;
        // Default select Top 1 when entering step 3 cleanly if not explicitly picked
        const shownList = obShowAllDiets ? ranked : ranked.slice(0, 3);
        const m = calcMetrics();
        const activeDiet = getDiet(state.selectedDietId);
        nextBtn.textContent = `Bắt đầu thực đơn ${activeDiet.shortName} →`;

        area.innerHTML = `
          <div class="space-y-1">
            <h2 class="text-xl font-extrabold text-slate-900 leading-snug">Chế độ ăn phù hợp nhất với bạn</h2>
            <p class="text-xs text-slate-500">Xem rõ <strong>Ưu – Nhược điểm</strong> và <strong>chi phí/ngày</strong> trước khi chọn. Bạn có thể đổi chế độ bất cứ lúc nào.</p>
          </div>

          <div class="space-y-3">
            ${shownList.map(({ diet: d, score, conflictMsg }, idx) => {
              const dp = DIET_DEEP_PROFILES[d.id];
              const mac = calcMacros(m.targetKcal, d);
              const hh = Math.max(1, Number(state.householdSize) || 1);
              const dayCost = aggregateGroceriesV4(d.id, 'fortnight', 'd01').totalCost / 14 / hh;
              const selected = d.id === state.selectedDietId;
              return `
                <div data-ob-select-diet="${d.id}" class="cursor-pointer rounded-3xl p-4 transition active:scale-[0.99] space-y-2.5 ${selected ? 'bg-white border-2 border-brand-600 shadow-md ring-4 ring-brand-600/10' : 'bg-white border border-slate-200 shadow-sm hover:border-slate-300'}">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <div class="flex flex-wrap items-center gap-1.5">
                        ${idx === 0 ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-brand-600 text-white">★ Gợi ý #1</span>' : ''}
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700">Hợp ${score}%</span>
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${d.difficultyKey === 'easy' ? 'bg-emerald-50 text-emerald-700' : d.difficultyKey === 'medium' ? 'bg-amber-50 text-amber-800' : 'bg-rose-50 text-rose-700'}">${d.difficulty}</span>
                      </div>
                      <h3 class="text-base font-extrabold text-slate-900 mt-1 leading-tight">${d.name}</h3>
                    </div>
                    <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${selected ? 'bg-brand-600 text-white' : 'border-2 border-slate-300 text-transparent'}">✓</span>
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] bg-slate-50 rounded-xl px-3 py-1.5 border border-slate-100">
                    <span class="text-amber-600 font-bold">${dp ? '★'.repeat(dp.vnFitStars) + '☆'.repeat(5 - dp.vnFitStars) : ''} <span class="text-slate-600 font-medium">${dp ? dp.vnFitLabel : ''}</span></span>
                    <strong class="text-brand-700 tabular-nums">~${formatVnd(dayCost)}/ngày</strong>
                  </div>

                  <div class="space-y-1">
                    <div class="w-full h-2 rounded-full overflow-hidden flex bg-slate-100">
                      <div class="bg-sky-500 h-full" style="width:${d.macroRatio.carb}%"></div>
                      <div class="bg-emerald-500 h-full" style="width:${d.macroRatio.protein}%"></div>
                      <div class="bg-amber-400 h-full" style="width:${d.macroRatio.fat}%"></div>
                    </div>
                    <p class="text-[11px] text-slate-600 tabular-nums"><strong>${m.targetKcal.toLocaleString('vi-VN')} kcal:</strong> Carb ${mac.carbG}g (${d.macroRatio.carb}%) • Đạm ${mac.proteinG}g (${d.macroRatio.protein}%) • Béo ${mac.fatG}g (${d.macroRatio.fat}%)</p>
                  </div>

                  ${conflictMsg ? `<p class="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-2.5 py-1.5">⚠️ ${conflictMsg}</p>` : ''}

                  <div class="grid grid-cols-1 gap-1.5 text-xs">
                    <div class="rounded-xl bg-emerald-50/70 border border-emerald-200/80 px-3 py-2 text-emerald-950 leading-snug"><strong class="text-emerald-800">✓ Ưu điểm:</strong> ${dp ? dp.prosList[0] : d.pros}</div>
                    <div class="rounded-xl bg-amber-50/70 border border-amber-200/80 px-3 py-2 text-amber-950 leading-snug"><strong class="text-amber-900">⚠️ Nhược điểm:</strong> ${dp ? dp.consList[0] : d.medicalWarnings[0]}</div>
                  </div>

                  <div class="flex items-center justify-end pt-0.5">
                    <button type="button" data-ob-open-detail="${d.id}" class="text-xs font-bold text-brand-700 hover:text-brand-800 px-2.5 py-1 rounded-lg hover:bg-brand-50 transition">Xem chi tiết &amp; ai không nên theo ▸</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <button type="button" id="btnObToggleAllDiets" class="w-full py-2.5 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition">
            ${obShowAllDiets ? 'Thu gọn về Top 3 gợi ý ▴' : 'Xem tất cả 12 chế độ ăn (kèm ưu/nhược điểm) ▾'}
          </button>
        `;

        area.querySelectorAll('[data-ob-select-diet]').forEach(card => card.addEventListener('click', e => {
          if (e.target.closest('[data-ob-open-detail]')) return;
          state.selectedDietId = card.dataset.obSelectDiet;
          saveState(); renderOnboardingStep();
        }));
        area.querySelectorAll('[data-ob-open-detail]').forEach(btn => btn.addEventListener('click', e => {
          e.stopPropagation();
          openObDietDetail(btn.dataset.obOpenDetail);
        }));
        const tglAll = document.getElementById('btnObToggleAllDiets');
        if (tglAll) tglAll.addEventListener('click', () => { obShowAllDiets = !obShowAllDiets; renderOnboardingStep(); });
      }
      area.scrollTop = 0;
    }

    function openOnboarding(startStep = 1) {
      obStep = startStep;
      obShowAllDiets = false;
      const ov = document.getElementById('onboardingOverlay');
      if (ov) {
        ov.classList.remove('hidden');
        renderOnboardingStep();
        syncBodyScrollLock();
      }
    }

    function finishOnboarding(showWelcome = true) {
      state.hasCompletedOnboarding = true;
      state.mobileMealPane = 'meals';
      const cur = (state.memberProfiles || []).find(x => x.id === state.activeProfileId);
      if (cur) {
        cur.profile = structuredClone(state.profile);
        cur.selectedDietId = state.selectedDietId;
      }
      saveState();
      const ov = document.getElementById('onboardingOverlay');
      if (ov) ov.classList.add('hidden');
      closeObDietDetail();
      syncBodyScrollLock();
      updateHeaderSummary();
      switchTab('meals');
      if (showWelcome) {
        const d = getDiet(state.selectedDietId);
        showToast(`✨ Đã tạo thực đơn ${d.shortName} chuẩn ${calcMetrics().targetKcal.toLocaleString('vi-VN')} kcal/ngày!`);
      }
    }

    async function init() {
      document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

      // V34: Dark Mode with theme-color, Sheet Switch & Chart.js instance sync
      const applyTheme = () => {
        const isDark = !!state.darkMode;
        document.documentElement.classList.toggle('dark', isDark);
        const iconUse = document.getElementById('themeIconUse');
        if (iconUse) iconUse.setAttribute('href', isDark ? '#ico-sun' : '#ico-moon');
        const sheetDarkToggle = document.getElementById('toggleDarkInSheet');
        if (sheetDarkToggle) sheetDarkToggle.checked = isDark;
        const metaTheme = document.getElementById('metaThemeColor');
        if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0B0F0D' : '#F3EFE7');
        if (typeof Chart !== 'undefined') {
          const textCol = isDark ? '#cbd5e1' : '#475569';
          const gridCol = isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0';
          Chart.defaults.color = textCol;
          Chart.defaults.borderColor = gridCol;
          [macroChart, compareChart, weightChart].forEach(ch => {
            if (!ch) return;
            if (ch.options.plugins && ch.options.plugins.legend && ch.options.plugins.legend.labels) {
              ch.options.plugins.legend.labels.color = textCol;
            }
            if (ch.options.scales) {
              Object.values(ch.options.scales).forEach(sc => {
                if (sc.ticks) sc.ticks.color = textCol;
                if (sc.grid) sc.grid.color = gridCol;
              });
            }
            ch.update();
          });
        }
      };
      applyTheme();
      const handleThemeChange = (nextDark) => {
        state.darkMode = !!nextDark;
        saveState(); applyTheme();
        if (state.activeTab === 'calculator') renderCalculator();
        if (state.activeTab === 'compare') renderCompare();
        if (state.activeTab === 'progress') renderProgress();
      };
      document.getElementById('btnThemeToggle').addEventListener('click', () => handleThemeChange(!state.darkMode));
      const toggleDarkSheet = document.getElementById('toggleDarkInSheet');
      if (toggleDarkSheet) toggleDarkSheet.addEventListener('change', e => handleThemeChange(e.target.checked));

      const renderMemberProfiles = () => {
        const sel = document.getElementById('memberProfileSelect');
        if (!sel) return;
        if (!Array.isArray(state.memberProfiles) || !state.memberProfiles.length) {
          state.memberProfiles = [{ id: 'p1', label: 'Cá nhân (Mặc định)', profile: structuredClone(state.profile), selectedDietId: state.selectedDietId }];
          state.activeProfileId = 'p1';
        }
        sel.innerHTML = state.memberProfiles.map(mp => `<option value="${escapeHtml(mp.id)}">${escapeHtml(mp.label)}</option>`).join('');
        sel.value = state.activeProfileId || state.memberProfiles[0].id;
      };
      const syncCurrentToMember = () => {
        const cur = (state.memberProfiles || []).find(x => x.id === state.activeProfileId);
        if (cur) {
          cur.profile = structuredClone(state.profile);
          cur.selectedDietId = state.selectedDietId;
          cur.weightLogs = structuredClone(state.weightLogs || []);
          cur.waterLogs = structuredClone(state.waterLogs || {});
          cur.extraLogs = structuredClone(state.extraLogs || {});
          cur.checkedMeals = structuredClone(state.checkedMeals || {});
          cur.mealSwaps = structuredClone(state.mealSwaps || {});
          cur.dailyConsumedKcal = structuredClone(state.dailyConsumedKcal || {});
          cur.customGroceryItems = structuredClone(state.customGroceryItems || []);
          cur.ifWindowStart = state.ifWindowStart || '11:30';
        }
      };
      const loadMemberSnapshot = (target) => {
        state.activeProfileId = target.id;
        state.profile = structuredClone(target.profile);
        state.selectedDietId = target.selectedDietId || 'eat-clean';
        state.weightLogs = Array.isArray(target.weightLogs) ? structuredClone(target.weightLogs) : buildSampleWeightLogs();
        state.waterLogs = target.waterLogs ? structuredClone(target.waterLogs) : {};
        state.extraLogs = target.extraLogs ? structuredClone(target.extraLogs) : {};
        state.checkedMeals = target.checkedMeals ? structuredClone(target.checkedMeals) : {};
        state.mealSwaps = target.mealSwaps ? structuredClone(target.mealSwaps) : {};
        state.dailyConsumedKcal = target.dailyConsumedKcal ? structuredClone(target.dailyConsumedKcal) : {};
        state.customGroceryItems = Array.isArray(target.customGroceryItems) ? structuredClone(target.customGroceryItems) : [];
        state.ifWindowStart = target.ifWindowStart || '11:30';
      };
      renderMemberProfiles();

      document.getElementById('memberProfileSelect').addEventListener('change', e => {
        syncCurrentToMember();
        const target = state.memberProfiles.find(x => x.id === e.target.value);
        if (!target) return;
        loadMemberSnapshot(target);
        saveState(); updateHeaderSummary(); switchTab(state.activeTab || 'calculator');
        showToast(`Đã chuyển sang hồ sơ: ${target.label}`);
      });

      // Account & Settings Bottom Sheet: Open/Close, Rename Member, Two-tap Delete Member
      const accSheet = document.getElementById('accountSheet');
      const openAccountSheet = () => {
        const cur = (state.memberProfiles || []).find(x => x.id === state.activeProfileId);
        const inp = document.getElementById('inputRenameMember');
        if (inp && cur) inp.value = cur.label;
        const delBtn = document.getElementById('btnDeleteMember');
        if (delBtn) delBtn.classList.toggle('hidden', (state.memberProfiles || []).length <= 1);
        const sheetDark = document.getElementById('toggleDarkInSheet');
        if (sheetDark) sheetDark.checked = !!state.darkMode;
        if (accSheet) { accSheet.classList.remove('hidden'); syncBodyScrollLock(); }
      };
      const closeAccountSheet = () => { if (accSheet) accSheet.classList.add('hidden'); syncBodyScrollLock(); };
      const btnAccSheet = document.getElementById('btnAccountSheet');
      if (btnAccSheet) btnAccSheet.addEventListener('click', openAccountSheet);
      const btnCloseAcc = document.getElementById('btnCloseAccountSheet');
      if (btnCloseAcc) btnCloseAcc.addEventListener('click', closeAccountSheet);
      if (accSheet) accSheet.addEventListener('click', e => { if (e.target === accSheet) closeAccountSheet(); });
      document.getElementById('btnSaveMemberName').addEventListener('click', () => {
        const cur = (state.memberProfiles || []).find(x => x.id === state.activeProfileId);
        const val = (document.getElementById('inputRenameMember').value || '').trim();
        if (!cur || !val) return;
        cur.label = val;
        saveState(); renderMemberProfiles(); updateHeaderSummary(); closeAccountSheet();
        showToast(`Đã đổi tên hồ sơ thành "${val}"`);
      });
      armTwoTap(document.getElementById('btnDeleteMember'), 'Chạm lại để xóa hồ sơ này!', () => {
        if ((state.memberProfiles || []).length <= 1) return;
        state.memberProfiles = state.memberProfiles.filter(x => x.id !== state.activeProfileId);
        loadMemberSnapshot(state.memberProfiles[0]);
        saveState(); renderMemberProfiles(); updateHeaderSummary(); switchTab(state.activeTab || 'calculator');
        closeAccountSheet();
        showToast(`Đã xóa hồ sơ và chuyển về ${state.memberProfiles[0].label}.`);
      });

      // Quick Jump to Fridge from Tab 4
      document.getElementById('btnUnhideAll').addEventListener('click', () => {
        state.hiddenRecipes = [];
        saveState(); renderMeals();
        closeAccountSheet();
        showToast('Đã hiện lại toàn bộ các món ăn đã ẩn.');
      });
      document.getElementById('btnResetCustomPrices').addEventListener('click', () => {
        state.customPrices = {};
        syncCustomPricesAndRecipes(); saveState(); renderDatabase();
        showToast('Đã khôi phục toàn bộ giá nguyên liệu về mức tham khảo mặc định.');
      });
      document.getElementById('btnJumpFridge').addEventListener('click', () => {
        state.dbMode = 'fridge';
        saveState(); switchTab('database');
      });

      // Custom Family Recipe Creator & Editor Logic
      let crDraftItems = [];
      let editingCustomRecipeId = null;
      const crCard = document.getElementById('customRecipeCard');
      const crSel = document.getElementById('crIngSelect');
      if (crSel) {
        Object.entries(INGREDIENTS)
          .filter(([, o]) => o.cat !== 'Món ăn hàng quán')
          .sort((a, b) => a[1].name.localeCompare(b[1].name, 'vi'))
          .forEach(([id, o]) => {
            const opt = document.createElement('option');
            opt.value = id; opt.textContent = `${o.name} (${o.per100g.kcal} kcal/100g)`;
            crSel.appendChild(opt);
          });
      }
      const renderCrPreview = () => {
        const box = document.getElementById('crItemsPreview');
        const statsEl = document.getElementById('crLiveStats');
        box.innerHTML = crDraftItems.map((it, idx) => `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 font-semibold">${INGREDIENTS[it.ingId].name} (${it.grams}g)<button type="button" data-rm-cr="${idx}" class="text-rose-600 font-bold ml-0.5">×</button></span>`).join('');
        box.querySelectorAll('[data-rm-cr]').forEach(b => b.addEventListener('click', () => { crDraftItems.splice(Number(b.dataset.rmCr), 1); renderCrPreview(); }));
        if (!crDraftItems.length) { statsEl.textContent = 'Chưa có nguyên liệu nào.'; return; }
        const st = computeRecipeStats({ id: 'tmp', title: 'tmp', region: 'Phổ biến', sourceType: 'home', prepMins: 20, slots: ['lunch', 'dinner'], diets: ['eat-clean'], diningTip: '', steps: ['Chế biến theo khẩu vị gia đình.'], healthTips: { lowSalt: 'Nêm nhạt vừa ăn.', lowOil: 'Hạn chế dầu chiên.' }, items: crDraftItems });
        statsEl.textContent = `Ước tính: ${st.kcal} kcal • C ${st.carb}g P ${st.protein}g F ${st.fat}g • ~${formatVnd(st.costVnd)}`;
      };
      const openCustomRecipeEditor = (rec = null) => {
        const cardTitleEl = document.getElementById('crCardTitle');
        const submitBtnEl = document.getElementById('btnCrSubmit');
        if (rec) {
          editingCustomRecipeId = rec.id;
          document.getElementById('crTitle').value = (rec.title || '').replace(/^⭐\s*/, '');
          document.getElementById('crRegion').value = rec.region || 'Phổ biến';
          document.getElementById('crSlot').value = (rec.slots || []).includes('breakfast') ? 'breakfast' : ((rec.slots || []).includes('snack') ? 'snack' : 'main');
          crDraftItems = structuredClone(rec.items || []);
          if (cardTitleEl) cardTitleEl.textContent = '✏️ Chỉnh sửa món tủ gia đình';
          if (submitBtnEl) submitBtnEl.textContent = 'Cập nhật món';
        } else {
          editingCustomRecipeId = null;
          document.getElementById('crTitle').value = '';
          document.getElementById('crRegion').value = 'Phổ biến';
          document.getElementById('crSlot').value = 'main';
          crDraftItems = [];
          if (cardTitleEl) cardTitleEl.textContent = '🍳 Tạo món tủ gia đình (tự tính calo, macro, vi chất & giá VND)';
          if (submitBtnEl) submitBtnEl.textContent = 'Lưu món vào kho';
        }
        renderCrPreview();
        crCard.classList.remove('hidden');
        crCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      window._openCustomRecipeEditor = openCustomRecipeEditor;
      document.getElementById('btnToggleCustomRecipe').addEventListener('click', () => {
        if (crCard.classList.contains('hidden')) openCustomRecipeEditor(null);
        else { editingCustomRecipeId = null; crCard.classList.add('hidden'); }
      });
      document.getElementById('btnCloseCustomRecipe').addEventListener('click', () => {
        editingCustomRecipeId = null;
        crCard.classList.add('hidden');
      });
      document.getElementById('btnCrAddIng').addEventListener('click', () => {
        const ingId = crSel.value;
        const grams = Math.max(5, Math.min(1000, Number(document.getElementById('crIngGrams').value) || 100));
        if (!ingId || !INGREDIENTS[ingId]) return;
        crDraftItems.push({ ingId, grams });
        renderCrPreview();
      });
      document.getElementById('customRecipeForm').addEventListener('submit', e => {
        e.preventDefault();
        const title = (document.getElementById('crTitle').value || '').trim();
        if (!title || !crDraftItems.length) { showToast('Vui lòng nhập tên món và thêm ít nhất 1 nguyên liệu.'); return; }
        const slotsVal = (document.getElementById('crSlot') && document.getElementById('crSlot').value === 'breakfast') ? ['breakfast'] : ((document.getElementById('crSlot') && document.getElementById('crSlot').value === 'snack') ? ['snack'] : ['lunch', 'dinner']);
        const regionVal = document.getElementById('crRegion').value || 'Phổ biến';
        if (!Array.isArray(state.customRecipes)) state.customRecipes = [];
        const existingIdx = editingCustomRecipeId ? state.customRecipes.findIndex(x => x.id === editingCustomRecipeId) : -1;
        if (existingIdx >= 0) {
          state.customRecipes[existingIdx] = {
            ...state.customRecipes[existingIdx],
            title: `⭐ ${title}`,
            region: regionVal,
            slots: slotsVal,
            items: structuredClone(crDraftItems)
          };
          showToast(`Đã cập nhật món "${title}"!`);
        } else {
          const newRec = {
            id: `custom_${Date.now()}`,
            title: `⭐ ${title}`,
            region: regionVal,
            sourceType: 'home',
            prepMins: 20,
            slots: slotsVal,
            diets: ['eat-clean', state.selectedDietId],
            diningTip: '',
            steps: ['Sơ chế sạch các nguyên liệu đã chọn.', 'Chế biến chín đều, ưu tiên hấp/luộc/áp chảo ít dầu.', 'Nêm gia vị nhạt vừa ăn và thưởng thức nóng.'],
            healthTips: { lowSalt: 'Giảm một nửa lượng muối/nước mắm thông thường.', lowOil: 'Dùng chảo chống dính hoặc nồi chiên không dầu.' },
            items: structuredClone(crDraftItems)
          };
          state.customRecipes.push(newRec);
          showToast(`Đã lưu món gia đình "${title}" vào kho!`);
        }
        editingCustomRecipeId = null;
        syncCustomPricesAndRecipes();
        saveState();
        crDraftItems = [];
        document.getElementById('crTitle').value = '';
        renderCrPreview();
        crCard.classList.add('hidden');
        state.dbMode = 'recipes';
        renderDatabase();
      });

      document.getElementById('btnAddMember').addEventListener('click', () => {
        if ((state.memberProfiles || []).length >= 4) { showToast('Tối đa 4 hồ sơ thành viên trong nhóm nhỏ.'); return; }
        syncCurrentToMember();
        const n = state.memberProfiles.length + 1;
        const newId = `p${Date.now()}`;
        const presets = [
          { label: `Thành viên ${n} (Nữ • Eat Clean)`, profile: { gender: 'female', age: 27, height: 160, weight: 54, activity: 1.375, goal: -300, preference: 'balanced', budget: 'mid', allergens: [] }, selectedDietId: 'eat-clean' },
          { label: `Thành viên ${n} (Nam • Tăng cơ)`, profile: { gender: 'male', age: 30, height: 174, weight: 72, activity: 1.55, goal: 300, preference: 'muscle', budget: 'mid', allergens: [] }, selectedDietId: 'high-protein' },
          { label: `Thành viên ${n} (Low-GI • Nhẹ nhàng)`, profile: { gender: 'female', age: 45, height: 158, weight: 58, activity: 1.2, goal: -200, preference: 'blood-sugar', budget: 'low', allergens: [] }, selectedDietId: 'low-gi' }
        ];
        const pick = presets[(n - 2) % presets.length];
        const newMember = { id: newId, ...pick, weightLogs: buildSampleWeightLogs(), waterLogs: {}, extraLogs: {}, checkedMeals: {}, mealSwaps: {}, dailyConsumedKcal: {}, customGroceryItems: [], ifWindowStart: '11:30' };
        state.memberProfiles.push(newMember);
        loadMemberSnapshot(newMember);
        saveState(); renderMemberProfiles(); updateHeaderSummary(); renderCalculator(); renderMeals();
        showToast(`Đã tạo hồ sơ mới: ${pick.label}`);
      });


      const renderGuideTab = () => {
        const cur = state.guideTab || 'party';
        const box = document.getElementById('guideTabContent');
        if (box) box.innerHTML = GUIDE_CONTENT[cur] || GUIDE_CONTENT.party;
        document.querySelectorAll('.guide-tab-btn').forEach(btn => {
          const on = btn.dataset.guideTab === cur;
          btn.className = `guide-tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${on ? 'bg-brand-600 text-white' : 'text-slate-700 hover:bg-slate-200'}`;
        });
      };
      renderGuideTab();
      document.querySelectorAll('.guide-tab-btn').forEach(btn => btn.addEventListener('click', () => {
        state.guideTab = btn.dataset.guideTab;
        saveState(); renderGuideTab();
      }));

      document.getElementById('btnToggleMealFilters').addEventListener('click', () => {
        state.mealFiltersOpen = !state.mealFiltersOpen;
        saveState(); renderMeals();
      });

      document.querySelectorAll('.mobile-pane-btn').forEach(btn => btn.addEventListener('click', () => {
        state.mobileMealPane = btn.dataset.mobileMealPane;
        saveState(); renderMeals();
      }));

      document.getElementById('btnWaterPlus').addEventListener('click', () => {
        if (!state.waterLogs) state.waterLogs = {};
        const dk = getActiveLogDate();
        state.waterLogs[dk] = Math.min(6000, ((state.waterLogs[dk] ?? state.waterLogs[state.selectedDay] ?? 0) + 250));
        updateWaterTrackerDom(dk);
        saveState();
      });
      document.getElementById('btnWaterMinus').addEventListener('click', () => {
        if (!state.waterLogs) state.waterLogs = {};
        const dk = getActiveLogDate();
        state.waterLogs[dk] = Math.max(0, ((state.waterLogs[dk] ?? state.waterLogs[state.selectedDay] ?? 0) - 250));
        updateWaterTrackerDom(dk);
        saveState();
      });

      // V28: Calendar Date Picker, Sync Kcal -> Progress & Custom Grocery Form
      const mealCalEl = document.getElementById('mealCalendarDate');
      if (mealCalEl) mealCalEl.addEventListener('change', e => {
        if (!e.target.value) return;
        state.selectedDate = e.target.value;
        state.selectedDay = getDayKeyForDate(state.selectedDate);
        const dObj = DAYS.find(d => d.key === state.selectedDay);
        if (dObj) state.selectedWeek = dObj.week;
        saveState(); renderMeals();
      });
      const btnToday = document.getElementById('btnMealToday');
      if (btnToday) btnToday.addEventListener('click', () => {
        state.selectedDate = getTodayStr();
        state.selectedDay = getDayKeyForDate(state.selectedDate);
        const dObj = DAYS.find(d => d.key === state.selectedDay);
        if (dObj) state.selectedWeek = dObj.week;
        saveState(); renderMeals(); showToast(`Đã chuyển về hôm nay (${state.selectedDate}).`);
      });
      const btnSyncKcal = document.getElementById('btnSyncKcalToProgress');
      if (btnSyncKcal) btnSyncKcal.addEventListener('click', () => {
        const dk = getActiveLogDate();
        const kcal = (state.dailyConsumedKcal && state.dailyConsumedKcal[dk]) || 0;
        if (kcal < 400) { showToast('Hãy tick ít nhất 1 bữa đã ăn trước khi đồng bộ sang Adaptive TDEE.'); return; }
        const idx = state.weightLogs.findIndex(x => x.date === dk);
        if (idx >= 0) state.weightLogs[idx].calories = kcal;
        else state.weightLogs.push({ date: dk, weight: Number(state.profile.weight) || 68, calories: kcal });
        saveState(); updateHeaderSummary();
        showToast(`Đã đồng bộ ${kcal.toLocaleString('vi-VN')} kcal (${dk}) sang Cân nặng & Adaptive TDEE!`);
      });
      const cgForm = document.getElementById('customGroceryForm');
      if (cgForm) cgForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = (document.getElementById('customGroceryName').value || '').trim();
        const price = Math.max(0, Number(document.getElementById('customGroceryPrice').value) || 0);
        if (!name) return;
        if (!Array.isArray(state.customGroceryItems)) state.customGroceryItems = [];
        state.customGroceryItems.push({ id: `cg_${Date.now()}`, name, price, done: false });
        document.getElementById('customGroceryName').value = '';
        document.getElementById('customGroceryPrice').value = '';
        saveState(); renderMeals(); showToast(`Đã thêm "${name}" vào phiếu đi chợ.`);
      });

      const nutSearchEl = document.getElementById('nutSearchInput');
    if (nutSearchEl) nutSearchEl.addEventListener('input', e => {
      state.nutSearchQuery = e.target.value;
      renderNutrients();
    });
    document.querySelectorAll('.nut-grp-btn').forEach(btn => btn.addEventListener('click', () => {
        state.nutGroupFilter = btn.dataset.nutGroup;
        saveState(); renderNutrients();
      }));
      const sfSel = document.getElementById('singleFoodInspectSelect');
      if (sfSel) sfSel.addEventListener('change', e => {
        state.inspectFoodId = e.target.value;
        saveState(); renderSingleFoodInspector();
      });
      const moreSheet = document.getElementById('mobileMoreSheet');
    const closeMoreSheet = () => { if (moreSheet) moreSheet.classList.add('hidden'); syncBodyScrollLock(); };
    document.querySelectorAll('.mob-tab-btn').forEach(btn => btn.addEventListener('click', () => {
      const mt = btn.dataset.mobileTab;
      if (mt === 'more') {
        if (moreSheet) { moreSheet.classList.remove('hidden'); syncBodyScrollLock(); }
        return;
      }
      if (mt === 'grocery') {
        state.mobileMealPane = 'grocery';
        saveState();
        switchTab('meals');
        return;
      }
      if (mt === 'meals') {
        state.mobileMealPane = 'meals';
        saveState();
        switchTab('meals');
        return;
      }
      if (mt === 'fridge') {
        state.dbMode = 'fridge';
        saveState();
        switchTab('database');
        return;
      }
      switchTab(mt);
    }));

    // V29: iOS Today Strip & Fridge Bottom Sheet listeners
    const btnIosCtrl = document.getElementById('btnIosToggleControls');
    if (btnIosCtrl) btnIosCtrl.addEventListener('click', () => {
      state.iosControlsOpen = !state.iosControlsOpen;
      saveState(); renderMeals();
    });
    const btnIosW = document.getElementById('btnIosQuickWater');
    if (btnIosW) btnIosW.addEventListener('click', () => {
      document.getElementById('btnWaterPlus').click();
      showToast('💧 +250ml nước uống!');
    });
    const btnIosWM = document.getElementById('btnIosWaterMinus');
    if (btnIosWM) btnIosWM.addEventListener('click', () => {
      document.getElementById('btnWaterMinus').click();
    });

    // V34 Progressive Disclosure Sheets: Extra Log, Daily Audit, Meal Action, Grocery Hide-Bought & More Account
    const extraSheet = document.getElementById('extraLogSheet');
    const closeExtraSheet = () => { if (extraSheet) extraSheet.classList.add('hidden'); syncBodyScrollLock(); };
    const btnOpenExtra = document.getElementById('btnOpenExtraSheet');
    if (btnOpenExtra && extraSheet) btnOpenExtra.addEventListener('click', () => { extraSheet.classList.remove('hidden'); syncBodyScrollLock(); });
    const btnCloseExtra = document.getElementById('btnCloseExtraSheet');
    if (btnCloseExtra) btnCloseExtra.addEventListener('click', closeExtraSheet);
    if (extraSheet) extraSheet.addEventListener('click', e => { if (e.target === extraSheet) closeExtraSheet(); });

    const auditSheet = document.getElementById('dailyAuditSheet');
    const openDailyAudit = () => { if (auditSheet) { auditSheet.classList.remove('hidden'); syncBodyScrollLock(); } };
    const closeDailyAudit = () => { if (auditSheet) auditSheet.classList.add('hidden'); syncBodyScrollLock(); };
    const btnOpenAudit = document.getElementById('btnOpenDailyAuditSheet');
    if (btnOpenAudit) btnOpenAudit.addEventListener('click', openDailyAudit);
    const btnOpenAuditDesk = document.getElementById('btnOpenAuditDesktop');
    if (btnOpenAuditDesk) btnOpenAuditDesk.addEventListener('click', openDailyAudit);
    const btnCloseAudit = document.getElementById('btnCloseDailyAuditSheet');
    if (btnCloseAudit) btnCloseAudit.addEventListener('click', closeDailyAudit);
    if (auditSheet) auditSheet.addEventListener('click', e => { if (e.target === auditSheet) closeDailyAudit(); });

    const btnSyncMob = document.getElementById('btnSyncKcalMobile');
    if (btnSyncMob) btnSyncMob.addEventListener('click', () => {
      const b = document.getElementById('btnSyncKcalToProgress');
      if (b) b.click();
    });

    const mealActSheet = document.getElementById('mealActionSheet');
    const btnCloseMealAct = document.getElementById('btnCloseMealAction');
    if (btnCloseMealAct && mealActSheet) btnCloseMealAct.addEventListener('click', () => { mealActSheet.classList.add('hidden'); syncBodyScrollLock(); });
    if (mealActSheet) mealActSheet.addEventListener('click', e => { if (e.target === mealActSheet) { mealActSheet.classList.add('hidden'); syncBodyScrollLock(); } });

    const btnHideBought = document.getElementById('btnToggleHideBought');
    if (btnHideBought) btnHideBought.addEventListener('click', () => {
      state.hideBoughtGroceries = !state.hideBoughtGroceries;
      applyGroceryHideBoughtFilter();
      saveState();
    });

    const btnMoreAcc = document.getElementById('btnMoreOpenAccount');
    if (btnMoreAcc) btnMoreAcc.addEventListener('click', () => {
      closeMoreSheet();
      openAccountSheet();
    });
    const fSheet = document.getElementById('fridgePickerSheet');
    const closeFridgeSheet = () => { if (fSheet) fSheet.classList.add('hidden'); syncBodyScrollLock(); };
    const btnCloseFP = document.getElementById('btnCloseFridgePicker');
    if (btnCloseFP) btnCloseFP.addEventListener('click', closeFridgeSheet);
    const btnDoneFP = document.getElementById('btnFridgeSheetDone');
    if (btnDoneFP) btnDoneFP.addEventListener('click', closeFridgeSheet);
    if (fSheet) fSheet.addEventListener('click', e => { if (e.target === fSheet) closeFridgeSheet(); });
    const btnClrFP = document.getElementById('btnFridgeSheetClear');
    if (btnClrFP) btnClrFP.addEventListener('click', () => { state.fridgeItems = []; saveState(); renderDatabase(); });
    const fSheetSearch = document.getElementById('fridgeSheetSearch');
    if (fSheetSearch) fSheetSearch.addEventListener('input', e => {
      state.fridgeSearch = e.target.value;
      renderDatabase();
    });
    const btnCloseMore = document.getElementById('btnCloseMoreSheet');
    if (btnCloseMore) btnCloseMore.addEventListener('click', closeMoreSheet);
    if (moreSheet) moreSheet.addEventListener('click', e => { if (e.target === moreSheet) closeMoreSheet(); });
    document.querySelectorAll('[data-sheet-tab]').forEach(btn => btn.addEventListener('click', () => {
      const st = btn.dataset.sheetTab;
      closeMoreSheet();
      if (st === 'database_all') {
        state.dbMode = 'recipes';
        saveState();
        switchTab('database');
      } else {
        switchTab(st);
      }
    }));
      let _lastViewportIsMobile = window.innerWidth < 768;
      window.addEventListener('resize', () => {
        const nowMobile = window.innerWidth < 768;
        if (state.activeTab === 'meals') renderMeals();
        if (nowMobile !== _lastViewportIsMobile) {
          if (state.activeTab === 'compare') renderCompare();
          if (state.activeTab === 'progress') renderProgress();
          if (state.activeTab === 'database') renderDatabase();
        }
        _lastViewportIsMobile = nowMobile;
      });

      document.querySelectorAll('.gender-btn').forEach(btn => btn.addEventListener('click', () => { state.profile.gender = btn.dataset.gender; saveState(); renderCalculator(); }));

      const bindProfile = (id, key, isNum) => {
        document.getElementById(id).addEventListener('input', e => {
          state.profile[key] = isNum ? Number(e.target.value) : e.target.value;
          saveState(); renderCalculator();
        });
      };
      bindProfile('inputAge', 'age', true);
      bindProfile('inputHeight', 'height', true);
      bindProfile('inputWeight', 'weight', true);
      bindProfile('inputActivity', 'activity', true);
      bindProfile('inputGoal', 'goal', true);
      bindProfile('inputPreference', 'preference', false);
      bindProfile('inputBudget', 'budget', false);

      document.getElementById('macroDietSelect').addEventListener('change', e => { state.selectedDietId = e.target.value; saveState(); renderCalculator(); });
      document.getElementById('btnGoCompare').addEventListener('click', () => switchTab('compare'));
      document.querySelectorAll('#compareFilterBar .filter-pill').forEach(btn => btn.addEventListener('click', () => { state.compareFilter = btn.dataset.filter; saveState(); renderCompare(); }));

      document.getElementById('mealDietSelect').addEventListener('change', e => { state.selectedDietId = e.target.value; saveState(); updateHeaderSummary(); renderMeals(); });
      document.getElementById('mealRegionFilter').addEventListener('change', e => { state.mealRegionFilter = e.target.value; saveState(); renderMeals(); });
      const strictRegCb = document.getElementById('toggleStrictRegion');
      if (strictRegCb) strictRegCb.addEventListener('change', e => { state.strictRegionOnly = e.target.checked; saveState(); renderMeals(); });
      document.getElementById('mealSourceFilter').addEventListener('change', e => { state.mealSourceFilter = e.target.value; saveState(); renderMeals(); });
      document.getElementById('mealBudgetFilter').addEventListener('change', e => { state.profile.budget = e.target.value; saveState(); renderMeals(); });
      document.querySelectorAll('[data-grocery-scope]').forEach(btn => btn.addEventListener('click', () => { state.groceryScope = btn.dataset.groceryScope; saveState(); renderMeals(); }));

      // V7 Phase 1 Events: Auto Scale, Household Size, Print, Extra Food/Drink Log, Backup/Restore, DB Filters
      document.getElementById('toggleAutoScale').addEventListener('change', e => {
        state.autoScalePortions = e.target.checked;
        saveState(); renderMeals();
        showToast(state.autoScalePortions ? 'Đã bật tự căn khẩu phần bám sát TDEE.' : 'Đã chuyển về khẩu phần tiêu chuẩn 1×.');
      });

      document.getElementById('householdSizeSelect').addEventListener('change', e => {
        state.householdSize = Math.max(1, Math.min(4, Number(e.target.value) || 1));
        saveState(); renderMeals();
        showToast(`Đã cập nhật danh sách đi chợ cho ${state.householdSize} người ăn.`);
      });

      document.getElementById('btnPrintGrocery').addEventListener('click', () => {
        window.print();
      });

      const addExtraLogItem = (ingId, grams) => {
        const ing = INGREDIENTS[ingId];
        if (!ing) return;
        const g = Math.max(10, Math.min(2000, Number(grams) || 100));
        const f = g / 100;
        const entry = {
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          ingId, name: ing.name, grams: g,
          kcal: Math.round(ing.per100g.kcal * f),
          addedSugar: +((ing.addedSugar || 0) * f).toFixed(1),
          costVnd: Math.round((ing.pricePer100g * f) / 1000) * 1000,
          micro: {
            fiber: +(ing.per100g.fiber * f).toFixed(1),
            sodium: Math.round(ing.per100g.sodium * f),
            potassium: Math.round(ing.per100g.potassium * f),
            magnesium: Math.round(ing.per100g.magnesium * f),
            iron: +(ing.per100g.iron * f).toFixed(1),
            b12: +(ing.per100g.b12 * f).toFixed(1),
            omega3: +(ing.per100g.omega3 * f).toFixed(1),
            calcium: Math.round((ing.per100g.calcium || 0) * f),
            vitD: +((ing.per100g.vitD || 0) * f).toFixed(1),
            zinc: +((ing.per100g.zinc || 0) * f).toFixed(1),
            folate: Math.round((ing.per100g.folate || 0) * f),
            satFat: +((ing.per100g.satFat || 0) * f).toFixed(1),
            cholesterol: Math.round((ing.per100g.cholesterol || 0) * f),
            vitC: Math.round((ing.per100g.vitC || 0) * f),
            vitA: Math.round((ing.per100g.vitA || 0) * f),
            vitE: +((ing.per100g.vitE || 0) * f).toFixed(1),
            vitK: Math.round((ing.per100g.vitK || 0) * f),
            vitB1: +((ing.per100g.vitB1 || 0) * f).toFixed(2),
            vitB6: +((ing.per100g.vitB6 || 0) * f).toFixed(2),
            iodine: Math.round((ing.per100g.iodine || 0) * f),
            selenium: +((ing.per100g.selenium || 0) * f).toFixed(1),
            choline: Math.round((ing.per100g.choline || 0) * f),
            phosphorus: Math.round((ing.per100g.phosphorus || 0) * f),
            addedSugar: +((ing.addedSugar || 0) * f).toFixed(1),
            netCarb: Math.max(0, Math.round((ing.per100g.carb - ing.per100g.fiber) * f))
          }
        };
        if (!state.extraLogs) state.extraLogs = {};
        const exDate = getActiveLogDate();
        if (!Array.isArray(state.extraLogs[exDate])) state.extraLogs[exDate] = [];
        state.extraLogs[exDate].push(entry);
        saveState(); renderMeals();
        showToast(`Đã cộng ${entry.name} (+${entry.kcal} kcal) vào ngày hôm nay.`);
      };

      document.querySelectorAll('[data-quick-extra]').forEach(btn => {
        btn.addEventListener('click', () => addExtraLogItem(btn.dataset.quickExtra, Number(btn.dataset.quickG)));
      });

      document.getElementById('extraLogForm').addEventListener('submit', e => {
        e.preventDefault();
        addExtraLogItem(document.getElementById('extraIngSelect').value, Number(document.getElementById('extraGramsInput').value));
      });

      document.getElementById('btnBackupJson').addEventListener('click', () => {
        syncCurrentToMemberSnapshot();
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `nutriflow_v36_backup_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Đã tải xuống file sao lưu JSON!');
      });

      document.getElementById('btnRestoreJson').addEventListener('click', () => document.getElementById('inputRestoreJson').click());
      document.getElementById('inputRestoreJson').addEventListener('change', e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            if (!parsed || typeof parsed !== 'object' || !parsed.profile) throw new Error('Invalid format');
            state = {
              ...structuredClone(DEFAULT_STATE),
              ...parsed,
              profile: { ...DEFAULT_STATE.profile, ...parsed.profile, allergens: Array.isArray(parsed.profile.allergens) ? parsed.profile.allergens : [] },
              weightLogs: Array.isArray(parsed.weightLogs) ? parsed.weightLogs : buildSampleWeightLogs()
            };
            normalizeActiveDateOnBoot();
            syncCustomPricesAndRecipes(); saveState(true); renderMemberProfiles(); applyTheme(); updateHeaderSummary();
            const smCb = document.getElementById('toggleStartOnMeals'); if (smCb) smCb.checked = !!state.startOnMeals;
            switchTab(state.activeTab || 'calculator');
            showToast('Đã khôi phục dữ liệu từ file sao lưu JSON!');
          } catch (err) {
            showToast('File JSON không hợp lệ, vui lòng chọn đúng file sao lưu NutriFlow.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });

      document.getElementById('dbCatFilter').addEventListener('change', e => { state.dbCat = e.target.value; saveState(); renderDatabase(); });
      document.getElementById('btnDbLowGi').addEventListener('click', () => { state.dbLowGi = !state.dbLowGi; saveState(); renderDatabase(); });
      document.getElementById('btnDbLowFodmap').addEventListener('click', () => { state.dbLowFodmap = !state.dbLowFodmap; saveState(); renderDatabase(); });
      document.getElementById('btnDbUnder35k').addEventListener('click', () => { state.dbUnder35k = !state.dbUnder35k; saveState(); renderDatabase(); });

      document.getElementById('btnCopyGrocery').addEventListener('click', () => {
        const diet = getDiet(state.selectedDietId);
        const dayObj = DAYS.find(d => d.key === state.selectedDay) || DAYS[0];
        const { grouped, totalCost } = aggregateGroceriesV4(diet.id, state.groceryScope, state.selectedDay);
        const hhTxt = (state.householdSize || 1) > 1 ? ` • ${state.householdSize} người` : '';
        const prep3Days = getPrep3Days(state.selectedDay);
        const scopeTitle = state.groceryScope === 'fortnight'
          ? `🛒 PHIẾU ĐI CHỢ 14 NGÀY (${diet.shortName}${hhTxt})`
          : (state.groceryScope === 'week'
            ? `🛒 PHIẾU ĐI CHỢ TUẦN ${state.selectedWeek || 1} (${diet.shortName}${hhTxt})`
            : (state.groceryScope === 'prep3'
              ? `🍱 MEAL PREP 3 NGÀY (${prep3Days[0].short}–${prep3Days[2].short} • ${diet.shortName}${hhTxt})`
              : `🛒 ĐI CHỢ ${dayObj.label.toUpperCase()} (${diet.shortName}${hhTxt})`));
        const cgTotalZalo = (state.customGroceryItems || []).filter(x => !x.done).reduce((s, x) => s + (Number(x.price) || 0), 0);
        const lines = [scopeTitle, `💰 Dự toán: ~${formatVnd(totalCost + cgTotalZalo)}`];
        CAT_ORDER.forEach(cat => {
          if (grouped[cat] && grouped[cat].length) {
            lines.push(`\n📌 ${cat.toUpperCase()}`);
            grouped[cat].forEach(it => {
              const rawNote = it.ingObj.yieldFactor && it.ingObj.yieldFactor !== 1 ? ` (Mua sống ~${Math.round(it.grams / it.ingObj.yieldFactor)}g)` : '';
              lines.push(`• ${it.name}: ${formatGramsAndVn(it.ingObj, it.grams)}${rawNote} — ${formatVnd(it.costVnd)}`);
            });
          }
        });
        const cgExtras = (state.customGroceryItems || []).filter(x => !x.done);
        if (cgExtras.length) {
          lines.push('\n📌 ĐỒ MUA THÊM NGOÀI THỰC ĐƠN');
          cgExtras.forEach(x => lines.push(`• ${x.name}${x.price > 0 ? ` — ${formatVnd(x.price)}` : ''}`));
        }
        lines.push('\n— Tạo bởi NutriFlow V36');
        copyText(lines.join('\n'), 'Đã sao chép phiếu đi chợ chuẩn Zalo — chỉ cần dán vào nhóm!');
      });

      document.getElementById('weightLogForm').addEventListener('submit', e => {
        e.preventDefault();
        const date = document.getElementById('logDate').value;
        const weight = Number(document.getElementById('logWeight').value);
        const calories = Number(document.getElementById('logCalories').value);
        if (!date || !weight || !calories) return;
        const idx = state.weightLogs.findIndex(x => x.date === date);
        if (idx >= 0) state.weightLogs[idx] = { date, weight, calories };
        else state.weightLogs.push({ date, weight, calories });
        state.profile.weight = weight;
        saveState(); updateHeaderSummary(); renderProgress();
        showToast(`Đã lưu cân nặng ${weight} kg ngày ${date}.`);
      });

      document.getElementById('btnToggleAdaptive').addEventListener('click', () => {
        if (!computeAdaptiveStats().valid) return;
        state.useAdaptiveTdee = !state.useAdaptiveTdee;
        saveState(); updateHeaderSummary(); renderProgress();
        showToast(state.useAdaptiveTdee ? 'Đã áp dụng Adaptive TDEE cho toàn bộ ứng dụng!' : 'Đã quay lại dùng TDEE công thức.');
      });
      document.getElementById('btnLoadSampleLogs').addEventListener('click', () => { state.weightLogs = buildSampleWeightLogs(); saveState(); updateHeaderSummary(); renderProgress(); showToast('Đã nạp lại dữ liệu mẫu 14 ngày.'); });
      armTwoTap(document.getElementById('btnClearLogs'), 'Chạm lại để xóa sạch nhật ký!', () => {
        state.weightLogs = []; state.useAdaptiveTdee = false; saveState(true); updateHeaderSummary(); renderProgress();
        showToast('Đã xóa toàn bộ nhật ký cân nặng.');
      });

      document.querySelectorAll('.db-mode-btn').forEach(btn => btn.addEventListener('click', () => { state.dbMode = btn.dataset.dbMode; saveState(); renderDatabase(); }));
      document.querySelectorAll('.week-btn').forEach(btn => btn.addEventListener('click', () => {
        state.selectedWeek = Number(btn.dataset.week);
        state.selectedDay = state.selectedWeek === 1 ? 'd01' : 'd08';
        state.selectedDate = getDateForDayKey(state.selectedDay);
        saveState(); renderMeals();
      }));
      document.getElementById('dbSourceFilter').addEventListener('change', e => { state.dbSource = e.target.value; saveState(); renderDatabase(); });
      document.getElementById('dbRegionFilter').addEventListener('change', e => { state.dbRegion = e.target.value; saveState(); renderDatabase(); });
      document.getElementById('dbSearchInput').addEventListener('input', e => { state.dbSearch = e.target.value; renderDatabase(); });
      document.getElementById('btnExportJson').addEventListener('click', () => {
        const payload = JSON.stringify({ version: '36.0', ingredientsCount: Object.keys(INGREDIENTS).length, recipesCount: RECIPES.length, dietsCount: DIETS.length, ingredients: INGREDIENTS, recipes: RECIPES }, null, 2);
        copyText(payload, 'Đã sao chép toàn bộ JSON dữ liệu chuẩn (V36)!');
      });

      // Modal events
      document.getElementById('btnCloseModal').addEventListener('click', closeRecipeModal);
      document.getElementById('recipeModal').addEventListener('click', e => { if (e.target.id === 'recipeModal') closeRecipeModal(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeRecipeModal(); closeFridgeSheet(); closeMoreSheet(); closeObDietDetail(); closeAccountSheet(); closeExtraSheet(); closeDailyAudit(); if (mealActSheet) { mealActSheet.classList.add('hidden'); syncBodyScrollLock(); } } });

      armTwoTap(document.getElementById('btnResetAll'), 'Chạm lại để đặt lại mặc định!', () => {
        state = structuredClone(DEFAULT_STATE);
        state.hasCompletedOnboarding = true;
        normalizeActiveDateOnBoot();
        syncCustomPricesAndRecipes(); saveState(true); renderMemberProfiles(); applyTheme(); updateHeaderSummary();
        const smCb = document.getElementById('toggleStartOnMeals'); if (smCb) smCb.checked = !!state.startOnMeals;
        closeAccountSheet();
        switchTab('calculator'); showToast('Đã đặt lại toàn bộ thông số mặc định.');
      });
      // V30: Onboarding controls
      const btnRunOb = document.getElementById('btnRunOnboarding');
      if (btnRunOb) btnRunOb.addEventListener('click', () => { closeAccountSheet(); openOnboarding(1); });
      const btnObSkip = document.getElementById('btnObSkip');
      if (btnObSkip) btnObSkip.addEventListener('click', () => finishOnboarding(false));
      const btnObBack = document.getElementById('btnObBack');
      if (btnObBack) btnObBack.addEventListener('click', () => { if (obStep > 1) { obStep--; renderOnboardingStep(); } });
      const btnObNext = document.getElementById('btnObNext');
      if (btnObNext) btnObNext.addEventListener('click', () => {
        if (obStep === 1) { obStep = 2; renderOnboardingStep(); }
        else if (obStep === 2) {
          const top = getScoredDietsForOnboarding()[0];
          if (top) state.selectedDietId = top.diet.id;
          obStep = 3; renderOnboardingStep();
        } else {
          finishOnboarding(true);
        }
      });
      const btnCloseObDet = document.getElementById('btnCloseObDetail');
      if (btnCloseObDet) btnCloseObDet.addEventListener('click', closeObDietDetail);
      const obDetSheet = document.getElementById('obDietDetailSheet');
      if (obDetSheet) obDetSheet.addEventListener('click', e => { if (e.target === obDetSheet) closeObDietDetail(); });
      const btnObDetChoose = document.getElementById('btnObDetailChoose');
      if (btnObDetChoose) btnObDetChoose.addEventListener('click', () => {
        if (obDetailDietId) { state.selectedDietId = obDetailDietId; saveState(); }
        closeObDietDetail(); renderOnboardingStep();
      });

      const heroImgEl = document.getElementById('heroPlateImg');
    if (heroImgEl) heroImgEl.src = ART_ASSETS.plateMain;
    const btnHeroMeals = document.getElementById('btnHeroGoMeals');
    if (btnHeroMeals) btnHeroMeals.addEventListener('click', () => switchTab('meals'));
    const btnHeroNut = document.getElementById('btnHeroGoNutrients');
    if (btnHeroNut) btnHeroNut.addEventListener('click', () => switchTab('nutrients'));
    const startMealsCb = document.getElementById('toggleStartOnMeals');
    if (startMealsCb) {
      startMealsCb.checked = !!state.startOnMeals;
      startMealsCb.addEventListener('change', e => {
        state.startOnMeals = e.target.checked;
        saveState();
        showToast(state.startOnMeals ? 'Lần sau mở app sẽ vào thẳng Thực đơn hôm nay.' : 'Đã tắt mở thẳng Thực đơn.');
      });
    }
    let hasLocalState = false; try { hasLocalState = !!localStorage.getItem(STORAGE_KEY); } catch (_) {}
    if (!hasLocalState && window.NutriStorage && window.NutriStorage.loadFromIndexedDB) {
      const saved = await Promise.race([
        window.NutriStorage.loadFromIndexedDB(),
        new Promise(resolve => setTimeout(() => resolve(null), 400))
      ]);
      if (saved && saved.profile) {
        state = { ...structuredClone(DEFAULT_STATE), ...saved, profile: { ...DEFAULT_STATE.profile, ...saved.profile, allergens: Array.isArray(saved.profile && saved.profile.allergens) ? saved.profile.allergens : [] } };
        syncCustomPricesAndRecipes(); renderMemberProfiles(); applyTheme(); updateHeaderSummary();
        const smCb = document.getElementById('toggleStartOnMeals'); if (smCb) smCb.checked = !!state.startOnMeals;
      } else {
        // Fallback if IndexedDB took slightly longer than 400ms
        window.NutriStorage.loadFromIndexedDB().then(lateSaved => {
          if (lateSaved && lateSaved.profile) {
            state = { ...structuredClone(DEFAULT_STATE), ...lateSaved, profile: { ...DEFAULT_STATE.profile, ...lateSaved.profile, allergens: Array.isArray(lateSaved.profile && lateSaved.profile.allergens) ? lateSaved.profile.allergens : [] } };
            normalizeActiveDateOnBoot();
            syncCustomPricesAndRecipes(); renderMemberProfiles(); applyTheme(); updateHeaderSummary();
            if (state.hasCompletedOnboarding) {
              const ov = document.getElementById('onboardingOverlay');
              if (ov) ov.classList.add('hidden');
              closeObDietDetail();
              syncBodyScrollLock();
            }
            switchTab(state.startOnMeals ? 'meals' : (state.activeTab || 'meals'));
          }
        });
      }
    }
    if (normalizeActiveDateOnBoot()) saveState();
    switchTab(state.startOnMeals ? 'meals' : (state.activeTab || 'meals'));
    if (!state.hasCompletedOnboarding) openOnboarding(1);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        flushIndexedDBSave();
      } else if (document.visibilityState === 'visible') {
        if (normalizeActiveDateOnBoot()) {
          saveState();
          if (state.activeTab === 'meals') renderMeals();
          else if (state.activeTab === 'progress') renderProgress();
        }
      }
    });
    window.addEventListener('pagehide', flushIndexedDBSave);
    }

    function openKpiExplainSheet(key) {
      const sheet = document.getElementById('kpiExplainSheet');
      const badgeEl = document.getElementById('kpiExplainBadge');
      const titleEl = document.getElementById('kpiExplainTitle');
      const bodyEl = document.getElementById('kpiExplainBody');
      if (!sheet || !bodyEl) return;

      closeGlossaryPopover();
      const fmtKpi = n => Math.round(Number(n) || 0).toLocaleString('vi-VN');
      const m = calcMetrics();
      const p = state.profile;
      const heightM = (Math.min(220, Math.max(130, Number(p.height) || 170))) / 100;
      const idealMinKg = (18.5 * heightM * heightM).toFixed(1);
      const idealMaxKg = (22.9 * heightM * heightM).toFixed(1);
      const goalVal = Number(p.goal) || 0;
      const actBurn = Math.max(0, m.tdee - m.bmr);
      const bmrPct = m.tdee > 0 ? Math.min(95, Math.round((m.bmr / m.tdee) * 100)) : 70;
      const glasses = Math.max(4, Math.round(parseFloat(m.waterL) * 4));
      const minSafe = p.gender === 'male' ? 1500 : 1200;

      let badge = 'Chỉ số cá nhân';
      let title = '';
      let htmlBody = '';

      if (key === 'bmr') {
        badge = 'Năng lượng nền';
        title = 'BMR — Tỷ lệ trao đổi chất cơ bản';
        htmlBody = `
          <div class="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between">
            <div>
              <p class="text-xs text-slate-500">Mức BMR hiện tại của bạn</p>
              <p class="text-2xl font-extrabold text-slate-900 mt-0.5">${fmtKpi(m.bmr)} <span class="text-xs font-semibold text-slate-500">kcal/ngày</span></p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold">~${bmrPct}% TDEE</span>
          </div>
          <p class="leading-relaxed">Đây là lượng năng lượng tối thiểu cơ thể bạn tự đốt mỗi ngày để duy trì nhịp tim, hô hấp, não bộ và nội tạng — ngay cả khi bạn nằm nghỉ hoàn toàn.</p>
          <div class="space-y-1.5">
            <div class="flex justify-between text-[11px] font-semibold text-slate-500">
              <span>BMR nền (${fmtKpi(m.bmr)})</span>
              <span>Vận động (+${fmtKpi(actBurn)})</span>
            </div>
            <div class="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden flex">
              <div class="h-full bg-brand-600" style="width:${bmrPct}%"></div>
              <div class="h-full bg-amber-400" style="width:${100 - bmrPct}%"></div>
            </div>
          </div>
          <div class="rounded-xl bg-brand-50/70 border border-brand-100 p-3 text-xs text-brand-900 leading-relaxed">
            <strong>Lời khuyên cho bạn:</strong> Không nên ăn thấp hơn mức BMR (<strong>${fmtKpi(m.bmr)} kcal</strong>) kéo dài vì dễ gây mệt mỏi, rụng tóc, mất cơ và chững cân.
          </div>`;
      } else if (key === 'tdee') {
        badge = 'Tổng tiêu hao';
        title = 'TDEE — Tổng năng lượng tiêu thụ/ngày';
        const srcText = m.usingAdaptive ? 'Đang dùng Adaptive TDEE từ cân nặng thực tế của bạn.' : 'Tính bằng BMR × hệ số vận động hằng ngày của bạn.';
        htmlBody = `
          <div class="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between">
            <div>
              <p class="text-xs text-slate-500">Mức duy trì cân nặng</p>
              <p class="text-2xl font-extrabold text-slate-900 mt-0.5">${fmtKpi(m.tdee)} <span class="text-xs font-semibold text-slate-500">kcal/ngày</span></p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold">${m.usingAdaptive ? 'Adaptive' : 'Công thức'}</span>
          </div>
          <p class="leading-relaxed">Là tổng lượng calo bạn đốt trong cả ngày (gồm BMR nền <strong>${fmtKpi(m.bmr)} kcal</strong> cộng thêm khoảng <strong>${fmtKpi(actBurn)} kcal</strong> từ đi lại, làm việc, tập luyện và tiêu hoá thức ăn). ${srcText}</p>
          <div class="grid grid-cols-3 gap-2 text-center text-[11px]">
            <div class="rounded-xl bg-emerald-50 border border-emerald-200 p-2">
              <p class="font-bold text-emerald-700">Ăn &lt; ${fmtKpi(m.tdee)}</p>
              <p class="text-slate-600 mt-0.5">Giảm mỡ</p>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200 p-2">
              <p class="font-bold text-slate-800">≈ ${fmtKpi(m.tdee)}</p>
              <p class="text-slate-600 mt-0.5">Giữ cân</p>
            </div>
            <div class="rounded-xl bg-amber-50 border border-amber-200 p-2">
              <p class="font-bold text-amber-700">Ăn &gt; ${fmtKpi(m.tdee)}</p>
              <p class="text-slate-600 mt-0.5">Tăng cân/cơ</p>
            </div>
          </div>`;
      } else if (key === 'target') {
        badge = 'Kế hoạch hôm nay';
        title = 'Calo mục tiêu hằng ngày';
        const diff = m.targetKcal - m.tdee;
        const weeklyKg = Math.abs((diff * 7) / 7700).toFixed(2);
        const diffDesc = diff < 0
          ? `Thâm hụt <strong>${fmtKpi(Math.abs(diff))} kcal/ngày</strong> (ước tính giảm khoảng <strong>~${weeklyKg} kg mỡ/tuần</strong> bền vững).`
          : diff > 0
            ? `Dư <strong>+${fmtKpi(diff)} kcal/ngày</strong> (ước tính tăng khoảng <strong>~${weeklyKg} kg/tuần</strong>, nên kết hợp tập kháng lực).`
            : 'Bằng đúng TDEE để <strong>giữ cân ổn định</strong> và cải thiện chất lượng dinh dưỡng.';
        const maxScale = Math.max(m.tdee, m.targetKcal) * 1.1;
        const posBmr = Math.min(92, Math.round((m.bmr / maxScale) * 100));
        const posTarget = Math.min(95, Math.round((m.targetKcal / maxScale) * 100));
        const posTdee = Math.min(95, Math.round((m.tdee / maxScale) * 100));
        htmlBody = `
          <div class="rounded-2xl bg-brand-600 text-white p-4 flex items-center justify-between">
            <div>
              <p class="text-xs text-brand-100">Mục tiêu nạp vào mỗi ngày</p>
              <p class="text-2xl font-extrabold mt-0.5">${fmtKpi(m.targetKcal)} <span class="text-xs font-semibold text-brand-100">kcal/ngày</span></p>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold">${diff === 0 ? 'Giữ cân' : (diff < 0 ? diff + ' kcal' : '+' + diff + ' kcal')}</span>
          </div>
          <p class="leading-relaxed">${diffDesc} Toàn bộ thực đơn 14 ngày của NutriFlow tự động căn chỉnh khẩu phần xoay quanh con số này.</p>
          <div class="space-y-2 pt-1">
            <div class="relative h-3 rounded-full bg-slate-200 overflow-hidden">
              <div class="absolute inset-y-0 left-0 bg-brand-600 rounded-full" style="width:${posTarget}%"></div>
              <div class="absolute inset-y-0 w-0.5 bg-slate-700" style="left:${posBmr}%" title="BMR"></div>
              <div class="absolute inset-y-0 w-0.5 bg-amber-600" style="left:${posTdee}%" title="TDEE"></div>
            </div>
            <div class="flex justify-between text-[11px] text-slate-500">
              <span>An toàn: ${fmtKpi(minSafe)}</span>
              <span>Mục tiêu: <strong class="text-brand-700">${fmtKpi(m.targetKcal)}</strong></span>
              <span>TDEE: ${fmtKpi(m.tdee)}</span>
            </div>
          </div>
          ${m.clamped ? `<div class="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">Mức mục tiêu đã được tự động giữ ở ngưỡng an toàn tối thiểu <strong>${fmtKpi(minSafe)} kcal</strong> để tránh thiếu vi chất.</div>` : ''}${(!m.clamped && m.belowBmr) ? `<div class="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">Lưu ý: Mục tiêu <strong>${fmtKpi(m.targetKcal)} kcal</strong> đang thấp hơn mức BMR nền (<strong>${fmtKpi(m.bmr)} kcal</strong>). Bạn nên cân nhắc giảm mức thâm hụt hoặc tăng vận động nhẹ để duy trì bền vững.</div>` : ''}`;
      } else {
        badge = 'Chuẩn Châu Á (WHO)';
        title = 'BMI & Nhu cầu Nước hằng ngày';
        // Map BMI 15..32 onto 0..100%
        const bmiPct = Math.max(3, Math.min(97, ((m.bmi - 15) / (32 - 15)) * 100));
        htmlBody = `
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
              <p class="text-[11px] text-slate-500">Chỉ số BMI của bạn</p>
              <p class="text-2xl font-extrabold text-slate-900 mt-0.5">${m.bmi}</p>
              <p class="text-xs font-semibold text-brand-700 mt-0.5">${m.bmiLabel}</p>
            </div>
            <div class="rounded-2xl bg-sky-50 border border-sky-200 p-3.5">
              <p class="text-[11px] text-sky-700">Nước khuyên uống</p>
              <p class="text-2xl font-extrabold text-sky-900 mt-0.5">${m.waterL}L</p>
              <p class="text-xs text-sky-700 mt-0.5">≈ ${glasses} ly (250ml)</p>
            </div>
          </div>
          <p class="leading-relaxed"><strong>BMI</strong> đánh giá tỷ lệ cân nặng theo chiều cao (kg/m²). Với người Việt Nam, ngưỡng cân đối chuẩn Châu Á là <strong>18.5 – 22.9</strong> (tương ứng <strong>${idealMinKg} – ${idealMaxKg} kg</strong> ở chiều cao của bạn).</p>
          <div class="space-y-1.5 pt-1">
            <div class="relative pt-4">
              <div class="absolute top-0 -translate-x-1/2 flex flex-col items-center" style="left:${bmiPct}%">
                <span class="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[10px] font-bold leading-none">${m.bmi}</span>
              </div>
              <div class="h-3 w-full rounded-full overflow-hidden flex">
                <div class="bg-sky-400" style="width:20.6%" title="<18.5 Thiếu cân"></div>
                <div class="bg-emerald-500" style="width:25.9%" title="18.5-22.9 Bình thường"></div>
                <div class="bg-amber-400" style="width:12.3%" title="23-24.9 Thừa cân nhẹ"></div>
                <div class="bg-rose-500" style="width:41.2%" title=">=25 Béo phì"></div>
              </div>
            </div>
            <div class="flex justify-between text-[10px] text-slate-500 font-medium">
              <span>&lt;18.5 Thiếu</span>
              <span class="text-emerald-700 font-bold">18.5–22.9 Chuẩn</span>
              <span>23–24.9 Nhẹ</span>
              <span>≥25 Cao</span>
            </div>
          </div>
          <div class="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 leading-relaxed">
            <strong>Lưu ý:</strong> BMI không phân biệt cơ và mỡ — nếu bạn tập tạ nhiều cơ, BMI 23–24 vẫn có thể rất săn chắc. Lượng nước <strong>${m.waterL}L</strong> tính theo 35ml × cân nặng (uống thêm 300–500ml ngày tập nặng).
          </div>`;
      }

      badgeEl.textContent = badge;
      titleEl.textContent = title;
      bodyEl.innerHTML = htmlBody;

      // Highlight active switcher pill
      sheet.querySelectorAll('.kpi-sw-btn').forEach(btn => {
        const active = btn.dataset.kpiSwitch === key;
        btn.className = active
          ? 'kpi-sw-btn px-3 py-1.5 rounded-full text-xs font-bold border border-brand-600 bg-brand-600 text-white transition'
          : 'kpi-sw-btn px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition';
      });

      sheet.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeKpiExplainSheet() {
      const sheet = document.getElementById('kpiExplainSheet');
      if (sheet && !sheet.classList.contains('hidden')) {
        sheet.classList.add('hidden');
        document.body.style.overflow = '';
      }
    }

    function openGlossaryPopover(termKey, triggerEl) {
      const pop = document.getElementById('glossaryPopover');
      const item = GLOSSARY_DICT[termKey];
      if (!pop || !item || !triggerEl) return;

      document.getElementById('glossaryPopTitle').textContent = item.title;
      document.getElementById('glossaryPopDesc').textContent = item.desc;
      document.getElementById('glossaryPopTip').textContent = item.tip;

      pop.classList.remove('hidden');
      // Compute viewport-clamped position
      const rect = triggerEl.getBoundingClientRect();
      const popRect = pop.getBoundingClientRect();
      const margin = 12;
      let left = rect.left + (rect.width / 2) - (popRect.width / 2);
      left = Math.max(margin, Math.min(window.innerWidth - popRect.width - margin, left));

      let top = rect.bottom + 8;
      if (top + popRect.height > window.innerHeight - margin) {
        top = Math.max(margin, rect.top - popRect.height - 8);
      }
      pop.style.left = left + 'px';
      pop.style.top = top + 'px';
      pop.dataset.activeTerm = termKey;
    }

    function closeGlossaryPopover() {
      const pop = document.getElementById('glossaryPopover');
      if (pop && !pop.classList.contains('hidden')) {
        pop.classList.add('hidden');
        delete pop.dataset.activeTerm;
      }
    }

    function setupGlossaryAndKpiExplainers() {
      // Delegate clicks for KPI cards & inline glossary terms
      document.addEventListener('click', (e) => {
        const kpiTrigger = e.target.closest('[data-kpi-explain]');
        if (kpiTrigger) {
          e.preventDefault();
          e.stopPropagation();
          openKpiExplainSheet(kpiTrigger.dataset.kpiExplain);
          return;
        }
        const kpiSwitch = e.target.closest('[data-kpi-switch]');
        if (kpiSwitch) {
          openKpiExplainSheet(kpiSwitch.dataset.kpiSwitch);
          return;
        }
        const glossTrigger = e.target.closest('[data-glossary]');
        if (glossTrigger) {
          e.preventDefault();
          e.stopPropagation();
          const pop = document.getElementById('glossaryPopover');
          if (pop && !pop.classList.contains('hidden') && pop.dataset.activeTerm === glossTrigger.dataset.glossary) {
            closeGlossaryPopover();
          } else {
            openGlossaryPopover(glossTrigger.dataset.glossary, glossTrigger);
          }
          return;
        }
        const pop = document.getElementById('glossaryPopover');
        if (pop && !pop.classList.contains('hidden') && !pop.contains(e.target)) {
          closeGlossaryPopover();
        }
      });

      // Keyboard accessibility for KPI cards (Enter / Space) & Escape to close
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeKpiExplainSheet();
          closeGlossaryPopover();
          return;
        }
        if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-kpi-explain]')) {
          e.preventDefault();
          openKpiExplainSheet(e.target.dataset.kpiExplain);
        }
      });

      const sheet = document.getElementById('kpiExplainSheet');
      if (sheet) {
        sheet.addEventListener('click', (e) => {
          if (e.target === sheet) closeKpiExplainSheet();
        });
      }
      const btnCloseSheet = document.getElementById('btnCloseKpiExplain');
      if (btnCloseSheet) btnCloseSheet.addEventListener('click', closeKpiExplainSheet);
      const btnClosePop = document.getElementById('btnCloseGlossaryPop');
      if (btnClosePop) btnClosePop.addEventListener('click', closeGlossaryPopover);

      window.addEventListener('scroll', closeGlossaryPopover, { passive: true });
      window.addEventListener('resize', closeGlossaryPopover, { passive: true });
    }


    // =========================================================================
    // V32: iOS SWIPE-TO-DISMISS SHEETS, SCROLL-TO-TOP & QUICK-JUMP ERGONOMICS
    // =========================================================================
    function setupV32IosGesturesAndScroll() {
      const INTERACTIVE_SEL = 'button, a, input, select, textarea, label, [data-jump-sec]';

      function attachSwipeToDismiss(overlayId, scrollElSelector, closeTriggerId) {
        const overlay = document.getElementById(overlayId);
        if (!overlay) return;
        const panel = overlay.querySelector('[data-sheet-panel]') || overlay.firstElementChild;
        if (!panel) return;
        const scrollEl = scrollElSelector ? (scrollElSelector === 'self' ? panel : overlay.querySelector(scrollElSelector)) : null;

        let startY = 0, startX = 0, startT = 0, curDy = 0, dragging = false, allowDrag = false;

        panel.addEventListener('touchstart', (e) => {
          if (!e.touches || e.touches.length !== 1) return;
          const target = e.target;
          const inDragZone = !!(target && target.closest && target.closest('[data-sheet-drag-zone]'));
          const onInteractive = !!(target && target.closest && target.closest(INTERACTIVE_SEL));
          if (onInteractive) { allowDrag = false; return; }
          const atTop = !scrollEl || scrollEl.scrollTop <= 1;
          allowDrag = inDragZone || atTop;
          if (!allowDrag) return;
          startY = e.touches[0].clientY;
          startX = e.touches[0].clientX;
          startT = Date.now();
          curDy = 0;
          dragging = false;
        }, { passive: true });

        panel.addEventListener('touchmove', (e) => {
          if (!allowDrag || !e.touches || e.touches.length !== 1) return;
          const dy = e.touches[0].clientY - startY;
          const dx = e.touches[0].clientX - startX;
          if (!dragging) {
            if (dy > 8 && dy > Math.abs(dx) * 1.15) {
              const atTop = !scrollEl || scrollEl.scrollTop <= 1;
              const inDragZone = !!(e.target && e.target.closest && e.target.closest('[data-sheet-drag-zone]'));
              if (inDragZone || atTop) {
                dragging = true;
                panel.classList.remove('v32-sheet-snap');
                panel.classList.add('v32-sheet-dragging');
              } else {
                allowDrag = false;
                return;
              }
            } else if (dy < -8 || Math.abs(dx) > 16) {
              allowDrag = false;
              return;
            } else {
              return;
            }
          }
          if (dragging && dy >= 0) {
            if (e.cancelable) e.preventDefault();
            curDy = dy;
            panel.style.transform = `translateY(${dy}px)`;
            const alpha = Math.max(0.12, 1 - dy / 380);
            overlay.style.backgroundColor = `rgba(15, 23, 42, ${(0.5 * alpha).toFixed(3)})`;
          }
        }, { passive: false });

        const finishDrag = () => {
          if (!dragging) { allowDrag = false; return; }
          const dt = Math.max(1, Date.now() - startT);
          const velocity = curDy / dt;
          panel.classList.remove('v32-sheet-dragging');
          panel.classList.add('v32-sheet-snap');
          if (curDy > 95 || velocity > 0.5) {
            panel.style.transform = 'translateY(105%)';
            overlay.style.backgroundColor = '';
            setTimeout(() => {
              panel.classList.remove('v32-sheet-snap');
              panel.style.transform = '';
              const closeBtn = document.getElementById(closeTriggerId);
              if (closeBtn) closeBtn.click();
              else { overlay.classList.add('hidden'); if (typeof syncBodyScrollLock === 'function') syncBodyScrollLock(); }
            }, 190);
          } else {
            panel.style.transform = 'translateY(0)';
            overlay.style.backgroundColor = '';
            setTimeout(() => {
              panel.classList.remove('v32-sheet-snap');
              panel.style.transform = '';
            }, 260);
          }
          dragging = false;
          allowDrag = false;
          curDy = 0;
        };

        panel.addEventListener('touchend', finishDrag, { passive: true });
        panel.addEventListener('touchcancel', finishDrag, { passive: true });
      }

      // Attach Swipe-to-Dismiss to all iOS Bottom Sheets
      attachSwipeToDismiss('recipeModal', '#modalBody', 'btnCloseModal');
      attachSwipeToDismiss('obDietDetailSheet', '#obDetailBody', 'btnCloseObDetail');
      attachSwipeToDismiss('fridgePickerSheet', '#fridgeSheetGrid', 'btnCloseFridgePicker');
      attachSwipeToDismiss('kpiExplainSheet', 'self', 'btnCloseKpiExplain');
      attachSwipeToDismiss('mobileMoreSheet', null, 'btnCloseMoreSheet');
      attachSwipeToDismiss('accountSheet', null, 'btnCloseAccountSheet');
      attachSwipeToDismiss('extraLogSheet', '#extraSheetBody', 'btnCloseExtraSheet');
      attachSwipeToDismiss('dailyAuditSheet', '#dailyAuditSheetBody', 'btnCloseDailyAuditSheet');
      attachSwipeToDismiss('mealActionSheet', null, 'btnCloseMealAction');

      // Main page Scroll-to-Top FAB + 2px Emerald Progress Hairline
      const mainFab = document.getElementById('btnScrollTopMain');
      const mainProg = document.getElementById('mainScrollProgress');
      let mainRaf = false;
      const updateMainScroll = () => {
        mainRaf = false;
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        if (mainFab) mainFab.classList.toggle('visible', y > 320);
        const calcSticky = document.getElementById('calcStickyKpiBar');
        if (calcSticky && state.activeTab === 'calculator') {
          const showSticky = y > 180;
          calcSticky.classList.toggle('max-h-0', !showSticky);
          calcSticky.classList.toggle('opacity-0', !showSticky);
          calcSticky.classList.toggle('pointer-events-none', !showSticky);
          calcSticky.classList.toggle('!py-0', !showSticky);
          calcSticky.classList.toggle('!border-0', !showSticky);
          calcSticky.classList.toggle('overflow-hidden', !showSticky);
        }
        if (mainProg) {
          const maxScroll = Math.max(1, (document.documentElement.scrollHeight || 0) - (window.innerHeight || 0));
          const pct = Math.min(100, Math.max(0, (y / maxScroll) * 100));
          mainProg.style.width = `${pct.toFixed(1)}%`;
        }
      };
      window.addEventListener('scroll', () => {
        if (!mainRaf) { mainRaf = true; requestAnimationFrame(updateMainScroll); }
      }, { passive: true });
      if (mainFab) mainFab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

      // Tap non-interactive Main Header area to scroll to top (iOS convention)
      const mainHeader = document.getElementById('mainHeader');
      if (mainHeader) mainHeader.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('button, a, select, input, label')) return;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // Recipe Modal: Compact Sticky Header + Progress Hairline + Scroll-to-Top FAB + Quick-Jump + Thumb Footer
      const modalBody = document.getElementById('modalBody');
      const recHeader = document.getElementById('recipeModalHeader');
      const recProg = document.getElementById('recipeScrollProgress');
      const recFab = document.getElementById('btnScrollTopRecipe');
      if (modalBody) {
        modalBody.addEventListener('scroll', () => {
          const st = modalBody.scrollTop || 0;
          if (recHeader) recHeader.classList.toggle('compact', st > 40);
          if (recFab) recFab.classList.toggle('visible', st > 260);
          if (recProg) {
            const maxS = Math.max(1, modalBody.scrollHeight - modalBody.clientHeight);
            recProg.style.width = `${Math.min(100, Math.max(0, (st / maxS) * 100)).toFixed(1)}%`;
          }
        }, { passive: true });
      }
      if (recFab && modalBody) recFab.addEventListener('click', () => modalBody.scrollTo({ top: 0, behavior: 'smooth' }));
      const modalTitle = document.getElementById('modalTitle');
      if (modalTitle && modalBody) modalTitle.addEventListener('click', () => modalBody.scrollTo({ top: 0, behavior: 'smooth' }));

      // Recipe Modal Thumb-Zone Footer Buttons
      const btnCloseFooter = document.getElementById('btnCloseModalFooter');
      if (btnCloseFooter) btnCloseFooter.addEventListener('click', () => {
        const closeBtn = document.getElementById('btnCloseModal');
        if (closeBtn) closeBtn.click();
      });
      const btnFooterCook = document.getElementById('btnFooterCookMode');
      if (btnFooterCook) btnFooterCook.addEventListener('click', () => {
        const cb = document.getElementById('toggleCookingMode');
        if (cb) {
          cb.checked = !cb.checked;
          cb.dispatchEvent(new Event('change'));
          showToast(cb.checked ? '👨‍🍳 Đã bật Chế độ Nấu bếp (Chữ to)' : 'Đã tắt Chế độ Nấu bếp');
        }
      });

      // Onboarding Diet Detail Sheet Scroll-to-Top FAB
      const obBody = document.getElementById('obDetailBody');
      const obFab = document.getElementById('btnScrollTopObDetail');
      if (obBody && obFab) {
        obBody.addEventListener('scroll', () => obFab.classList.toggle('visible', (obBody.scrollTop || 0) > 240), { passive: true });
        obFab.addEventListener('click', () => obBody.scrollTo({ top: 0, behavior: 'smooth' }));
      }
    }

    document.addEventListener('DOMContentLoaded', () => { setupGlossaryAndKpiExplainers(); setupV32IosGesturesAndScroll(); init(); });
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
