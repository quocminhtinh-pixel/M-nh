import { TarotCard, TarotSuit } from '../types/esoteric';

const MAJOR_ARCANA_RAW: {
  n: number;
  rom: string;
  en: string;
  vi: string;
  el: string;
  ast: string;
  kwU: string[];
  kwR: string[];
  up: string;
  rev: string;
}[] = [
  { n: 0, rom: '0', en: 'The Fool', vi: 'Kẻ Khờ', el: 'Khí', ast: 'Sao Thiên Vương', kwU: ['Khởi đầu mới', 'Tự do', 'Niềm tin'], kwR: ['Bốc đồng', 'Thiếu chuẩn bị', 'Ngây thơ'], up: 'Một hành trình mới hoàn toàn đang mở ra. Hãy bước đi với tâm thế cởi mở và lòng tin vào trực giác.', rev: 'Cẩn trọng trước những quyết định vội vàng hoặc đánh giá thấp rủi ro thực tế trước mắt.' },
  { n: 1, rom: 'I', en: 'The Magician', vi: 'Nhà Ảo Thuật', el: 'Khí', ast: 'Sao Thủy', kwU: ['Hiện thực hóa', 'Tài năng', 'Chủ động'], kwR: ['Phân tâm', 'Thiếu chân thành', 'Chần chừ'], up: 'Mọi nguồn lực cần thiết đều đang ở trong tay bạn. Ý chí tập trung sẽ biến dự định thành kết quả.', rev: 'Năng lượng đang bị phân tán hoặc ai đó xung quanh chưa nói hết sự thật.' },
  { n: 2, rom: 'II', en: 'The High Priestess', vi: 'Nữ Tư Tế', el: 'Nước', ast: 'Mặt Trăng', kwU: ['Trực giác', 'Bí ẩn', 'Nội tâm'], kwR: ['Bỏ qua linh cảm', 'Bí mật lộ diện', 'Rối ren'], up: 'Câu trả lời nằm ở khoảng lặng bên trong bạn. Hãy quan sát và lắng nghe trực giác hơn là vội vã.', rev: 'Bạn đang phớt lờ tín hiệu từ nội tâm hoặc để cảm xúc bề nổi che mờ sự thật sâu xa.' },
  { n: 3, rom: 'III', en: 'The Empress', vi: 'Hoàng Hậu', el: 'Đất', ast: 'Sao Kim', kwU: ['Trù phú', 'Nuôi dưỡng', 'Sáng tạo'], kwR: ['Cạn năng lượng', 'Phụ thuộc', 'Quá bảo bọc'], up: 'Thời kỳ sinh sôi nảy nở của tình yêu, gia đạo và sáng tạo. Hãy chăm sóc bản thân và những điều bạn thương.', rev: 'Cần lập lại sự cân bằng giữa cho đi và chăm lo cho chính mình, tránh bao bọc quá mức.' },
  { n: 4, rom: 'IV', en: 'The Emperor', vi: 'Hoàng Đế', el: 'Lửa', ast: 'Bạch Dương', kwU: ['Kỷ luật', 'Vững chãi', 'Lãnh đạo'], kwR: ['Cứng nhắc', 'Áp đặt', 'Mất kiểm soát'], up: 'Thiết lập cấu trúc, ranh giới rõ ràng và hành động có chiến lược sẽ giúp bạn làm chủ tình thế.', rev: 'Tránh bảo thủ hoặc quá khắt khe với bản thân và người thân; sự mềm dẻo lúc này rất cần thiết.' },
  { n: 5, rom: 'V', en: 'The Hierophant', vi: 'Giáo Hoàng', el: 'Đất', ast: 'Kim Ngưu', kwU: ['Truyền thống', 'Tri thức', 'Minh sư'], kwR: ['Phá vỡ khuôn mẫu', 'Độc lập', 'Tự tìm lối riêng'], up: 'Giai đoạn học hỏi từ người đi trước, tôn trọng giá trị cốt lõi và tìm điểm tựa tinh thần vững vàng.', rev: 'Đã đến lúc tự chất vấn những quy tắc cũ không còn phù hợp với con đường thật sự của bạn.' },
  { n: 6, rom: 'VI', en: 'The Lovers', vi: 'Đôi Tình Nhân', el: 'Khí', ast: 'Song Tử', kwU: ['Hòa hợp', 'Lựa chọn', 'Gắn kết'], kwR: ['Lệch nhịp', 'Do dự', 'Mất cân bằng'], up: 'Sự kết nối sâu sắc và một lựa chọn quan trọng đến từ trái tim chân thành và giá trị chung.', rev: 'Khoảng cách trong giao tiếp hoặc xung đột giữa lý trí và cảm xúc đang cần được làm rõ.' },
  { n: 7, rom: 'VII', en: 'The Chariot', vi: 'Cỗ Xe Chiến', el: 'Nước', ast: 'Cự Giải', kwU: ['Ý chí', 'Chiến thắng', 'Tiến bước'], kwR: ['Lệch hướng', 'Thiếu kiên nhẫn', 'Chững lại'], up: 'Quyết tâm sắt đá và khả năng dung hòa hai cực cảm xúc – lý trí đưa bạn vượt qua trở ngại.', rev: 'Hãy chậm lại một nhịp để xác định lại phương hướng thay vì gắng sức đi nhanh trong mù mờ.' },
  { n: 8, rom: 'VIII', en: 'Strength', vi: 'Sức Mạnh', el: 'Lửa', ast: 'Sư Tử', kwU: ['Nội lực', 'Kiên nhẫn', 'Dịu dàng'], kwR: ['Hoài nghi', 'Kiệt sức', 'Nóng giận'], up: 'Sức mạnh lớn nhất không nằm ở sự áp chế mà ở lòng trắc ẩn, bản lĩnh và sự tự chủ điềm tĩnh.', rev: 'Cảm xúc dồn nén có thể làm bạn mệt mỏi; hãy ôm ấp phần yếu mềm thay vì ép mình gồng gánh.' },
  { n: 9, rom: 'IX', en: 'The Hermit', vi: 'Ẩn Sĩ', el: 'Đất', ast: 'Xử Nữ', kwU: ['Tĩnh lặng', 'Chiêm nghiệm', 'Soi sáng'], kwR: ['Cô lập', 'Trốn tránh', 'Mông lung'], up: 'Khoảng thời gian lùi lại để tìm câu trả lời chân thực, chữa lành và soi sáng con đường phía trước.', rev: 'Đừng thu mình quá lâu trong nỗi cô đơn; chia sẻ với một người đáng tin sẽ mở ra ánh sáng.' },
  { n: 10, rom: 'X', en: 'Wheel of Fortune', vi: 'Vòng Quay Số Phận', el: 'Lửa', ast: 'Sao Mộc', kwU: ['Bước ngoặt', 'Vận may', 'Chu kỳ'], kwR: ['Trở ngại tạm thời', 'Chậm nhịp', 'Bất ngờ'], up: 'Bánh xe vận mệnh đang xoay chuyển theo hướng mới. Đón nhận sự thay đổi với tâm thế linh hoạt.', rev: 'Một chu kỳ cũ chưa kết thúc hẳn; hãy kiên nhẫn thích nghi thay vì chống lại dòng chảy.' },
  { n: 11, rom: 'XI', en: 'Justice', vi: 'Công Lý', el: 'Khí', ast: 'Thiên Bình', kwU: ['Công bằng', 'Nhân quả', 'Sự thật'], kwR: ['Thiên lệch', 'Né tránh trách nhiệm', 'Chậm rõ'], up: 'Mọi hành động đều nhận lại kết quả tương xứng. Sự minh bạch và khách quan sẽ bảo vệ bạn.', rev: 'Cần nhìn thẳng vào nguyên nhân thật sự thay vì tìm cách biện minh hay đổ lỗi hoàn cảnh.' },
  { n: 12, rom: 'XII', en: 'The Hanged Man', vi: 'Người Treo Ngược', el: 'Nước', ast: 'Sao Hải Vương', kwU: ['Buông bỏ', 'Góc nhìn mới', 'Chờ đợi'], kwR: ['Trì trệ', 'Bám chấp', 'Mệt mỏi vô ích'], up: 'Khi tạm dừng và xoay ngược góc nhìn, bạn sẽ nhận ra giải pháp mà sự vội vàng không thấy được.', rev: 'Đừng tiếp tục hy sinh hay trì hoãn vô thời hạn cho những điều đã mất đi sinh khí.' },
  { n: 13, rom: 'XIII', en: 'Death', vi: 'Tử Thần (Chuyển Hóa)', el: 'Nước', ast: 'Bọ Cạp', kwU: ['Kết thúc', 'Tái sinh', 'Lột xác'], kwR: ['Sợ thay đổi', 'Kéo dài đau cũ', 'Bế tắc'], up: 'Một chương cũ khép lại dứt khoát để nhường chỗ cho sự tái sinh mới mẻ và sâu sắc hơn.', rev: 'Việc níu giữ điều đã hết duyên chỉ làm kéo dài sự nặng nề; hãy can đảm bước sang trang mới.' },
  { n: 14, rom: 'XIV', en: 'Temperance', vi: 'Tiết Độ', el: 'Lửa', ast: 'Nhân Mã', kwU: ['Cân bằng', 'Hài hòa', 'Chữa lành'], kwR: ['Thái quá', 'Thiếu kiên nhẫn', 'Lệch nhịp'], up: 'Pha trộn khéo léo giữa lý trí và cảm xúc, công việc và nghỉ ngơi để tìm lại bình an bền vững.', rev: 'Một phương diện nào đó đang bị đẩy quá mức; hãy điều chỉnh nhịp sống dịu lại ngay lúc này.' },
  { n: 15, rom: 'XV', en: 'The Devil', vi: 'Ác Quỷ', el: 'Đất', ast: 'Ma Kết', kwU: ['Ràng buộc', 'Cám dỗ', 'Bóng tối nội tâm'], kwR: ['Giải thoát', 'Tỉnh thức', 'Cắt đứt độc hại'], up: 'Nhận diện những thói quen, nỗi sợ hoặc mối quan hệ đang âm thầm giữ chân bạn trong vòng lặp cũ.', rev: 'Bạn đang nhìn rõ sợi xích vô hình và có đủ ý chí để tự tháo gỡ, giành lại tự do.' },
  { n: 16, rom: 'XVI', en: 'The Tower', vi: 'Tòa Tháp', el: 'Lửa', ast: 'Sao Hỏa', kwU: ['Thức tỉnh đột ngột', 'Đổ vỡ cũ', 'Sự thật'], kwR: ['Trì hoãn biến cố', 'Lo âu', 'Chống cự'], up: 'Một sự thật hoặc biến cố làm lung lay nền móng giả tạo để bạn xây lại trên gốc rễ chân thật hơn.', rev: 'Thay vì sợ hãi sự sụp đổ, hãy chủ động điều chỉnh những điểm yếu đã lộ ra từ sớm.' },
  { n: 17, rom: 'XVII', en: 'The Star', vi: 'Ngôi Sao', el: 'Khí', ast: 'Bảo Bình', kwU: ['Hy vọng', 'Chữa lành', 'Cảm hứng'], kwR: ['Hoài nghi', 'Mất niềm tin', 'Mỏi mệt'], up: 'Sau giông bão là bầu trời thanh sáng. Niềm tin, sức sống và cảm hứng tinh khôi đang trở về.', rev: 'Hãy dịu dàng với trái tim mình và khơi lại ngọn đèn nhỏ bên trong bằng những niềm vui giản dị.' },
  { n: 18, rom: 'XVIII', en: 'The Moon', vi: 'Mặt Trăng', el: 'Nước', ast: 'Song Ngư', kwU: ['Ảo ảnh', 'Tiềm thức', 'Nhạy cảm'], kwR: ['Sáng tỏ dần', 'Vượt nỗi sợ', 'Giải trừ hiểu lầm'], up: 'Chưa phải mọi thứ đều hiện rõ dưới ánh trăng. Cẩn trọng trước suy diễn và lắng nghe giấc mơ sâu xa.', rev: 'Sương mù đang dần tan; sự thật bắt đầu hiện lên giúp bạn buông bỏ nỗi lo vô cớ.' },
  { n: 19, rom: 'XIX', en: 'The Sun', vi: 'Mặt Trời', el: 'Lửa', ast: 'Mặt Trời', kwU: ['Rạng rỡ', 'Thành công', 'Niềm vui'], kwR: ['Lạc quan tạm lắng', 'Áp lực nhỏ', 'Trễ niềm vui'], up: 'Năng lượng quang minh, hạnh phúc chân thật, sự công nhận rõ ràng và sinh khí dồi dào đang tỏa chiếu.', rev: 'Niềm vui vẫn ở đó, chỉ cần gạt bỏ bớt tự ti hoặc sự cầu toàn không cần thiết.' },
  { n: 20, rom: 'XX', en: 'Judgement', vi: 'Phán Xét', el: 'Lửa', ast: 'Sao Diêm Vương', kwU: ['Thức tỉnh', 'Gọi tên sứ mệnh', 'Tha thứ'], kwR: ['Tự trách', 'Chần chừ', 'Khó buông quá khứ'], up: 'Thời khắc nhìn lại chặng đường đã qua, tha thứ cho bản thân và đáp lại tiếng gọi trưởng thành mới.', rev: 'Đừng để những sai lầm cũ giam hãm tương lai; mỗi bài học đã hoàn thành vai trò của nó.' },
  { n: 21, rom: 'XXI', en: 'The World', vi: 'Thế Giới', el: 'Đất', ast: 'Sao Thổ', kwU: ['Viên mãn', 'Hoàn thành', 'Tự do'], kwR: ['Dang dở', 'Chậm khép lại', 'Thiếu một bước'], up: 'Một chu kỳ lớn khép lại trọn vẹn và thành tựu rực rỡ. Bạn đã sẵn sàng mở ra chân trời rộng lớn hơn.', rev: 'Chỉ còn vài mảnh ghép cuối cùng cần hoàn tất để khép lại hành trình này thật nhẹ nhõm.' },
];

