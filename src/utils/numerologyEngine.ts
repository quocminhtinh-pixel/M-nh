import { NumerologyProfile } from '../types/esoteric';

const PYTHAGOREAN_MAP: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export const LIFE_PATH_MEANINGS: Record<
  number,
  { title: string; summary: string; strengths: string; challenges: string; advice: string }
> = {
  1: { title: 'Người Tiên Phong', summary: 'Độc lập, giàu ý chí lãnh đạo và sinh ra để khai mở con đường mới.', strengths: 'Quyết đoán, sáng tạo, dám chịu trách nhiệm.', challenges: 'Đôi khi quá độc lập hoặc khó nhờ người khác hỗ trợ.', advice: 'Học cách lắng nghe đồng đội để sức mạnh đi đường dài.' },
  2: { title: 'Người Hòa Giải', summary: 'Nhạy cảm, tinh tế, mang năng lượng kết nối, ngoại giao và yêu chuộng hòa bình.', strengths: 'Thấu cảm, khéo léo, trực giác cao.', challenges: 'Dễ nhạy cảm quá mức hoặc ngại nói lời từ chối.', advice: 'Giữ ranh giới dịu dàng để bảo vệ sự bình yên của chính mình.' },
  3: { title: 'Người Truyền Cảm Hứng', summary: 'Sáng tạo, hoạt ngôn, yêu nghệ thuật và mang năng lượng lạc quan lan tỏa.', strengths: 'Biểu đạt lôi cuốn, trí tưởng tượng phong phú.', challenges: 'Dễ phân tán tâm sức hoặc trốn tránh cảm xúc nặng bằng nụ cười.', advice: 'Tập trung hoàn thành một tác phẩm trọn vẹn mỗi giai đoạn.' },
  4: { title: 'Người Kiến Thiết', summary: 'Thực tế, kỷ luật, trung thực và xuất sắc trong việc xây dựng nền móng bền vững.', strengths: 'Đáng tin cậy, tỉ mỉ, kiên trì.', challenges: 'Đôi lúc cứng nhắc hoặc lo âu trước sự thay đổi đột ngột.', advice: 'Chừa một khoảng thở linh hoạt cho những bất ngờ đẹp của cuộc đời.' },
  5: { title: 'Người Tự Do', summary: 'Linh hoạt, yêu trải nghiệm, giàu năng lượng dịch chuyển và khám phá chân trời mới.', strengths: 'Thích ứng nhanh, nhiệt huyết, phóng khoáng.', challenges: 'Dễ chán nhanh hoặc thiếu kỷ luật trong cam kết dài hạn.', advice: 'Tự do đích thực đến khi bạn làm chủ được nhịp điệu của chính mình.' },
  6: { title: 'Người Nuôi Dưỡng', summary: 'Trách nhiệm, giàu lòng yêu thương, có thiên hướng chăm sóc gia đình và cộng đồng.', strengths: 'Tận tụy, thẩm mỹ tinh tế, đáng tin.', challenges: 'Dễ gánh thay nỗi lo của người khác và cầu toàn trong tình cảm.', advice: 'Yêu thương chính mình là nền tảng để chăm lo bền vững cho người thân.' },
  7: { title: 'Người Chiêm Nghiệm', summary: 'Sâu sắc, trí tuệ, có duyên đặc biệt với nghiên cứu, triết học và huyền học.', strengths: 'Phân tích tinh tường, trực giác mạnh, độc lập.', challenges: 'Dễ khép lòng, cô đơn hoặc hoài nghi quá nhiều.', advice: 'Chia sẻ ánh sáng tri thức của bạn ra thế giới bằng sự tin cậy.' },
  8: { title: 'Người Điều Hành', summary: 'Bản lĩnh, nhạy bén với giá trị vật chất, quyền lực và năng lực tổ chức quy mô lớn.', strengths: 'Tầm nhìn chiến lược, thực tế, ý chí thép.', challenges: 'Dễ đặt nặng thành tích hoặc kiểm soát mọi tình huống.', advice: 'Gắn kết thành tựu vật chất với lòng nhân ái để thịnh vượng lâu dài.' },
  9: { title: 'Người Nhân Đạo', summary: 'Bao dung, vị tha, mang tầm nhìn cộng đồng rộng lớn và tâm hồn sâu lắng.', strengths: 'Từ bi, sáng suốt, giàu sức ảnh hưởng tinh thần.', challenges: 'Khó buông bỏ quá khứ hoặc lý tưởng hóa người khác.', advice: 'Học bài học tha thứ để nhẹ nhàng bước sang chu kỳ sống mới.' },
  11: { title: 'Con Số Bậc Thầy 11 (Trực Giác)', summary: 'Tần số tâm linh cao, nhạy bén với thông điệp vũ trụ và truyền cảm hứng sâu sắc.', strengths: 'Trực giác phi thường, tinh tế, khai sáng.', challenges: 'Dễ căng thẳng thần kinh hoặc dao động cảm xúc mạnh.', advice: 'Giữ thói quen thiền định và gắn chân mình với thực tại hằng ngày.' },
  22: { title: 'Con Số Bậc Thầy 22 (Kiến Trúc Sư)', summary: 'Sở hữu tầm nhìn lý tưởng kết hợp khả năng hiện thực hóa những công trình bền vững.', strengths: 'Chiến lược vĩ mô, bền bỉ, thực tế cao.', challenges: 'Áp lực tự đặt ra quá lớn hoặc sợ không đạt kỳ vọng.', advice: 'Xây dựng từng viên gạch nhỏ mỗi ngày với niềm tin vững chắc.' },
  33: { title: 'Con Số Bậc Thầy 33 (Chữa Lành)', summary: 'Năng lượng tình thương vô điều kiện, dẫn dắt và nâng đỡ tinh thần cho số đông.', strengths: 'Từ bi sâu rộng, sáng tạo chữa lành.', challenges: 'Dễ hy sinh quá mức mà quên mất giới hạn năng lượng.', advice: 'Bắt đầu hành trình chữa lành từ chính sự an yên trong trái tim bạn.' },
};

