import { LifeDomain, TuViStar } from '../types/esoteric';

export const LIFE_DOMAINS: LifeDomain[] = [
  {
    id: 'tong_quan',
    label: 'Tổng quan',
    shortLabel: 'Tổng quan',
    description: 'Bức tranh toàn cảnh về bản mệnh, năng lượng chủ đạo và chu kỳ vận hạn hiện tại.',
    focusPrompt: 'Phân tích tổng quan bản mệnh, tính cách cốt lõi, điểm mạnh, bài học cuộc đời và vận trình năm nay.',
  },
  {
    id: 'tinh_duyen',
    label: 'Tình duyên',
    shortLabel: 'Tình duyên',
    description: 'Nhân duyên, cảm xúc, sự hòa hợp lứa đôi, thời điểm gặp gỡ và hóa giải trắc trở.',
    focusPrompt: 'Đi sâu vào phương diện tình duyên, nhân duyên tiền định, xu hướng yêu đương, dấu hiệu người phù hợp và lời khuyên hàn gắn hoặc mở lòng.',
  },
  {
    id: 'gia_dao',
    label: 'Gia đạo',
    shortLabel: 'Gia đạo',
    description: 'Gia đình, cha mẹ, con cái, nhà cửa, điền trạch và sự bình an nơi tổ ấm.',
    focusPrompt: 'Phân tích sâu về gia đạo, mối quan hệ với người thân, cha mẹ, con cái, nhà cửa và cách giữ gìn hòa khí trong gia đình.',
  },
  {
    id: 'su_nghiep',
    label: 'Sự nghiệp',
    shortLabel: 'Sự nghiệp',
    description: 'Công danh, học vấn, hướng phát triển nghề nghiệp, quý nhân phù trợ và bước ngoặt.',
    focusPrompt: 'Phân tích sâu về sự nghiệp, năng lực thiên bẩm, môi trường phù hợp, cơ hội thăng tiến và những thử thách cần lưu tâm.',
  },
  {
    id: 'tai_loc',
    label: 'Tài lộc',
    shortLabel: 'Tài lộc',
    description: 'Tài chính, dòng tiền, khả năng tích lũy, cơ hội đầu tư và quản trị rủi ro hao tài.',
    focusPrompt: 'Phân tích sâu về tài lộc, nguồn thu chính và phụ, thói quen giữ tiền, thời điểm thuận lợi và điều cần tránh để không hao tài.',
  },
  {
    id: 'suc_khoe',
    label: 'Sức khỏe',
    shortLabel: 'Sức khỏe',
    description: 'Thể trạng, ngũ hành khí huyết, tinh thần, giấc ngủ và cách dưỡng sinh cân bằng.',
    focusPrompt: 'Phân tích khuynh hướng sức khỏe thể chất lẫn tinh thần theo ngũ hành và chiêm tinh, gợi ý lối sống cân bằng (lưu ý không thay thế chẩn đoán y khoa).',
  },
  {
    id: 'qua_khu',
    label: 'Quá khứ & Tiền kiếp',
    shortLabel: 'Quá khứ',
    description: 'Nghiệp duyên, ký ức sâu xa, những bài học lặp lại và sợi chỉ kết nối quá khứ với hiện tại.',
    focusPrompt: 'Chiêm nghiệm sâu về quá khứ, nghiệp quả tinh thần, những bài học cũ đang ảnh hưởng đến hiện tại và cách chuyển hóa để bước sang trang mới.',
  },
];

export const THIEN_CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'] as const;

export const DIA_CHI = [
  'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ',
  'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi',
] as const;

export const CON_GIAP = [
  'Chuột (Tý)', 'Trâu (Sửu)', 'Hổ (Dần)', 'Mèo (Mão)',
  'Rồng (Thìn)', 'Rắn (Tỵ)', 'Ngựa (Ngọ)', 'Dê (Mùi)',
  'Khỉ (Thân)', 'Gà (Dậu)', 'Chó (Tuất)', 'Lợn (Hợi)',
] as const;

export const GIO_CHI_LABELS = [
  'Tý (23:00 – 00:59)',
  'Sửu (01:00 – 02:59)',
  'Dần (03:00 – 04:59)',
  'Mão (05:00 – 06:59)',
  'Thìn (07:00 – 08:59)',
  'Tỵ (09:00 – 10:59)',
  'Ngọ (11:00 – 12:59)',
  'Mùi (13:00 – 14:59)',
  'Thân (15:00 – 16:59)',
  'Dậu (17:00 – 18:59)',
  'Tuất (19:00 – 20:59)',
  'Hợi (21:00 – 22:59)',
];