type SuitSpec = {
  suit: Exclude<TarotSuit, 'major'>;
  nameEn: string;
  nameVi: string;
  element: string;
  theme: string;
  ranks: { num: number; en: string; vi: string; kwU: string[]; kwR: string[]; up: string; rev: string }[];
};

const SUIT_SPECS: SuitSpec[] = [
  {
    suit: 'wands',
    nameEn: 'Wands',
    nameVi: 'Gậy',
    element: 'Lửa',
    theme: 'đam mê, ý chí, sự nghiệp và sáng tạo',
    ranks: [
      { num: 1, en: 'Ace', vi: 'Át', kwU: ['Cảm hứng mới', 'Nhiệt huyết'], kwR: ['Trì hoãn', 'Cạn hứng'], up: 'Ngọn lửa sáng tạo và động lực hành động vừa được châm lên mạnh mẽ.', rev: 'Ý tưởng hay nhưng cần rõ kế hoạch để không tắt lịm giữa chừng.' },
      { num: 2, en: 'Two', vi: 'Hai', kwU: ['Hoạch định', 'Tầm nhìn'], kwR: ['Ngại bước', 'Do dự'], up: 'Bạn đang cầm cả quả địa cầu trong tay để lên kế hoạch mở rộng tương lai.', rev: 'Nỗi sợ rời vùng an toàn khiến bạn chần chừ trước bước đi đầu tiên.' },
      { num: 3, en: 'Three', vi: 'Ba', kwU: ['Mở rộng', 'Chờ tín hiệu'], kwR: ['Chậm trễ', 'Vướng mắc nhỏ'], up: 'Những nỗ lực ban đầu bắt đầu vươn xa; cơ hội hợp tác đang đến gần.', rev: 'Kế hoạch cần điều chỉnh lại tiến độ hoặc kỳ vọng thực tế hơn.' },
      { num: 4, en: 'Four', vi: 'Bốn', kwU: ['Ăn mừng', 'Ổn định'], kwR: ['Bất an nhẹ', 'Chưa trọn vẹn'], up: 'Cột mốc vui vẻ, bình yên nơi gia đạo hoặc thành quả bước đầu đáng tự hào.', rev: 'Hãy quan tâm thêm đến không khí hòa thuận giữa những người thân quanh bạn.' },
      { num: 5, en: 'Five', vi: 'Năm', kwU: ['Cạnh tranh', 'Va chạm ý kiến'], kwR: ['Hóa giải', 'Né xung đột'], up: 'Nhiều luồng ý kiến trái chiều tạo sự căng thẳng nhưng cũng thúc đẩy tiến bộ.', rev: 'Đã đến lúc lùi lại khỏi cuộc tranh luận không đem lại kết quả chung.' },
      { num: 6, en: 'Six', vi: 'Sáu', kwU: ['Thắng lợi', 'Ghi nhận'], kwR: ['Áp lực kỳ vọng', 'Chậm công nhận'], up: 'Nỗ lực bền bỉ của bạn được tỏa sáng và nhận được sự ngưỡng mộ xứng đáng.', rev: 'Thành công thật sự bền vững hơn khi bạn không quá phụ thuộc lời khen bên ngoài.' },
      { num: 7, en: 'Seven', vi: 'Bảy', kwU: ['Giữ lập trường', 'Kiên cường'], kwR: ['Quá tải', 'Lung lay'], up: 'Hãy bảo vệ ranh giới và giá trị mà bạn đã dày công xây dựng.', rev: 'Chọn lựa cuộc chiến đáng sức mình thay vì phản ứng với mọi áp lực.' },
      { num: 8, en: 'Eight', vi: 'Tám', kwU: ['Tốc độ', 'Tin nhanh'], kwR: ['Trễ nhịp', 'Hấp tấp'], up: 'Tình thế chuyển động dồn dập theo hướng tích cực, tin vui sớm tới.', rev: 'Tránh vội vàng ra quyết định trước khi kiểm tra đầy đủ thông tin.' },
      { num: 9, en: 'Nine', vi: 'Chín', kwU: ['Bền chí', 'Đề phòng'], kwR: ['Kiệt sức', 'Nghi ngại quá mức'], up: 'Bạn đã đi rất gần đích đến; giữ vững bản lĩnh thêm một chặng cuối.', rev: 'Cho phép bản thân nghỉ ngơi và hạ bớt lớp phòng vệ quá căng cứng.' },
      { num: 10, en: 'Ten', vi: 'Mười', kwU: ['Gánh nặng', 'Trách nhiệm'], kwR: ['Buông bớt', 'Chia sẻ'], up: 'Bạn đang gồng gánh quá nhiều việc một mình dù sắp hoàn thành chặng đường.', rev: 'Học cách ủy quyền và đặt xuống những trách nhiệm không thuộc về bạn.' },
      { num: 11, en: 'Page', vi: 'Tiểu Đồng', kwU: ['Tin mới', 'Tò mò'], kwR: ['Thiếu kiên nhẫn', 'Chưa rõ hướng'], up: 'Một tin tức sôi nổi hoặc ý tưởng mới đầy hào hứng đang gõ cửa.', rev: 'Biến nhiệt huyết ban đầu thành hành động kỷ luật thay vì bỏ dở.' },
      { num: 12, en: 'Knight', vi: 'Hiệp Sĩ', kwU: ['Phiêu lưu', 'Quyết liệt'], kwR: ['Nóng vội', 'Bất ổn'], up: 'Hành động táo bạo, giàu năng lượng và sẵn sàng chinh phục mục tiêu mới.', rev: 'Kiềm chế sự bốc đồng để giữ thành quả đi xa hơn.' },
      { num: 13, en: 'Queen', vi: 'Hoàng Hậu', kwU: ['Tự tin', 'Ấm áp'], kwR: ['Nóng tính', 'Ghen tuông'], up: 'Sức hút tự nhiên, lạc quan và bản lĩnh truyền lửa cho mọi người xung quanh.', rev: 'Nuôi dưỡng sự tự tin từ bên trong thay vì so sánh mình với người khác.' },
      { num: 14, en: 'King', vi: 'Quốc Vương', kwU: ['Tầm nhìn', 'Dẫn dắt'], kwR: ['Độc đoán', 'Thiếu lắng nghe'], up: 'Bản lĩnh lãnh đạo chín muồi, dám nhận trách nhiệm và khai mở con đường lớn.', rev: 'Lắng nghe đội ngũ và người thương sẽ giúp sức mạnh của bạn trọn vẹn hơn.' },
    ],
  },
  {
    suit: 'cups',
    nameEn: 'Cups',
    nameVi: 'Cốc',
    element: 'Nước',
    theme: 'cảm xúc, tình duyên, trực giác và chữa lành',
    ranks: [
      { num: 1, en: 'Ace', vi: 'Át', kwU: ['Tình cảm mới', 'Mở lòng'], kwR: ['Dồn nén', 'Cạn cảm xúc'], up: 'Suối nguồn tình yêu thương, sự chữa lành và rung động tinh khôi tuôn trào.', rev: 'Hãy tự yêu thương và vỗ về mình trước khi mong chờ từ bên ngoài.' },
      { num: 2, en: 'Two', vi: 'Hai', kwU: ['Tương thông', 'Kết đôi'], kwR: ['Mất cân bằng', 'Hiểu lầm'], up: 'Sự hòa hợp đẹp đẽ giữa hai trái tim biết tôn trọng và lắng nghe nhau.', rev: 'Cần đối thoại thẳng thắn để xóa tan khoảng cách vô hình.' },
      { num: 3, en: 'Three', vi: 'Ba', kwU: ['Sum họp', 'Niềm vui'], kwR: ['Thị phi nhỏ', 'Cảm giác lạc lõng'], up: 'Khoảnh khắc ấm áp bên bạn bè, tri kỷ và những tin mừng đáng chia sẻ.', rev: 'Tránh cuốn vào chuyện bàn tán bên ngoài và giữ thời gian cho bản thân.' },
      { num: 4, en: 'Four', vi: 'Bốn', kwU: ['Thờ ơ', 'Tự hỏi'], kwR: ['Bừng tỉnh', 'Sẵn sàng đón nhận'], up: 'Bạn đang chán nản với điều quen thuộc mà bỏ lỡ cơ hội mới ngay trước mắt.', rev: 'Hãy mở lòng trở lại — một cánh cửa mới đang chờ bạn nhìn thấy.' },
      { num: 5, en: 'Five', vi: 'Năm', kwU: ['Tiếc nuối', 'Buồn bã'], kwR: ['Chấp nhận', 'Chữa lành'], up: 'Nỗi buồn là có thật, nhưng vẫn còn những chiếc cốc lành lặn phía sau bạn.', rev: 'Bạn đang dần bước qua mất mát và tìm lại ý nghĩa mới.' },
      { num: 6, en: 'Six', vi: 'Sáu', kwU: ['Hoài niệm', 'Ngây thơ'], kwR: ['Mắc kẹt quá khứ', 'Trưởng thành'], up: 'Ký ức đẹp, sự dịu dàng hoặc một người cũ mang lại hơi ấm tinh thần.', rev: 'Trân trọng kỷ niệm nhưng đừng để quá khứ ngăn cản hạnh phúc hiện tại.' },
      { num: 7, en: 'Seven', vi: 'Bảy', kwU: ['Nhiều lựa chọn', 'Mộng mơ'], kwR: ['Tỉnh táo', 'Rõ mục tiêu'], up: 'Cẩn thận trước những viễn cảnh quá lung linh; cần gạn lọc thực tế trước khi chọn.', rev: 'Bạn bắt đầu nhìn xuyên qua ảo ảnh để chọn điều thật sự phù hợp.' },
      { num: 8, en: 'Eight', vi: 'Tám', kwU: ['Rời đi', 'Tìm ý nghĩa sâu'], kwR: ['Lưu luyến', 'Sợ bước tiếp'], up: 'Dũng cảm rời bỏ điều không còn nuôi dưỡng tâm hồn để hướng tới chân lý lớn hơn.', rev: 'Hãy hỏi thật lòng xem bạn đang ở lại vì yêu thương hay chỉ vì thói quen.' },
      { num: 9, en: 'Nine', vi: 'Chín', kwU: ['Ước nguyện thành', 'Hài lòng'], kwR: ['Thiếu sâu lắng', 'Tham cầu thêm'], up: 'Cảm giác viên mãn và niềm vui khi một mong ước lớn dần thành hiện thực.', rev: 'Hạnh phúc đích thực đến từ sự biết đủ và gắn kết chân thành.' },
      { num: 10, en: 'Ten', vi: 'Mười', kwU: ['Gia đạo viên mãn', 'Bình an'], kwR: ['Rạn nứt nhỏ', 'Kỳ vọng quá cao'], up: 'Bức tranh sum vầy ấm áp, sự hòa thuận sâu bền trong tình yêu và gia đình.', rev: 'Xây dựng sự thấu hiểu từng ngày thay vì chạy theo hình mẫu hoàn hảo.' },
      { num: 11, en: 'Page', vi: 'Tiểu Đồng', kwU: ['Lời nhắn dịu dàng', 'Cảm hứng'], kwR: ['Nhạy cảm quá mức', 'Ngập ngừng'], up: 'Tin tức lãng mạn, lời xin lỗi chân thành hoặc dòng cảm hứng nghệ thuật.', rev: 'Đừng để sự tự ti khiến bạn che giấu điều trái tim muốn nói.' },
      { num: 12, en: 'Knight', vi: 'Hiệp Sĩ', kwU: ['Lãng mạn', 'Lời tỏ tình'], kwR: ['Thiếu thực tế', 'Dễ đổi ý'], up: 'Một lời mời ấm áp, cử chỉ ngọt ngào và sự theo đuổi giàu cảm xúc.', rev: 'Nhìn vào hành động lâu dài bên cạnh những lời nói hoa mỹ.' },
      { num: 13, en: 'Queen', vi: 'Hoàng Hậu', kwU: ['Thấu cảm', 'Trực giác mạnh'], kwR: ['Quá tải cảm xúc', 'Thiếu ranh giới'], up: 'Tâm hồn nhân ái, sâu sắc và có khả năng chữa lành bằng sự hiện diện êm dịu.', rev: 'Đừng hấp thụ hết nỗi buồn của người khác mà quên bảo vệ năng lượng riêng.' },
      { num: 14, en: 'King', vi: 'Quốc Vương', kwU: ['Điềm tĩnh', 'Trí tuệ cảm xúc'], kwR: ['Giấu cảm xúc', 'Thao túng ngầm'], up: 'Bản lĩnh làm chủ sóng gió nội tâm, vừa sâu sắc vừa công tâm dịu dàng.', rev: 'Bộc lộ sự yếu mềm đúng lúc sẽ giúp mối quan hệ thêm tin cậy.' },
    ],
  },
  {
    suit: 'swords',
    nameEn: 'Swords',
    nameVi: 'Kiếm',
    element: 'Khí',
    theme: 'trí tuệ, sự thật, giao tiếp và thử thách tâm trí',
    ranks: [
      { num: 1, en: 'Ace', vi: 'Át', kwU: ['Sáng suốt', 'Chân lý'], kwR: ['Rối trí', 'Hiểu sai'], up: 'Khoảnh khắc bừng sáng về tư duy, sự thật được cắt lớp rõ ràng mạch lạc.', rev: 'Tạm dừng tranh luận và thu thập thêm dữ kiện trước khi kết luận.' },
      { num: 2, en: 'Two', vi: 'Hai', kwU: ['Bế tắc lựa chọn', 'Giữ cân bằng'], kwR: ['Đã rõ hướng', 'Bị ép chọn'], up: 'Bạn đang tạm nhắm mắt để tránh một quyết định khó xử giữa hai phía.', rev: 'Càng né tránh càng mỏi mệt; hãy tháo băng bịt mắt để nhìn thẳng sự thật.' },
      { num: 3, en: 'Three', vi: 'Ba', kwU: ['Tổn thương', 'Sự thật nhói lòng'], kwR: ['Tha thứ', 'Hồi phục'], up: 'Một nỗi đau cần được gọi tên và khóc cạn để trái tim được thanh lọc.', rev: 'Vết thương bắt đầu khép miệng; sự buông bỏ đang chữa lành bạn.' },
      { num: 4, en: 'Four', vi: 'Bốn', kwU: ['Nghỉ ngơi', 'Phục hồi'], kwR: ['Quá mệt mỏi', 'Nóng vội quay lại'], up: 'Tạm rút lui khỏi ồn ào để tĩnh dưỡng tâm trí và nạp lại năng lượng.', rev: 'Đừng ép bản thân chạy tiếp khi cơ thể và tinh thần vẫn đang kêu gọi nghỉ ngơi.' },
      { num: 5, en: 'Five', vi: 'Năm', kwU: ['Tranh thắng thua', 'Căng thẳng'], kwR: ['Làm lành', 'Hạ cái tôi'], up: 'Một chiến thắng nhờ tranh cãi có thể để lại nhiều sứt mẻ hơn là niềm vui.', rev: 'Chọn bình an thay vì phải chứng minh mình luôn đúng.' },
      { num: 6, en: 'Six', vi: 'Sáu', kwU: ['Chuyển tiếp', 'Rời vùng giông'], kwR: ['Khó buông', 'Quay lại chuyện cũ'], up: 'Hành trình bước rời giai đoạn sóng gió tiến về vùng nước bình lặng hơn.', rev: 'Dù còn vướng bận tinh thần, bạn vẫn đang di chuyển đúng hướng.' },
      { num: 7, en: 'Seven', vi: 'Bảy', kwU: ['Chiến lược', 'Giữ kín'], kwR: ['Lộ sự thật', 'Thú nhận'], up: 'Cần sự khéo léo, tỉnh táo và kiểm tra kỹ trước khi đặt trọn niềm tin.', rev: 'Không cần phải gánh bí mật hoặc đi đường vòng nữa — thẳng thắn sẽ nhẹ hơn.' },
      { num: 8, en: 'Eight', vi: 'Tám', kwU: ['Tự trói mình', 'Bế tắc suy nghĩ'], kwR: ['Tự do', 'Gỡ bỏ niềm tin sai'], up: 'Phần lớn rào cản lúc này đến từ nỗi sợ trong tâm trí chứ không phải thực tế.', rev: 'Bạn đang nhìn thấy lối thoát mà trước đây từng bỏ qua.' },
      { num: 9, en: 'Nine', vi: 'Chín', kwU: ['Lo âu', 'Mất ngủ'], kwR: ['Tìm trợ giúp', 'Bình minh tới'], up: 'Những suy nghĩ lặp đi lặp lại về đêm khiến bạn phóng đại nỗi sợ hơn thực tế.', rev: 'Cơn ác mộng đang qua đi; chia sẻ nỗi lo sẽ giúp lòng nhẹ hơn nhiều.' },
      { num: 10, en: 'Ten', vi: 'Mười', kwU: ['Chạm đáy', 'Khép lại đau thương'], kwR: ['Hồi sinh', 'Bình minh mới'], up: 'Giai đoạn khó khăn nhất đã chạm điểm kết thúc; từ đây chỉ còn đi lên.', rev: 'Bài học sâu sắc đã qua đi để mở ra sức mạnh tái sinh vững vàng.' },
      { num: 11, en: 'Page', vi: 'Tiểu Đồng', kwU: ['Quan sát', 'Tư duy nhanh'], kwR: ['Nói vội', 'Đa nghi'], up: 'Sự nhạy bén, hiếu kỳ và tinh thần học hỏi điều mới mẻ.', rev: 'Cẩn trọng lời nói sắc bén vô tình làm tổn thương người đối diện.' },
      { num: 12, en: 'Knight', vi: 'Hiệp Sĩ', kwU: ['Dứt khoát', 'Phản ứng nhanh'], kwR: ['Hấp tấp', 'Gắt gỏng'], up: 'Hành động thẳng thắn, mạnh mẽ và bảo vệ lẽ phải không ngại đối đầu.', rev: 'Lùi một bước để suy nghĩ chín chắn trước khi lên tiếng.' },
      { num: 13, en: 'Queen', vi: 'Hoàng Hậu', kwU: ['Sắc sảo', 'Độc lập'], kwR: ['Lạnh lùng', 'Khắt khe'], up: 'Tư duy minh bạch, ranh giới rõ ràng và khả năng nhìn thấu bản chất vấn đề.', rev: 'Kết hợp trí tuệ sắc bén với lòng bao dung ấm áp.' },
      { num: 14, en: 'King', vi: 'Quốc Vương', kwU: ['Công minh', 'Logic cao'], kwR: ['Độc tài', 'Cứng nhắc'], up: 'Quyết định khách quan dựa trên dữ kiện, kỷ luật và đạo đức rõ ràng.', rev: 'Tránh dùng lý trí sắc lạnh để gạt bỏ cảm xúc chân thành.' },
    ],
  },
  {
    suit: 'pentacles',
    nameEn: 'Pentacles',
    nameVi: 'Tiền',
    element: 'Đất',
    theme: 'tài lộc, công việc, sức khỏe và giá trị bền vững',
    ranks: [
      { num: 1, en: 'Ace', vi: 'Át', kwU: ['Cơ hội tài chính', 'Nền móng'], kwR: ['Lỡ cơ hội', 'Chi tiêu thiếu kế hoạch'], up: 'Một hạt giống thịnh vượng mới về công việc, tài sản hoặc sức khỏe đang đến.', rev: 'Chỉnh lại thói quen quản trị tài chính trước khi đón cơ hội mới.' },
      { num: 2, en: 'Two', vi: 'Hai', kwU: ['Cân đối', 'Linh hoạt'], kwR: ['Mất cân bằng', 'Quá tải việc'], up: 'Khéo léo xoay sở giữa nhiều nhiệm vụ, dòng tiền và cuộc sống cá nhân.', rev: 'Đơn giản hóa ưu tiên để tránh đánh rơi điều quan trọng nhất.' },
      { num: 3, en: 'Three', vi: 'Ba', kwU: ['Hợp tác', 'Tay nghề'], kwR: ['Thiếu ăn ý', 'Chưa đồng bộ'], up: 'Sự cộng tác chuyên nghiệp và trau chuốt kỹ năng mang lại thành quả vững chắc.', rev: 'Làm rõ vai trò và kỳ vọng để tránh công sức bị phân tán.' },
      { num: 4, en: 'Four', vi: 'Bốn', kwU: ['Giữ chặt', 'Tiết kiệm'], kwR: ['Buông bớt', 'Rộng mở'], up: 'Ý thức bảo toàn tài sản tốt, nhưng cẩn trọng đừng quá khép mình vì lo mất.', rev: 'Học cách lưu thông năng lượng tiền bạc và cảm xúc một cách lành mạnh.' },
      { num: 5, en: 'Five', vi: 'Năm', kwU: ['Khó khăn tạm thời', 'Cần nâng đỡ'], kwR: ['Vượt khó', 'Ánh sáng mở ra'], up: 'Giai đoạn thắt lưng buộc bụng hoặc cảm giác thiếu thốn; đừng ngại tìm sự hỗ trợ.', rev: 'Khó khăn dần lùi lại, giải pháp thực tế đang xuất hiện quanh bạn.' },
      { num: 6, en: 'Six', vi: 'Sáu', kwU: ['Sẻ chia', 'Cân bằng cho nhận'], kwR: ['Lệch cán cân', 'Nợ ân tình'], up: 'Dòng chảy hào phóng, sự giúp đỡ kịp thời và công bằng trong trao đổi.', rev: 'Giữ rõ ranh giới để sự cho đi không biến thành cảm giác mệt mỏi.' },
      { num: 7, en: 'Seven', vi: 'Bảy', kwU: ['Kiên nhẫn chờ gặt', 'Đánh giá'], kwR: ['Nóng ruột', 'Đầu tư lệch'], up: 'Dừng lại nhìn lại vườn cây bạn đã gieo trồng và điều chỉnh để gặt hái bền lâu.', rev: 'Rà soát lại nơi bạn đang đổ công sức xem có thật sự sinh lợi hay không.' },
      { num: 8, en: 'Eight', vi: 'Tám', kwU: ['Chuyên tâm', 'Rèn nghề'], kwR: ['Chán nản', 'Qua loa'], up: 'Sự cần mẫn, kỷ luật và tinh thần học hỏi nâng tầm giá trị bản thân rõ rệt.', rev: 'Tìm lại niềm vui trong từng chi tiết nhỏ thay vì làm việc theo quán tính.' },
      { num: 9, en: 'Nine', vi: 'Chín', kwU: ['Độc lập', 'Sung túc'], kwR: ['Tốn kém quá tay', 'Chưa thật an'], up: 'Tận hưởng thành quả tự tay gặt hái, sự thanh lịch và tự chủ vững vàng.', rev: 'Kiểm soát chi tiêu xa xỉ và trân trọng sự giản dị đủ đầy.' },
      { num: 10, en: 'Ten', vi: 'Mười', kwU: ['Di sản', 'Thịnh vượng bền'], kwR: ['Bất đồng tài sản', 'Lo toan dài hạn'], up: 'Nền tảng gia đạo vững bền, tích lũy dài hạn và phước lành truyền đời.', rev: 'Thảo luận minh bạch về tài chính và trách nhiệm gia đình để giữ hòa khí.' },
      { num: 11, en: 'Page', vi: 'Tiểu Đồng', kwU: ['Học hỏi thực tế', 'Tin công việc'], kwR: ['Trì trệ', 'Thiếu tập trung'], up: 'Cơ hội học kỹ năng mới hoặc bắt đầu dự án nhỏ mang tiềm năng ổn định.', rev: 'Biến kế hoạch trên giấy thành bước hành động nhỏ ngay hôm nay.' },
      { num: 12, en: 'Knight', vi: 'Hiệp Sĩ', kwU: ['Bền bỉ', 'Đáng tin'], kwR: ['Cứng nhắc', 'Chậm chạp quá'], up: 'Tiến chậm nhưng chắc, trung thực, kiên trì và cực kỳ giữ chữ tín.', rev: 'Mở lòng với phương pháp mới để không bị tụt lại phía sau.' },
      { num: 13, en: 'Queen', vi: 'Hoàng Hậu', kwU: ['Đảm đang', 'Thực tế'], kwR: ['Quá bận rộn', 'Quên mình'], up: 'Năng lượng nuôi dưỡng ấm áp, quản trị gia đình và tài chính khéo léo.', rev: 'Dành lại thời gian nghỉ ngơi cho riêng bạn bên cạnh chăm lo người khác.' },
      { num: 14, en: 'King', vi: 'Quốc Vương', kwU: ['Thịnh vượng', 'Vững vàng'], kwR: ['Tham an toàn', 'Nặng vật chất'], up: 'Đỉnh cao của sự ổn định, thành công kinh doanh và khả năng nâng đỡ cộng đồng.', rev: 'Cân bằng giữa tích lũy vật chất với niềm vui tinh thần đích thực.' },
    ],
  },
];

