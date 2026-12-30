import { Hexagram } from '../types/esoteric';

export const TRIGRAMS: Record<string, { name: string; nature: string; symbol: string }> = {
  '111': { name: 'Càn', nature: 'Trời', symbol: '☰' },
  '000': { name: 'Khôn', nature: 'Đất', symbol: '☷' },
  '100': { name: 'Chấn', nature: 'Sấm', symbol: '☳' },
  '010': { name: 'Khảm', nature: 'Nước', symbol: '☵' },
  '001': { name: 'Cấn', nature: 'Núi', symbol: '☶' },
  '011': { name: 'Tốn', nature: 'Gió', symbol: '☴' },
  '101': { name: 'Ly', nature: 'Lửa', symbol: '☲' },
  '110': { name: 'Đoài', nature: 'Đầm', symbol: '☱' },
};

// Compact authoritative definition of all 64 King Wen Hexagrams (binary bottom -> top)
const RAW_HEXAGRAMS: [number, string, string, string, string, string][] = [
  [1, 'Thuần Càn', '乾', '111111', '䷀', 'Nguyên hanh lợi trinh — Sáng tạo mạnh mẽ, giữ chính đạo ắt hanh thông.'],
  [2, 'Thuần Khôn', '坤', '000000', '䷁', 'Nhu thuận nâng đỡ, lắng nghe thời cuộc và bồi dưỡng nền tảng bền sâu.'],
  [3, 'Thủy Lôi Truân', '屯', '100010', '䷂', 'Khởi đầu gian nan như mầm non đội đất; kiên nhẫn tìm quý nhân trợ giúp.'],
  [4, 'Sơn Thủy Mông', '蒙', '010001', '䷃', 'Thời kỳ học hỏi và khai mở; giữ tâm khiêm tốn để thấu hiểu chân lý.'],
  [5, 'Thủy Thiên Nhu', '需', '111010', '䷄', 'Chờ đợi thời cơ chín muồi trong an tĩnh, nuôi dưỡng thực lực vững vàng.'],
  [6, 'Thiên Thủy Tụng', '訟', '010111', '䷅', 'Tránh tranh chấp kéo dài; lấy hòa giải và công bằng làm gốc để bình an.'],
  [7, 'Địa Thủy Sư', '師', '010000', '䷆', 'Kỷ luật, tổ chức và chính nghĩa là chìa khóa dẫn dắt tập thể vượt khó.'],
  [8, 'Thủy Địa Tỷ', '比', '000010', '䷇', 'Gắn kết chân thành, tìm người đồng chí hướng và giữ lòng tin cậy.'],
  [9, 'Phong Thiên Tiểu Súc', '小畜', '111011', '䷈', 'Tích lũy từng bước nhỏ, điều chỉnh tinh tế trước khi mở rộng lớn hơn.'],
  [10, 'Thiên Trạch Lý', '履', '110111', '䷉', 'Cẩn trọng trong từng bước đi, giữ lễ nghi và chuẩn mực giữa tình thế nhạy cảm.'],
  [11, 'Địa Thiên Thái', '泰', '111000', '䷊', 'Trời đất giao hòa, vận thế thuận lợi; thích hợp hợp tác và mở rộng.'],
  [12, 'Thiên Địa Bĩ', '否', '000111', '䷋', 'Thời vận tạm bế tắc; thu liễm bảo toàn lực lượng, giữ đức chờ biến chuyển.'],
  [13, 'Thiên Hỏa Đồng Nhân', '同人', '101111', '䷌', 'Đồng tâm hiệp lực với cộng đồng vì lý tưởng chung công minh, rộng mở.'],
  [14, 'Hỏa Thiên Đại Hữu', '大有', '111101', '䷍', 'Thời kỳ sung túc, thành tựu rực rỡ; càng thịnh càng cần khiêm cung chia sẻ.'],
  [15, 'Địa Sơn Khiêm', '謙', '001000', '䷎', 'Khiêm nhường là đức sáng nhất, giúp hóa giải hiểm nguy và bền vững lâu dài.'],
  [16, 'Lôi Địa Dự', '豫', '000100', '䷏', 'Khí thế hào hứng, thuận lòng người; nhớ tỉnh táo tránh buông thả quá đà.'],
  [17, 'Trạch Lôi Tùy', '隨', '100110', '䷐', 'Thuận theo thời thế linh hoạt, biết tiếp nhận lời khuyên đúng đắn.'],
  [18, 'Sơn Phong Cổ', '蠱', '011001', '䷑', 'Sửa chữa những tồn đọng cũ kỹ, thanh lọc và tái thiết có phương pháp.'],
  [19, 'Địa Trạch Lâm', '臨', '110000', '䷒', 'Dương khí tăng trưởng, cơ hội đến gần; chủ động quan sát và chăm sóc nền móng.'],
  [20, 'Phong Địa Quan', '觀', '000011', '䷓', 'Chiêm nghiệm sâu sắc từ toàn cảnh trước khi đưa ra quyết định hệ trọng.'],
  [21, 'Hỏa Lôi Phệ Hạp', '噬嗑', '100101', '䷔', 'Gỡ bỏ nút thắt bằng sự rõ ràng, công minh và hành động dứt khoát.'],
  [22, 'Sơn Hỏa Bí', '賁', '101001', '䷕', 'Tôn vinh vẻ đẹp thanh nhã nhưng đừng quên cốt lõi chân thật bên trong.'],
  [23, 'Sơn Địa Bác', '剝', '000001', '䷖', 'Cái cũ đang dần mòn đi; giữ bình tĩnh, tránh đầu tư liều lĩnh lúc giao thời.'],
  [24, 'Địa Lôi Phục', '復', '100000', '䷗', 'Một dương khí quay trở lại; cơ hội mới chớm nở, hãy chăm chút từ điều nhỏ.'],
  [25, 'Thiên Lôi Vô Vọng', '無妄', '100111', '䷘', 'Sống chân thành, hành động thuận tự nhiên và không tham cầu phi thực tế.'],
  [26, 'Sơn Thiên Đại Súc', '大畜', '111001', '䷙', 'Tích tụ tri thức và nội lực lớn lao, chuẩn bị sẵn sàng cho sứ mệnh lớn.'],
  [27, 'Sơn Lôi Di', '頤', '100001', '䷚', 'Cẩn trọng lời nói và dưỡng nuôi thân tâm đúng mực để bền sức đường dài.'],
  [28, 'Trạch Phong Đại Quá', '大過', '011110', '䷛', 'Gánh nặng vượt quá thường tình; cần bản lĩnh linh hoạt để vượt khúc quanh.'],
  [29, 'Thuần Khảm', '坎', '010010', '䷜', 'Thử thách nối tiếp như dòng nước sâu; giữ tâm trung thực, bền bỉ chảy qua.'],
  [30, 'Thuần Ly', '離', '101101', '䷝', 'Ánh sáng trí tuệ bừng nở; biết nương tựa điều đúng đắn để tỏa sáng bền lâu.'],
  [31, 'Trạch Sơn Hàm', '咸', '001110', '䷞', 'Cảm ứng chân thành từ trái tim; cực kỳ cát lợi cho tình duyên và hợp tác.'],
  [32, 'Lôi Phong Hằng', '恆', '011100', '䷟', 'Kiên định lâu dài với giá trị cốt lõi, song vẫn biết thích nghi nhịp đời.'],
  [33, 'Thiên Sơn Độn', '遁', '001111', '䷠', 'Lui một bước đúng lúc để giữ tự do và thế chủ động, không phải bỏ cuộc.'],
  [34, 'Lôi Thiên Đại Tráng', '大壯', '111100', '䷡', 'Sức mạnh đang lên cao; dùng năng lượng đúng đạo nghĩa, tránh cậy thế.'],
  [35, 'Hỏa Địa Tấn', '晉', '000101', '䷢', 'Tiến bước sáng sủa như mặt trời mọc; công sức dần được ghi nhận xứng đáng.'],
  [36, 'Địa Hỏa Minh Di', '明夷', '101000', '䷣', 'Ánh sáng tạm ẩn mình; giấu tài giữ đức, bình tĩnh đi qua giai đoạn khó.'],
  [37, 'Phong Hỏa Gia Nhân', '家人', '101011', '䷤', 'Tề gia trước khi trị quốc; lời nói chân ái và trật tự giúp tổ ấm vững vàng.'],
  [38, 'Hỏa Trạch Khuê', '睽', '110101', '䷥', 'Khác biệt góc nhìn gây hiểu lầm; tìm điểm chung nhỏ để hóa giải xa cách.'],
  [39, 'Thủy Sơn Kiển', '蹇', '001010', '䷦', 'Đường phía trước gập ghềnh; tự phản tỉnh và hợp lực với người đáng tin.'],
  [40, 'Lôi Thủy Giải', '解', '010100', '䷧', 'Nút thắt bắt đầu tháo gỡ, mây mù tan dần; thứ tha để nhẹ lòng tiến bước.'],
  [41, 'Sơn Trạch Tổn', '損', '110001', '䷨', 'Bớt đi điều thừa thãi ở hiện tại để vun bồi giá trị thật sự dài lâu.'],
  [42, 'Phong Lôi Ích', '益', '100011', '䷩', 'Thời điểm thuận lợi để gia tăng, đầu tư trí tuệ và sẻ chia phước lành.'],
  [43, 'Trạch Thiên Quải', '夬', '111110', '䷪', 'Quyết đoán giải quyết dứt điểm điều bất ổn bằng sự chính trực và ôn hòa.'],
  [44, 'Thiên Phong Cấu', '姤', '011111', '䷫', 'Một gặp gỡ bất ngờ mang sức hút mạnh; tỉnh táo xét rõ bản chất lâu dài.'],
  [45, 'Trạch Địa Tụy', '萃', '000110', '䷬', 'Hội tụ nhân tài và nguồn lực; chuẩn bị kế hoạch phòng ngừa rủi ro tiềm ẩn.'],
  [46, 'Địa Phong Thăng', '升', '011000', '䷭', 'Từng bước thăng tiến vững chắc như cây vươn cao, có quý nhân nâng đỡ.'],
  [47, 'Trạch Thủy Khốn', '困', '010110', '䷮', 'Hoàn cảnh thử thách lòng kiên trì; giữ khí tiết và niềm tin, khổ tận cam lai.'],
  [48, 'Thủy Phong Tỉnh', '井', '011010', '䷯', 'Nguồn giếng sâu nuôi dưỡng bền bỉ; chăm lo gốc rễ năng lực và tinh thần.'],
  [49, 'Trạch Hỏa Cách', '革', '101110', '䷰', 'Cải cách đúng thời điểm, dũng cảm thay đổi khuôn mẫu đã không còn phù hợp.'],
  [50, 'Hỏa Phong Đỉnh', '鼎', '011101', '䷱', 'Vững vàng như chiếc đỉnh đồng; kết tinh kinh nghiệm thành giá trị lâu bền.'],
  [51, 'Thuần Chấn', '震', '100100', '䷲', 'Biến động bất ngờ đánh thức nhận thức; bình tĩnh ứng biến ắt tìm ra lối sáng.'],
  [52, 'Thuần Cấn', '艮', '001001', '䷳', 'Dừng lại đúng lúc để tĩnh tâm quan sát, khơi dậy sự vững chãi nội tại.'],
  [53, 'Phong Sơn Tiệm', '漸', '001011', '䷴', 'Tiến triển tuần tự từng bậc chắc chắn; cực kỳ tốt cho hôn nhân và sự nghiệp bền vững.'],
  [54, 'Lôi Trạch Quy Muội', '歸妹', '110100', '䷵', 'Thận trọng trước cam kết vội vàng; rõ ràng vị thế và ranh giới ngay từ đầu.'],
  [55, 'Lôi Hỏa Phong', '豐', '101100', '䷶', 'Thời kỳ rực rỡ và sung mãn; trân trọng hiện tại và chuẩn bị cho chu kỳ kế tiếp.'],
  [56, 'Hỏa Sơn Lữ', '旅', '001101', '䷷', 'Trạng thái dịch chuyển, thích nghi linh hoạt; giữ sự khiêm cung nơi đất khách.'],
  [57, 'Thuần Tốn', '巽', '011011', '䷸', 'Mềm mại thẩm thấu như gió lành; thuyết phục bằng sự nhẫn nại và chân thành.'],
  [58, 'Thuần Đoài', '兌', '110110', '䷹', 'Niềm vui giao hòa và sẻ chia; dùng lời nói ấm áp gắn kết lòng người.'],
  [59, 'Phong Thủy Hoán', '渙', '010011', '䷺', 'Gió thổi tan băng giá; buông bỏ cố chấp để khơi thông năng lượng bế tắc.'],
  [60, 'Thủy Trạch Tiết', '節', '110010', '䷻', 'Biết tiết chế chừng mực về tài chính, cảm xúc và thời gian để sống thanh thản.'],
  [61, 'Phong Trạch Trung Phu', '中孚', '110011', '䷼', 'Lòng tin chân thành từ nội tâm sâu xa cảm hóa cả những trở ngại tưởng khó tan.'],
  [62, 'Lôi Sơn Tiểu Quá', '小過', '001100', '䷽', 'Chỉ nên thực hiện việc nhỏ, khiêm nhường và tỉ mỉ; tránh mạo hiểm quy mô lớn.'],
  [63, 'Thủy Hỏa Ký Tế', '既濟', '101010', '䷾', 'Mọi việc vừa vào quỹ đạo viên mãn; giữ tỉnh táo bảo vệ thành quả đã dựng xây.'],
  [64, 'Hỏa Thủy Vị Tế', '未濟', '010101', '䷿', 'Chu trình chưa khép lại, mở ra khả năng mới; cẩn trọng bước cuối để chuyển mình trọn vẹn.'],
];