// 30 pairs covering all 60 Hoa Giáp (Lục Thập Hoa Giáp)
export const NAP_AM_60: { name: string; element: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ' }[] = [
  { name: 'Hải Trung Kim', element: 'Kim' },   // Giáp Tý, Ất Sửu
  { name: 'Lư Trung Hỏa', element: 'Hỏa' },   // Bính Dần, Đinh Mão
  { name: 'Đại Lâm Mộc', element: 'Mộc' },    // Mậu Thìn, Kỷ Tỵ
  { name: 'Lộ Bàng Thổ', element: 'Thổ' },    // Canh Ngọ, Tân Mùi
  { name: 'Kiếm Phong Kim', element: 'Kim' }, // Nhâm Thân, Quý Dậu
  { name: 'Sơn Đầu Hỏa', element: 'Hỏa' },    // Giáp Tuất, Ất Hợi
  { name: 'Giản Hạ Thủy', element: 'Thủy' },  // Bính Tý, Đinh Sửu
  { name: 'Thành Đầu Thổ', element: 'Thổ' },  // Mậu Dần, Kỷ Mão
  { name: 'Bạch Lạp Kim', element: 'Kim' },   // Canh Thìn, Tân Tỵ
  { name: 'Dương Liễu Mộc', element: 'Mộc' }, // Nhâm Ngọ, Quý Mùi
  { name: 'Tuyền Trung Thủy', element: 'Thủy' }, // Giáp Thân, Ất Dậu
  { name: 'Ốc Thượng Thổ', element: 'Thổ' },  // Bính Tuất, Đinh Hợi
  { name: 'Tích Lịch Hỏa', element: 'Hỏa' },  // Mậu Tý, Kỷ Sửu
  { name: 'Tùng Bách Mộc', element: 'Mộc' },  // Canh Dần, Tân Mão
  { name: 'Trường Lưu Thủy', element: 'Thủy' }, // Nhâm Thìn, Quý Tỵ
  { name: 'Sa Trung Kim', element: 'Kim' },   // Giáp Ngọ, Ất Mùi
  { name: 'Sơn Hạ Hỏa', element: 'Hỏa' },     // Bính Thân, Đinh Dậu
  { name: 'Bình Địa Mộc', element: 'Mộc' },   // Mậu Tuất, Kỷ Hợi
  { name: 'Bích Thượng Thổ', element: 'Thổ' }, // Canh Tý, Tân Sửu
  { name: 'Kim Bạc Kim', element: 'Kim' },    // Nhâm Dần, Quý Mão
  { name: 'Phú Đăng Hỏa', element: 'Hỏa' },   // Giáp Thìn, Ất Tỵ
  { name: 'Thiên Hà Thủy', element: 'Thủy' }, // Bính Ngọ, Đinh Mùi
  { name: 'Đại Trạch Thổ', element: 'Thổ' },  // Mậu Thân, Kỷ Dậu
  { name: 'Thoa Xuyến Kim', element: 'Kim' }, // Canh Tuất, Tân Hợi
  { name: 'Tang Đố Mộc', element: 'Mộc' },    // Nhâm Tý, Quý Sửu
  { name: 'Đại Khê Thủy', element: 'Thủy' },  // Giáp Dần, Ất Mão
  { name: 'Sa Trung Thổ', element: 'Thổ' },   // Bính Thìn, Đinh Tỵ
  { name: 'Thiên Thượng Hỏa', element: 'Hỏa' }, // Mậu Ngọ, Kỷ Mùi
  { name: 'Thạch Lựu Mộc', element: 'Mộc' },  // Canh Thân, Tân Dậu
  { name: 'Đại Hải Thủy', element: 'Thủy' },  // Nhâm Tuất, Quý Hợi
];

export const PALACE_NAMES_CCW = [
  'Mệnh',
  'Phụ Mẫu',
  'Phúc Đức',
  'Điền Trạch',
  'Quan Lộc',
  'Nô Bộc',
  'Thiên Di',
  'Tật Ách',
  'Tài Bạch',
  'Tử Tức',
  'Phu Thê',
  'Huynh Đệ',
] as const;