export const PERSONAL_YEAR_MEANINGS: Record<number, string> = {
  1: 'Năm của khởi đầu mới: gieo hạt giống mục tiêu, dám đổi mới và chủ động bước đi.',
  2: 'Năm của kiên nhẫn & kết nối: nuôi dưỡng mối quan hệ, lắng nghe trực giác và hợp tác.',
  3: 'Năm của sáng tạo & giao tiếp: mở rộng vòng bạn bè, bộc lộ tài năng và tận hưởng niềm vui.',
  4: 'Năm của nền tảng & kỷ luật: sắp xếp lại tài chính, sức khỏe và xây dựng cấu trúc vững chắc.',
  5: 'Năm của biến chuyển & tự do: dịch chuyển, học hỏi điều mới và linh hoạt đón cơ hội.',
  6: 'Năm của gia đạo & trách nhiệm: chăm sóc tổ ấm, chữa lành tình cảm và phụng sự người thương.',
  7: 'Năm của chiêm nghiệm & học sâu: lùi lại nạp nội lực, nghiên cứu, tĩnh tâm và khám phá bản thân.',
  8: 'Năm của gặt hái & quyền lực: kết quả công sức bùng nở, thuận lợi tài chính và khẳng định vị thế.',
  9: 'Năm của khép lại & thanh lọc: buông bỏ điều không còn phù hợp để đón chu kỳ 9 năm mới.',
};

/**
 * Strip Vietnamese diacritics accurately (including Đ/đ -> D/d) for Pythagorean conversion.
 */
export function normalizeVietnameseName(input: string): string {
  return input
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function reduceNumber(n: number, keepMaster = true): number {
  let curr = Math.abs(Math.trunc(n));
  while (curr > 9) {
    if (keepMaster && (curr === 11 || curr === 22 || curr === 33)) {
      return curr;
    }
    curr = String(curr)
      .split('')
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return curr;
}

export function calculateNumerologyProfile(
  fullName: string,
  day: number,
  month: number,
  year: number,
  currentYear = 2026,
): NumerologyProfile {
  const normalized = normalizeVietnameseName(fullName || 'Thien Co');
  const letters = normalized.replace(/\s/g, '').split('');

  const rDay = reduceNumber(day, true);
  const rMonth = reduceNumber(month, true);
  const rYear = reduceNumber(year, true);
  const lifePath = reduceNumber(rDay + rMonth + rYear, true);

  let destinySum = 0;
  let soulSum = 0;
  let personalitySum = 0;

  for (const ch of letters) {
    const val = PYTHAGOREAN_MAP[ch] ?? 0;
    destinySum += val;
    if (VOWELS.has(ch)) {
      soulSum += val;
    } else {
      personalitySum += val;
    }
  }

  const destiny = reduceNumber(destinySum || 1, true);
  const soulUrge = reduceNumber(soulSum || 1, true);
  const personality = reduceNumber(personalitySum || 1, true);
  const attitude = reduceNumber(day + month, false);
  const maturity = reduceNumber(lifePath + destiny, true);
  const personalYear = reduceNumber(
    reduceNumber(day, false) + reduceNumber(month, false) + reduceNumber(currentYear, false),
    false,
  );

  // 4 Pinnacles
  const baseLP = reduceNumber(lifePath, false);
  const p1End = 36 - baseLP;
  const p1 = reduceNumber(reduceNumber(month, false) + reduceNumber(day, false), false);
  const p2 = reduceNumber(reduceNumber(day, false) + reduceNumber(year, false), false);
  const p3 = reduceNumber(p1 + p2, false);
  const p4 = reduceNumber(reduceNumber(month, false) + reduceNumber(year, false), false);

  return {
    fullNameNormalized: normalized,
    lifePath,
    destiny,
    soulUrge,
    personality,
    attitude,
    personalYear,
    maturity,
    pinnacles: [
      { number: p1, ageRange: `0 – ${p1End} tuổi` },
      { number: p2, ageRange: `${p1End + 1} – ${p1End + 9} tuổi` },
      { number: p3, ageRange: `${p1End + 10} – ${p1End + 18} tuổi` },
      { number: p4, ageRange: `Từ ${p1End + 19} tuổi` },
    ],
    lifePathMeaning: LIFE_PATH_MEANINGS[lifePath] ?? LIFE_PATH_MEANINGS[reduceNumber(lifePath, false)] ?? LIFE_PATH_MEANINGS[1],
    personalYearMeaning: PERSONAL_YEAR_MEANINGS[personalYear] ?? PERSONAL_YEAR_MEANINGS[1],
  };
}