export const HEXAGRAMS: Hexagram[] = RAW_HEXAGRAMS.map(
  ([num, nameVi, nameHan, binary, symbol, overall]) => {
    const lowerKey = binary.slice(0, 3);
    const upperKey = binary.slice(3, 6);
    const lower = TRIGRAMS[lowerKey];
    const upper = TRIGRAMS[upperKey];
    return {
      number: num,
      kingWenIndex: num,
      nameVi,
      nameHan,
      binary,
      upperTrigram: `${upper.name} (${upper.nature})`,
      lowerTrigram: `${lower.name} (${lower.nature})`,
      symbol,
      judgment: overall,
      image: `Thượng quái ${upper.name} (${upper.nature}) · Hạ quái ${lower.name} (${lower.nature}).`,
      overall,
      domains: {
        tinh_duyen: `Trong tình duyên, quẻ ${nameVi} nhắn nhủ: ${overall.toLowerCase()}`,
        su_nghiep: `Về sự nghiệp, năng lượng ${upper.nature} trên ${lower.nature} khuyên bạn hành sự đúng nhịp: ${overall.toLowerCase()}`,
        tai_loc: `Tài lộc ứng quẻ ${nameVi}: giữ sự tỉnh táo, quản trị dòng tiền theo tinh thần “${overall.split('—')[0].trim()}”.`,
        gia_dao: `Gia đạo cần nuôi dưỡng sự thấu hiểu tương ứng cặp quái ${upper.name} – ${lower.name}.`,
        suc_khoe: `Nên điều hòa thân tâm theo tiết luật ${upper.nature} và ${lower.nature}, tránh quá sức hoặc âu lo kéo dài.`,
      },
    };
  },
);

export function findHexagramByBinary(binary: string): Hexagram {
  return HEXAGRAMS.find((h) => h.binary === binary) ?? HEXAGRAMS[0];
}