// Traditional 12 palace grid coordinates (4x4 outer ring, center 2x2 is Thiên Bàn)
export const CHI_GRID_POSITIONS: Record<number, { row: number; col: number }> = {
  5: { row: 1, col: 1 }, // Tỵ
  6: { row: 1, col: 2 }, // Ngọ
  7: { row: 1, col: 3 }, // Mùi
  8: { row: 1, col: 4 }, // Thân
  4: { row: 2, col: 1 }, // Thìn
  9: { row: 2, col: 4 }, // Dậu
  3: { row: 3, col: 1 }, // Mão
  10: { row: 3, col: 4 }, // Tuất
  2: { row: 4, col: 1 }, // Dần
  1: { row: 4, col: 2 }, // Sửu
  0: { row: 4, col: 3 }, // Tý
  11: { row: 4, col: 4 }, // Hợi
};

export const PALACE_DESCRIPTIONS: Record<string, string> = {
  'Mệnh': 'Trung tâm lá số, biểu trưng bản chất, khí chất, tư duy, ngoại hình và định hướng tổng quát của cuộc đời.',
  'Phụ Mẫu': 'Phản ánh nhân duyên, sự nâng đỡ và ảnh hưởng từ cha mẹ, trưởng bối, thầy cô và nền tảng gia phong.',
  'Phúc Đức': 'Thước đo đời sống tinh thần, phúc phần dòng họ, tâm thức an lạc và cội nguồn nghiệp quả quá khứ.',
  'Điền Trạch': 'Đại diện cho nhà cửa, đất đai, bất động sản, môi trường sống và khả năng an cư lạc nghiệp.',
  'Quan Lộc': 'Thể hiện con đường học vấn, sự nghiệp, chức vụ, năng lực chuyên môn và tham vọng xã hội.',
  'Nô Bộc': 'Nói về bạn bè, đồng nghiệp, cộng sự, cấp dưới và mức độ hỗ trợ từ các mối quan hệ xã hội.',
  'Thiên Di': 'Chiếu ứng với việc xuất ngoại, di chuyển, thích ứng xã hội, cơ hội bên ngoài và ấn tượng với người đời.',
  'Tật Ách': 'Biểu hiện sức khỏe, thể chất, tâm lý, các điểm yếu ngũ hành và khả năng vượt qua tai ương.',
  'Tài Bạch': 'Quản lý năng lực kiếm tiền, nguồn tài chính, cách chi tiêu và mức độ thịnh vượng vật chất.',
  'Tử Tức': 'Liên quan đến con cái, duyên sinh nở, khả năng sáng tạo và mối liên kết với thế hệ sau.',
  'Phu Thê': 'Phản ánh nhân duyên tình cảm, người bạn đời, đời sống hôn nhân và cách yêu thương gắn bó.',
  'Huynh Đệ': 'Thể hiện tình cảm anh chị em ruột thịt, bạn tâm giao và sự tương trợ trong gia đình ngang hàng.',
};