export const TAROT_DECK: TarotCard[] = [
  ...MAJOR_ARCANA_RAW.map((m): TarotCard => ({
    id: m.n,
    code: `major_${m.n}`,
    nameEn: m.en,
    nameVi: m.vi,
    arcana: 'Major',
    suit: 'major',
    number: m.n,
    romanNumeral: m.rom,
    element: m.el,
    astrology: m.ast,
    keywordsUpright: m.kwU,
    keywordsReversed: m.kwR,
    uprightMeaning: m.up,
    reversedMeaning: m.rev,
    domains: {
      tinh_duyen: `Trong tình duyên, lá ${m.vi} (${m.en}) mang năng lượng “${m.kwU[0].toLowerCase()}”: ${m.up}`,
      gia_dao: `Ở phương diện gia đạo, ${m.vi} nhắc bạn chú trọng sự cân bằng và bài học ${m.kwU[1].toLowerCase()}.`,
      su_nghiep: `Về công danh, đây là dấu hiệu nổi bật liên quan tới ${m.kwU.join(', ').toLowerCase()}.`,
      tai_loc: `Với tài chính, ${m.vi} khuyên bạn tỉnh táo và thuận theo nhịp ${m.kwU[2]?.toLowerCase() ?? 'bền vững'}.`,
      suc_khoe: `Về sức khỏe tinh thần, hãy lắng nghe năng lượng ${m.el} của lá ${m.vi} để điều tiết sinh hoạt.`,
      qua_khu: `Nhìn về quá khứ, ${m.vi} phản chiếu bài học cốt lõi về ${m.kwU[0].toLowerCase()} vẫn đang âm thầm dẫn đường.`,
    },
  })),
  ...SUIT_SPECS.flatMap((spec, suitIdx) =>
    spec.ranks.map((r, idx): TarotCard => ({
      id: 22 + suitIdx * 14 + idx,
      code: `${spec.suit}_${r.num}`,
      nameEn: `${r.en} of ${spec.nameEn}`,
      nameVi: `${r.vi} ${spec.nameVi}`,
      arcana: 'Minor',
      suit: spec.suit,
      number: r.num,
      element: spec.element,
      astrology: `Nguyên tố ${spec.element}`,
      keywordsUpright: r.kwU,
      keywordsReversed: r.kwR,
      uprightMeaning: r.up,
      reversedMeaning: r.rev,
      domains: {
        tinh_duyen: `Về tình cảm, ${r.vi} ${spec.nameVi} gợi mở: ${r.up}`,
        gia_dao: `Trong gia đạo, chú ý năng lượng ${spec.theme}: ${r.up}`,
        su_nghiep: `Trong công việc, ${r.vi} ${spec.nameVi} chỉ ra: ${r.up}`,
        tai_loc: `Về tài lộc, cân nhắc nhịp ${r.kwU[0].toLowerCase()} trước mỗi quyết định chi tiêu.`,
        suc_khoe: `Dưỡng sinh theo nguyên tố ${spec.element}: ${r.rev}`,
        qua_khu: `Dấu ấn từ quá khứ qua bộ ${spec.nameVi} liên quan tới ${r.kwU.join(' & ').toLowerCase()}.`,
      },
    })),
  ),
];

export const SUIT_META: Record<TarotSuit, { label: string; symbol: string; element: string }> = {
  major: { label: 'Ẩn Chính', symbol: '✦', element: 'Tinh tú' },
  wands: { label: 'Bộ Gậy', symbol: '🜂', element: 'Lửa' },
  cups: { label: 'Bộ Cốc', symbol: '🜄', element: 'Nước' },
  swords: { label: 'Bộ Kiếm', symbol: '🜁', element: 'Khí' },
  pentacles: { label: 'Bộ Tiền', symbol: '🜃', element: 'Đất' },
};