export const CHINH_TINH_INFO: Record<string, Omit<TuViStar, 'type'>> = {
  'Tử Vi': {
    name: 'Tử Vi',
    element: 'Thổ',
    nature: 'Cát',
    meaning: 'Đế tinh đứng đầu chư tinh, chủ về uy quyền, lãnh đạo, lòng tự trọng cao, khả năng hóa giải và tầm nhìn xa.',
  },
  'Thiên Cơ': {
    name: 'Thiên Cơ',
    element: 'Mộc',
    nature: 'Cát',
    meaning: 'Sao trí tuệ và mưu lược, linh hoạt, nhạy bén, giỏi tính toán, thích hợp nghiên cứu, tư vấn và sáng tạo.',
  },
  'Thái Dương': {
    name: 'Thái Dương',
    element: 'Hỏa',
    nature: 'Cát',
    meaning: 'Mặt trời quang minh chính đại, chủ về danh vọng, lòng nhiệt thành, tinh thần cống hiến và uy tín xã hội.',
  },
  'Vũ Khúc': {
    name: 'Vũ Khúc',
    element: 'Kim',
    nature: 'Cát',
    meaning: 'Tài tinh thực tiễn, quyết đoán, kỷ luật thép, có năng khiếu quản trị tài chính, kinh doanh và tạo dựng cơ nghiệp.',
  },
  'Thiên Đồng': {
    name: 'Thiên Đồng',
    element: 'Thủy',
    nature: 'Cát',
    meaning: 'Phúc tinh hiền hòa, yêu thích sự an nhàn, nghệ thuật, nhân hậu, dễ thích nghi nhưng đôi lúc thiếu kiên định.',
  },
  'Liêm Trinh': {
    name: 'Liêm Trinh',
    element: 'Hỏa',
    nature: 'Trung',
    meaning: 'Tù tinh đồng thời là thứ đào hoa, giàu nguyên tắc, khí phách mạnh mẽ, sắc sảo, nội tâm sâu kín và mãnh liệt.',
  },
  'Thiên Phủ': {
    name: 'Thiên Phủ',
    element: 'Thổ',
    nature: 'Cát',
    meaning: 'Kho trời (Lệnh tinh), chủ về tích lũy, ổn định, bao dung, biết giữ gìn thành quả và quản lý tài sản vững vàng.',
  },
  'Thái Âm': {
    name: 'Thái Âm',
    element: 'Thủy',
    nature: 'Cát',
    meaning: 'Mặt trăng dịu dàng tinh tế, chủ về điền trạch, tài phú ngầm, trực giác sâu sắc, tình cảm và mỹ cảm tinh tường.',
  },
  'Tham Lang': {
    name: 'Tham Lang',
    element: 'Thủy',
    nature: 'Trung',
    meaning: 'Chủ về khát vọng, giao tế khéo léo, đa tài, đào hoa và duyên với huyền học; càng trải đời càng sâu sắc.',
  },
  'Cự Môn': {
    name: 'Cự Môn',
    element: 'Thủy',
    nature: 'Hung',
    meaning: 'Ám tinh chủ về ngôn từ, phản biện, chiều sâu nghiên cứu và sự nghi vấn; khéo léo thì thành hùng biện, bất cẩn dễ thị phi.',
  },
  'Thiên Tướng': {
    name: 'Thiên Tướng',
    element: 'Thủy',
    nature: 'Cát',
    meaning: 'Ấn tinh công chính, trọng lễ nghĩa, đáng tin cậy, giỏi điều phối, hỗ trợ và bảo vệ người khác.',
  },
  'Thiên Lương': {
    name: 'Thiên Lương',
    element: 'Mộc',
    nature: 'Cát',
    meaning: 'Ấm tinh che chở, nhân từ, điềm tĩnh, có duyên với giáo dục, y học, tâm linh và thường được quý nhân giúp đỡ.',
  },
  'Thất Sát': {
    name: 'Thất Sát',
    element: 'Kim',
    nature: 'Hung',
    meaning: 'Tướng tinh tiên phong, quả cảm, độc lập, sẵn sàng bứt phá giới hạn; đời nhiều biến động lớn nhưng giàu bản lĩnh.',
  },
  'Phá Quân': {
    name: 'Phá Quân',
    element: 'Thủy',
    nature: 'Hung',
    meaning: 'Hao tinh cải cách, tiên phong phá cũ lập mới, trực tính, dám nghĩ dám làm và mang sức bật tái sinh mạnh mẽ.',
  },
};

export const MENH_CHU_BY_CHI = [
  'Tham Lang', 'Cự Môn', 'Lộc Tồn', 'Văn Khúc',
  'Liêm Trinh', 'Vũ Khúc', 'Phá Quân', 'Vũ Khúc',
  'Liêm Trinh', 'Văn Khúc', 'Lộc Tồn', 'Cự Môn',
];

export const THAN_CHU_BY_CHI = [
  'Linh Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng',
  'Văn Xương', 'Thiên Cơ', 'Hỏa Tinh', 'Thiên Tướng',
  'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ',
];

export const TRANG_SINH_RING = [
  'Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan',
  'Đế Vượng', 'Suy', 'Bệnh', 'Tử',
  'Mộ', 'Tuyệt', 'Thai', 'Dưỡng',
] as const;

// Tứ Hóa theo Thiên Can năm sinh: [Hóa Lộc, Hóa Quyền, Hóa Khoa, Hóa Kỵ]
export const TU_HOA_BY_CAN: Record<string, [string, string, string, string]> = {
  'Giáp': ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'],
  'Ất': ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
  'Bính': ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'],
  'Đinh': ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
  'Mậu': ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'],
  'Kỷ': ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
  'Canh': ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'],
  'Tân': ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
  'Nhâm': ['Thiên Lương', 'Tử Vi', 'Tả Phù', 'Vũ Khúc'],
  'Quý': ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang'],
};
