import type { BouquetId, CutePopupItem, FlowerSpeciesId, MoodScore, SeaCreatureId } from "../types";

export const MASCOT_IMAGE = "/src/assets/images/mascot_antam_1798093176091.jpg";

export const MOOD_OPTIONS: Array<{
  score: MoodScore;
  label: string;
  shortLabel: string;
  bg: string;
  activeBg: string;
  text: string;
  barColor: string;
}> = [
  {
    score: 1,
    label: "Rất mệt mỏi",
    shortLabel: "Rất mệt",
    bg: "bg-[#F9EBF0]",
    activeBg: "bg-[#C77D98]",
    text: "text-[#6E344B]",
    barColor: "#D89BB1",
  },
  {
    score: 2,
    label: "Hơi căng thẳng",
    shortLabel: "Căng thẳng",
    bg: "bg-[#FBF2E4]",
    activeBg: "bg-[#C89347]",
    text: "text-[#6B4A1A]",
    barColor: "#E0B475",
  },
  {
    score: 3,
    label: "Bình thường",
    shortLabel: "Ổn áp",
    bg: "bg-[#EFEAF7]",
    activeBg: "bg-[#8873BC]",
    text: "text-[#47386E]",
    barColor: "#B3A1DC",
  },
  {
    score: 4,
    label: "Nhẹ nhàng",
    shortLabel: "Nhẹ nhàng",
    bg: "bg-[#E9F0FA]",
    activeBg: "bg-[#5D83BA]",
    text: "text-[#2D4B75]",
    barColor: "#92B0DB",
  },
  {
    score: 5,
    label: "Tươi vui",
    shortLabel: "Tươi vui",
    bg: "bg-[#E6F4EF]",
    activeBg: "bg-[#4A967D]",
    text: "text-[#245947]",
    barColor: "#86C2AE",
  },
];

export const LEVEL_STAGES = [
  { minExp: 0, level: 1, title: "Hạt mầm bình yên" },
  { minExp: 40, level: 2, title: "Mầm non dịu dàng" },
  { minExp: 90, level: 3, title: "Lá xanh vững vàng" },
  { minExp: 160, level: 4, title: "Nụ hoa oải hương" },
  { minExp: 250, level: 5, title: "Khu vườn an yên" },
];

export const COMFORT_QUOTES: string[] = [
  "Hôm nay bạn không cần phải thật hoàn hảo, chỉ cần đi qua từng giờ thật nhẹ nhàng thôi.",
  "Cây cũng cần ngày nhiều mây để rễ bám sâu hơn; ngày bạn thấy chậm lại cũng không hề vô nghĩa.",
  "Bạn đã cố gắng rất nhiều rồi. Cho phép mình uống một ngụm nước ấm và thở ra thật dài nhé.",
  "Mọi chuyện rồi sẽ có cách gỡ từng nút nhỏ một, bạn không cần giải quyết cả tuần trong tối nay đâu.",
  "Nghỉ ngơi một chút không phải là tụt lại, mà là giữ lại năng lượng cho những điều bạn thương.",
  "Nếu hôm nay chỉ làm được 30% sức, 30% đó vẫn xứng đáng được trân trọng.",
  "Dù ngoài kia có hơi ồn ào, ở đây bạn luôn có một góc nhỏ yên tĩnh để ngồi xuống.",
  "Cảm giác mệt mỏi lúc này chỉ là một đám mây đi ngang qua bầu trời của bạn thôi.",
  "Bạn làm tốt hơn những gì bạn đang tự khắt khe với bản thân rất nhiều đấy.",
  "Chỉ cần hít một hơi thật sâu, mọi lo âu đang giăng kín cũng sẽ thưa ra một khoảng trời.",
  "Cố lên một chút nữa thôi, phiên bản ngày mai của bạn sẽ cảm ơn sự kiên nhẫn hôm nay rất nhiều.",
  "Không cần phải chạy nhanh bằng ai cả, miễn là bạn vẫn đang bước theo nhịp riêng của mình.",
  "Bạn đã từng vượt qua những ngày tưởng như rất khó khăn trước đây — lần này bạn cũng làm được.",
  "Mỗi bước tiến nhỏ xíu hôm nay đều là viên gạch vững chắc xây nên ngày mai nhẹ nhõm hơn.",
  "Đừng quên vỗ vai khen mình một cái vì hôm nay bạn vẫn không bỏ cuộc nhé!",
  "Khi thấy rối bời, cứ chia việc lớn thành một việc siêu nhỏ làm trong 5 phút là đủ tuyệt rồi.",
  "Ánh nắng luôn ở ngay sau tầng mây; có thể hôm nay trời hơi âm u, nhưng bạn vẫn đang đi đúng hướng.",
  "Tin vào bản thân thêm một chút nhé — bên trong bạn có nhiều sức bền hơn bạn nghĩ nhiều đấy.",
  "Làm chậm lại để làm chắc, thở đều để lòng vững — mọi chuyện rồi sẽ êm xuôi theo cách dịu dàng nhất.",
  "Hôm nay có thể chưa rực rỡ, nhưng chỉ cần bạn giữ nụ cười hiền với chính mình là đã thắng rồi.",
  "Đừng so sánh trang đầu tiên của mình với chương giữa của người khác; hành trình của bạn rất đáng quý.",
  "Bạn xứng đáng với tất cả những điều tử tế, bình yên và ấm áp đang chờ phía trước.",
  "Nếu mệt quá thì dựa vào đây nghỉ một nhịp, nạp đầy pin rồi mình lại đi tiếp cùng nhau nhé.",
  "Mỗi lần bạn chọn bình tĩnh hít thở thay vì tự trách mình là một lần bạn mạnh mẽ hơn rất nhiều.",
  "Từng ngày một, từng chút một — bạn đang lớn lên và vững vàng hơn qua chính những điều hôm nay.",
  "Chúc bạn hôm nay gặp thật nhiều điều nhỏ bé dễ thương khiến lòng bất giác mỉm cười.",
  "Không sao nếu kế hoạch bị trễ một chút, bạn luôn có thể bắt đầu lại từ phút giây này.",
  "Bạn đang làm rất tốt rồi! Hãy dịu dàng với trái tim mình như cách bạn thương người bạn thân nhất.",
];

export const OLD_FRIEND_GREETINGS: Array<{ headline: string; message: string }> = [
  {
    headline: "Ê, bạn về rồi à!",
    message:
      "Dạo này có vất vả lắm không? Vào đây ngồi nghỉ chút đi, hôm nay không cần phải gồng nữa đâu. Mình vẫn luôn ở đây nghe bạn kể nè.",
  },
  {
    headline: "Lâu rồi mới ghé thăm nhau nhé.",
    message:
      "Ngoài kia gió bụi hơi nhiều ha. Thả lỏng đôi vai xuống một nhịp đi, ở góc nhỏ này bạn cứ thoải mái là chính mình thôi.",
  },
  {
    headline: "Chào người bạn cũ!",
    message:
      "Mình biết bạn đã cố gắng nhiều hơn những gì bạn nói ra. Dù hôm nay có vui hay hơi chông chênh, cứ bước vào đây với mình một lát nhé.",
  },
  {
    headline: "Hôm nay cậu ổn thật không đó?",
    message:
      "Nếu chưa ổn cũng chẳng sao cả, mình pha sẵn chút bình yên rồi. Cứ từ từ kể cho mình nghe, hoặc ngồi im nghe hoa bay cùng mình cũng được.",
  },
  {
    headline: "Mừng bạn đã quay lại.",
    message:
      "Đừng vội tự trách mình vì bất cứ điều gì hôm nay nhé. Gửi lại hết áp lực ngoài cửa, vào đây thở nhẹ một cái cùng mình nào.",
  },
  {
    headline: "Này, mình đang đợi bạn đấy.",
    message:
      "Một ngày dài trôi qua rồi ha. Bạn làm tốt lắm rồi! Giờ thì để mình đồng hành với bạn trong vài phút thật êm dịu nhé.",
  },
  {
    headline: "Có mình ở đây rồi, đừng lo nhé.",
    message:
      "Dù không giải quyết thay bạn hết mọi chuyện ngoài kia, mình luôn sẵn lòng lắng nghe bạn như một người bạn cũ chẳng bao giờ phán xét.",
  },
  {
    headline: "Ghé vào trú mưa một chút không?",
    message:
      "Những ngày đầu óc rối bời cứ việc tìm đến đây. Hít một hơi thật sâu rồi mình cùng bước vào nhé.",
  },
];

export const ANIMAL_FACTS: string[] = [
  "Rái cá biển thường nắm tay nhau khi ngủ trên mặt nước để không bị sóng cuốn trôi lạc mất bạn.",
  "Bò có thể kết thân thành 'bạn thân' với một con bò khác và nhịp tim sẽ giảm xuống dịu êm khi chúng đứng cạnh nhau.",
  "Chim cánh cụt đực dành nhiều thời gian tìm viên sỏi tròn đẹp nhất bãi biển để tặng 'người thương' làm quà cầu hôn.",
  "Chuột lang nước Capybara hiền đến mức chim chóc, rùa và thậm chí khỉ con rất thích leo lên lưng chúng ngồi sưởi nắng.",
  "Chó sục prairie (sóc đồng cỏ) thường chạm mũi vào nhau giống như một cái 'thơm má' nhẹ mỗi khi gặp lại thành viên trong đàn.",
  "Sóc vô tình trồng hàng nghìn cây mới mỗi năm chỉ vì chúng hay quên mất chỗ mình đã giấu hạt dẻ.",
  "Quokka được mệnh danh là loài động vật hạnh phúc nhất thế giới vì khuôn mặt tự nhiên của chúng luôn trông như đang mỉm cười.",
  "Cá heo gọi tên riêng của từng người bạn trong đàn bằng những tiếng huýt sáo đặc trưng không trùng lặp.",
  "Thỏ con khi thật sự vui vẻ thường bật nhảy xoay người giữa không trung — động tác dễ thương này gọi là 'binky'.",
  "Gấu trúc đỏ khi trời lạnh sẽ lấy chiếc đuôi bông xù quấn quanh người như một chiếc khăn choàng ấm áp.",
  "Mèo dụi đầu vào bạn không chỉ để làm nũng mà còn để đánh dấu mùi hương như một lời nhắn: 'bạn là người nhà của mình'.",
  "Bạch tuộc có tới ba trái tim, hai trái tim bơm máu qua mang và một trái tim bơm máu đi khắp cơ thể.",
  "Chim hồng hạc khi mới nở có bộ lông màu xám trắng, và chỉ dần chuyển sang hồng nhạt nhờ thức ăn giàu sắc tố tự nhiên.",
  "Voi con thích ngậm đầu vòi của mình để tự trấn an, rất giống thói quen mút tay của em bé loài người.",
  "Ong mật có thể nhận ra khuôn mặt của từng con người khác nhau chỉ trong vài giây quan sát.",
  "Chó con đực khi chơi đùa với chó con cái thường cố tình 'nhường' phần thắng để bạn chơi tiếp với mình lâu hơn.",
  "Chim cánh cụt có một tuyến đặc biệt giúp lọc muối từ nước biển nên chúng có thể uống nước biển trực tiếp mà không hại sức khỏe.",
  "Gấu mèo (raccoon) hay nhúng thức ăn vào nước vì đầu ngón tay ướt giúp chúng cảm nhận hình dáng đồ vật nhạy bén hơn.",
  "Hươu cao cổ chỉ cần ngủ khoảng 30 phút đến 2 tiếng mỗi ngày, thường chia thành từng giấc ngủ ngắn vài phút.",
  "Cá ngựa là loài duy nhất có con đực mang thai và ấp trứng trong chiếc túi nhỏ ấm áp trước bụng cho tới ngày cá con chào đời.",
  "Bươm bướm cảm nhận vị ngọt của mật hoa thông qua các tế bào vị giác nằm ngay ở… bàn chân của chúng.",
  "Hải cẩu khi ngủ trong nước đôi khi nổi lơ lửng thẳng đứng như những chiếc phao nhỏ yên bình gọi là 'bottling'.",
  "Sư tử con rất hay giơ chân vồ hụt rồi giả vờ đau nhẹ để sư tử bố có dịp nhảy dựng lên cổ vũ con mình thêm tự tin.",
  "Gấu túi Koala có vân tay giống con người đến mức kính hiển vi thông thường cũng khó phân biệt được.",
  "Chim ruồi là loài chim duy nhất có thể bay lùi, bay lơ lửng tại chỗ và vỗ cánh tới 80 lần mỗi giây.",
  "Đom đóm phát sáng bằng phản ứng hóa học gần như không sinh nhiệt — gần 100% năng lượng được biến thành ánh sáng dịu êm.",
  "Cá voi lưng gù sáng tác những bài hát dài tới hàng chục phút và cả đại dương cùng truyền tai nhau học theo từng mùa.",
  "Nhím con mới sinh ra có những chiếc gai mềm như bông, sau đó vài ngày mới dần cứng cáp lên để tự bảo vệ mình.",
  "Cú mèo có thể xoay đầu tới 270 độ mà không đau cổ nhờ có hệ thống đốt sống cổ và mạch máu cực kỳ linh hoạt.",
  "Cáo Bắc Cực khi ngủ giữa tuyết trắng sẽ cuộn tròn và dùng đuôi dày che kín mũi để giữ hơi ấm cho từng nhịp thở.",
  "Gấu túi Wombat là loài động vật duy nhất được biết đến đi vệ sinh ra hình khối lập phương gọn gàng.",
  "Sữa của hà mã có màu hồng nhạt tự nhiên trông giống như ly sinh tố dâu vậy.",
  "Mèo trưởng thành gần như không bao giờ kêu 'meo' với những con mèo khác — tiếng kêu đó dành riêng để trò chuyện với con người.",
  "Chuột thực sự biết cười khúc khích ở tần số siêu âm và vẫy tai thích thú mỗi khi được cù nhẹ bụng.",
  "Bộ lông gấu Bắc Cực thực chất trong suốt không màu chứ không phải màu trắng; chính ánh sáng phản chiếu tạo nên vẻ trắng muốt.",
  "Đôi mắt tuần lộc tự đổi từ màu vàng hổ phách vào mùa hè sang màu xanh dương thẫm vào mùa đông để nhìn rõ hơn trong tuyết.",
  "Tôm hùm bài tiết nước tiểu qua hai lỗ nhỏ ngay dưới mắt ở phía trước khuôn mặt của chúng.",
  "Gấu túi Koala dành từ 18 đến 22 tiếng mỗi ngày chỉ để ngủ say trên chạc cây bạch đàn.",
  "Ong mật có tới 5 con mắt: hai mắt kép lớn phía trước và ba mắt đơn tí hon trên đỉnh đầu để định hướng theo ánh sáng.",
  "Chuột túi Kangaroo không thể bước lùi lại phía sau do cấu tạo chiếc đuôi cơ bắp và đôi chân sau đặc trưng.",
  "Lợn biển (Manatee) hiền lành sống dưới nước nhưng lại là họ hàng tiến hóa rất gần với loài voi khổng lồ trên cạn.",
  "Kỳ nhông Mexico Axolotl luôn giữ khuôn mặt như đang mỉm cười tươi tắn và có thể tự tái tạo lại chi hay tim bị tổn thương.",
  "Cá voi sát thủ sống thành gia đình gắn bó suốt đời và mỗi đàn đều có một 'phương ngữ' âm thanh riêng biệt.",
  "Con lười có thể nín thở dưới nước tới 40 phút bằng cách chủ động làm chậm nhịp tim xuống còn một phần ba bình thường.",
  "Gấu trúc khổng lồ dành khoảng 12 giờ mỗi ngày chỉ để ngồi nhai tre trúc một cách bình thản.",
  "Voi là một trong số ít loài thú có vú không thể nhảy bật cả bốn chân lên khỏi mặt đất.",
  "Chiếc sừng của tê giác không làm từ xương mà được cấu tạo từ keratin — cùng chất liệu với tóc và móng tay của con người.",
  "Họa tiết sọc đen trắng của mỗi chú ngựa vằn là độc nhất vô nhị trên thế giới, giống như dấu vân tay ở người.",
  "Chim gõ kiến không bị choáng đầu dù mổ gỗ hàng nghìn lần mỗi ngày vì chiếc lưỡi dài quấn quanh hộp sọ giúp giảm chấn.",
  "Giới tính của rùa biển con được quyết định bởi nhiệt độ cát trong tổ: cát ấm cho nhiều rùa cái, cát mát cho nhiều rùa đực.",
  "Cá hề sống thoải mái giữa những xúc tu đầy nọc của hải quỳ nhờ lớp chất nhầy bảo vệ đặc biệt phủ trên da.",
  "Trái tim của một chú cá voi xanh trưởng thành to ngang một chiếc xe hơi nhỏ và nặng tới khoảng 180 kg.",
  "Mèo có thể tạo ra khoảng 100 âm thanh khác nhau, trong khi chó chỉ có khoảng 10 loại âm thanh cơ bản.",
  "Chiếc mũi ướt của chó giúp bắt giữ và hòa tan các phân tử mùi hương trong không khí nhạy bén hơn gấp nhiều lần.",
  "Bọ rùa không chỉ có màu đỏ chấm bi đáng yêu mà còn là người bạn giúp nhà vườn ăn hàng nghìn con rệp hại cây.",
  "Đôi mắt to tròn của đà điểu thực tế có kích thước lớn hơn cả bộ não của chính chúng.",
  "Chuột chũi mũi sao có chiếc mũi gồm 22 xúc tu hồng nhỏ xíu giúp tìm và bắt mồi chỉ trong chưa đầy 0,2 giây.",
  "Chó đốm Dalmatian khi mới chào đời có bộ lông trắng muốt hoàn toàn, phải vài tuần sau các đốm đen mới dần hiện ra.",
  "Gấu trúc đỏ khi bất ngờ hoặc muốn trông oai vệ hơn sẽ đứng thẳng bằng hai chân sau và giơ hai tay lên trời cực kỳ đáng yêu.",
  "Chim hải âu cổ rụt Puffin có chiếc mỏ sặc sỡ biết ngậm gọn cùng lúc hơn chục con cá nhỏ mà không rơi con nào.",
  "Chiếc ngà dài của kỳ lân biển Narwhal thực chất là một chiếc răng nanh mọc xoắn chứa hàng triệu dây thần kinh cảm biến nước biển.",
  "Voi có thể 'nghe' được tiếng bước chân và tín hiệu rung động của đàn voi khác truyền qua lòng đất bằng chính bàn chân của mình.",
  "Chim cánh cụt hoàng đế có thể lặn sâu hơn 500 mét dưới đại dương và nín thở gần 20 phút để tìm cá.",
  "Rái cá biển có một túi da nhỏ dưới nách để cất giữ viên đá yêu thích nhất dùng làm dụng cụ đập vỏ sò.",
  "Sứa bất tử Turritopsis dohrnii có khả năng kỳ diệu quay ngược tế bào trở về giai đoạn ấu trùng khi bị thương hoặc già đi.",
  "Khỉ Marmoset lùn nhỏ đến mức có thể ôm vừa khít quanh một ngón tay cái của người trưởng thành.",
  "Nhiều chú chó Shiba khi quá vui sướng mừng chủ về sẽ cụp hai tai dẹt ra hai bên giống đôi cánh máy bay tí hon.",
  "Vịt mẹ và vịt con tập nhận biết giọng gọi của nhau ngay từ khi vịt con vẫn còn nằm bên trong vỏ trứng.",
  "Chim công đực xòe chiếc đuôi quạt khổng lồ với hàng trăm họa tiết hình mắt óng ánh để thu hút sự chú ý của bạn đời.",
  "Loài cá mập đã bơi lội trong các đại dương trên Trái Đất từ hơn 400 triệu năm trước — lâu đời hơn cả cây thân gỗ và khủng long.",
  "Nhiều cá thể cá mập có tính cách rất riêng biệt: có con tò mò thích khám phá nhưng cũng có con khá nhút nhát.",
  "Rùa khổng lồ Galápagos sống chậm rãi, ngủ tới 16 tiếng mỗi ngày và có tuổi thọ trung bình hơn 100–150 năm.",
  "Chuột lang Guinea pig khi cực kỳ vui sướng sẽ nhảy vọt lên giữa không trung gọi là điệu nhảy 'popcorning'.",
  "Cừu có trí nhớ xã hội đáng kinh ngạc, có thể ghi nhớ khuôn mặt của ít nhất 50 bạn cừu và cả con người suốt nhiều năm.",
  "Lạc đà sở hữu tới ba lớp mí mắt và hai hàng lông mi dày dài để bảo vệ mắt khỏi bão cát sa mạc.",
  "Hổ không chỉ có vằn trên bộ lông mà ngay trên làn da bên dưới cũng mang đúng đường vằn y hệt như vậy.",
  "Báo tuyết vùng núi cao dùng chiếc đuôi dài xù để giữ thăng bằng trên vách đá và quấn quanh mũi giữ ấm khi ngủ.",
  "Chim bồ câu có trí nhớ thị giác rất tốt, nhận diện được khuôn mặt từng người và phân biệt được cả các chữ cái tiếng Anh.",
  "Bọ cánh cứng phân có thể định hướng di chuyển thẳng tắp trong đêm tối bằng cách quan sát dải Ngân Hà trên bầu trời.",
  "Cá nóc khi muốn tự vệ sẽ nhanh chóng nuốt nước để phồng tròn cơ thể lên như quả bóng gai đáng yêu khiến kẻ săn mồi bỏ đi.",
  "Cá heo ngủ bằng cách cho một nửa bán cầu não nghỉ ngơi trong khi nửa còn lại vẫn thức để nhắc chúng nổi lên hít thở.",
  "Tôm tít có đôi mắt sở hữu tới 16 loại tế bào cảm thụ màu sắc (con người chỉ có 3), giúp nhìn thấy cả tia cực tím.",
  "Cá voi trắng Beluga được gọi là 'chim hoàng yến của biển cả' vì thích phát ra hàng loạt tiếng huýt sáo và líu lo vui nhộn.",
  "Hươu sao con mới sinh có bộ lông lốm đốm trắng giúp chúng hòa lẫn hoàn hảo vào ánh nắng lốm đốm dưới tán cây rừng.",
  "Sóc bay có lớp màng da mềm nối cổ tay và cổ chân giúp chúng dang rộng như chiếc dù lượn êm ái từ cành này sang cành khác.",
  "Hải ly là kỹ sư thiên nhiên cừ khôi: chiếc đập gỗ lớn nhất do hải ly xây dựng dài hơn 800 mét, có thể nhìn thấy từ vệ tinh.",
  "Vẹt bố mẹ thường đặt cho mỗi chú vẹt con một âm thanh gọi riêng biệt — giống như đặt tên riêng cho con vậy.",
  "Thiên nga khi bơi bên cạnh bạn đời đôi lúc vô tình tạo thành hình trái tim tuyệt đẹp bằng chiếc cổ cong mềm mại của hai con.",
  "Nhện nhảy tí hon có đôi mắt to đen láy rất đáng yêu và có thể bật nhảy xa gấp 50 lần chiều dài cơ thể mình.",
  "Chồn Meerkat sống rất đoàn kết, luôn có một thành viên đứng thẳng lưng làm 'vệ sĩ' canh gác trong lúc cả đàn tìm mồi.",
  "Gấu Bắc Cực có khứu giác siêu phàm, có thể đánh hơi thấy con mồi cách hơn 1 km hoặc nằm sâu dưới lớp băng tuyết dày.",
  "Ốc sên có thể ngủ một giấc dài kéo dài tới 3 năm nếu thời tiết bên ngoài quá khô hạn và thiếu độ ẩm.",
  "Sao biển không hề có não bộ hay máu; chúng bơm nước biển đi khắp cơ thể để vận chuyển chất dinh dưỡng.",
  "Mỗi chú bò có một họa tiết rãnh mũi hoàn toàn khác nhau, có thể dùng để nhận dạng chính xác như dấu vân tay người.",
  "Đôi mắt kép khổng lồ của chuồn chuồn gồm gần 30.000 thấu kính nhỏ cho phép chúng quan sát hầu như 360 độ xung quanh.",
  "Lợn là loài vật rất thông minh, thích chơi đùa với đồ chơi và dễ dàng học nhận ra tên riêng của mình sau vài ngày.",
  "Dơi ăn quả có đôi mắt to tròn long lanh và khuôn mặt hệt như một chú cún con mọc cánh thích ăn xoài và chuối chín.",
  "Chim hải âu Albatross sở hữu sải cánh rộng hơn 3 mét và có thể vừa chợp mắt vừa lướt gió hàng giờ liền trên mặt biển.",
  "Ngựa có thể ngủ khi đang đứng nhờ cơ chế khóa khớp chân tự nhiên giúp cơ bắp thư giãn mà không bị ngã.",
  "Cá chép Koi có tuổi thọ rất cao nếu được chăm sóc tốt — có chú cá Koi ở Nhật Bản từng sống thọ tới hơn 200 năm.",
  "Cáo sa mạc Fennec có đôi tai to quá khổ siêu dễ thương không chỉ để nghe tiếng côn trùng mà còn giúp tản nhiệt làm mát cơ thể.",
  "Dù thân hình tròn mũm mĩm, gấu túi Wombat có thể chạy nước rút tới 40 km/giờ trong quãng ngắn khi cần thiết.",
  "Chim cánh cụt Gentoo là vận động viên bơi lội nhanh nhất trong thế giới loài chim với tốc độ lên tới 36 km/giờ.",
  "Khỉ đột Gorilla khi ăn được món lá non ngon miệng thường khe khẽ ngân nga một điệu hát nho nhỏ đầy mãn nguyện.",
  "Trâu và chim sáo là đôi bạn cộng sinh tuyệt vời: chim sáo đậu trên lưng ăn ve rận giúp bạn trâu luôn sạch sẽ dễ chịu.",
  "Cá đuối Manta có tỷ lệ kích thước não trên cơ thể lớn nhất trong tất cả các loài cá và biết nhận ra hình ảnh mình trong gương.",
  "Sóc chuột Chipmunk sở hữu hai chiếc túi má co giãn giúp nhét đầy hạt dẻ đến mức hai má phồng tròn như hai chiếc bánh bao.",
  "Chó Golden Retriever có lực cắn dịu nhẹ đến mức có thể ngậm giữ một quả trứng gà sống trong miệng mà không làm vỡ vỏ.",
  "Loài bướm đêm Poodle ở Venezuela có bộ lông trắng xù bồng bềnh khiến nhiều người ngỡ nhầm là chú cún bông mọc cánh.",
  "Tắc kè hoa thay đổi sắc màu không chỉ để ẩn mình mà còn để gửi tín hiệu về tâm trạng bình tĩnh, hào hứng hay cảnh giác.",
  "Hươu cao cổ có chiếc lưỡi dài tới 45 cm màu tím sẫm giúp bảo vệ lưỡi khỏi bị cháy nắng khi vươn cao hái lá.",
  "Hải mã (Walrus) sau khi ngâm nước lạnh lên bờ sưởi nắng sẽ ửng hồng toàn thân do các mạch máu giãn nở để làm ấm.",
  "Gà mẹ thường cất tiếng cục tác êm dịu với những quả trứng sắp nở để gà con làm quen trước với giọng mẹ.",
  "Khỉ tuyết Nhật Bản (khỉ mặt đỏ) nổi tiếng với thói quen ngồi ngâm mình thư giãn hàng giờ trong suối nước nóng giữa mùa đông.",
  "Rùa biển cái sau hàng chục năm trưởng thành vẫn nhớ đường quay trở về đúng bãi biển nơi mình từng chui ra khỏi vỏ trứng.",
  "Chó Newfoundland có màng da giữa các ngón chân giúp bơi lội cực khỏe và nổi tiếng với bản năng cứu hộ dưới nước.",
  "Chuột nhảy Jerboa sống ở sa mạc có đôi chân sau dài mảnh như kangaroo tí hon và nhảy bật zíc-zắc cực nhanh trên cát.",
  "Khi chú kỳ nhông nước Axolotl ngáp hoặc đớp thức ăn, chùm mang hồng xòe như bông hoa hai bên má trông cứ như đang cười tít mắt.",
  "Voi châu Phi trò chuyện với nhau từ khoảng cách hàng cây số bằng những tiếng gầm tần số hạ âm siêu trầm.",
  "Chim bói cá lao thẳng xuống mặt nước bắt cá hầu như không làm bắn giọt nước nào nhờ chiếc mỏ thuôn dài hoàn hảo.",
  "Chồn sương (Ferret) khi vui hết cỡ thường nhảy tưng tưng loạng choạng gọi là điệu nhảy 'weasel war dance' cực kỳ hài hước.",
  "Gấu nâu vào mùa cá hồi sinh sản thường tụ tập bên thác nước ăn cá no nê và ít xảy ra xô xát khi thức ăn dồi dào.",
  "Nhiều loài cá mập có thể rơi vào trạng thái nghỉ ngơi nhẹ bằng cách nằm ở nơi có dòng hải lưu đưa nước qua mang.",
  "Chim én có thể vừa bay lượn trên không vừa bắt côn trùng ăn uống và ngủ những giấc siêu ngắn suốt mùa di cư dài.",
  "Sư tử biển mẹ và con nhận ra giọng gọi riêng biệt của nhau ngay cả giữa hàng trăm chú sư tử biển ồn ào trên bãi đá.",
  "Tê tê là loài thú có vú duy nhất sở hữu bộ áo giáp vảy keratin và biết cuộn tròn thành quả bóng kín mít khi ngủ.",
  "Hàng nghìn chú chim sáo đá bay lượn cùng nhau tạo thành những dải sóng uyển chuyển khổng lồ gọi là vũ điệu 'murmuration'.",
  "Nhím biển trong đại dương thỉnh thoảng đội vỏ sò hoặc mảnh rong lên đầu như chiếc mũ nhỏ để che bớt ánh nắng gắt.",
  "Vịt trời thường xếp hàng ngủ cùng nhau trên mặt nước: những chú vịt nằm ở hai đầu hàng sẽ mở một mắt canh gác cho cả đàn ngủ ngon.",
  "Khi bơi giữa dòng chảy mạnh, hai chú cá ngựa thường móc chiếc đuôi xoắn của mình vào nhau để không bị trôi lạc mất bạn.",
];

const SEEN_FACTS_STORAGE_KEY = "serenemind_seen_animal_facts_v1";

export function loadSeenAnimalFacts(): string[] {
  try {
    const raw = localStorage.getItem(SEEN_FACTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function saveSeenAnimalFacts(seen: string[]): void {
  try {
    localStorage.setItem(SEEN_FACTS_STORAGE_KEY, JSON.stringify(seen));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetSeenAnimalFacts(): void {
  try {
    localStorage.removeItem(SEEN_FACTS_STORAGE_KEY);
  } catch {
    // Ignore storage quota errors
  }
}

export function pickUniqueAnimalFact(): {
  fact: string | null;
  index: number;
  total: number;
  exhausted: boolean;
} {
  const seen = loadSeenAnimalFacts();
  const seenSet = new Set(seen);
  const unseen = ANIMAL_FACTS.filter((fact) => !seenSet.has(fact));

  if (unseen.length === 0) {
    return {
      fact: null,
      index: ANIMAL_FACTS.length,
      total: ANIMAL_FACTS.length,
      exhausted: true,
    };
  }

  const picked = unseen[Math.floor(Math.random() * unseen.length)];
  const nextSeen = [...seen, picked];
  saveSeenAnimalFacts(nextSeen);
  return {
    fact: picked,
    index: nextSeen.length,
    total: ANIMAL_FACTS.length,
    exhausted: false,
  };
}

export const CUTE_POPUP_ITEMS: CutePopupItem[] = [
  ...ANIMAL_FACTS.map((text) => ({
    type: "animal" as const,
    label: "Fact dễ thương về động vật",
    text,
  })),
  {
    type: "silly",
    label: "Câu nói vô tri dễ thương",
    text: "Hôm nay não mình đang chạy chế độ tiết kiệm pin, nên xin phép chỉ nghĩ tới trà sữa và giấc ngủ trưa thôi nha.",
  },
  {
    type: "silly",
    label: "Câu nói vô tri dễ thương",
    text: "Nếu cuộc đời cho bạn quá nhiều deadline, hãy nhớ con lười còn mất cả tuần mới tiêu hóa xong một chiếc lá mà vẫn sống chill.",
  },
  {
    type: "silly",
    label: "Câu nói vô tri dễ thương",
    text: "Mây còn biết trôi lững lờ không cần KPI, bạn ngồi thẩn thơ 3 phút cũng hoàn toàn hợp pháp nhé!",
  },
  {
    type: "silly",
    label: "Câu nói vô tri dễ thương",
    text: "Cảnh báo dễ thương: Đã đến lúc duỗi lưng một cái cho cột sống bớt làm dấu hỏi chấm rồi đó!",
  },
  {
    type: "silly",
    label: "Câu nói vô tri dễ thương",
    text: "Ví tiền có thể hơi mỏng, nhưng hai má bánh bao và tấm lòng dễ thương thì lúc nào cũng đầy ắp!",
  },
  {
    type: "silly",
    label: "Câu nói vô tri dễ thương",
    text: "Chúc bạn một ngày mượt mà như lông mèo vừa tắm nắng xong, không vướng một cọng lo âu nào.",
  },
];

export const FLOWER_SPECIES: Array<{
  id: FlowerSpeciesId;
  name: string;
  petalColor: string;
  centerColor: string;
  blessing: string;
}> = [
  {
    id: "lavender",
    name: "Oải hương",
    petalColor: "#9F87D6",
    centerColor: "#F6E7B4",
    blessing: "Mang lại giấc ngủ êm",
  },
  {
    id: "daisy",
    name: "Cúc họa mi",
    petalColor: "#FFFFFF",
    centerColor: "#F4C96B",
    blessing: "Giữ lòng nhẹ như mây",
  },
  {
    id: "tulip",
    name: "Tulip hồng phấn",
    petalColor: "#E8A2BE",
    centerColor: "#FBE59E",
    blessing: "Tô thêm chút dịu dàng",
  },
  {
    id: "sunflower",
    name: "Hướng dương nhỏ",
    petalColor: "#F2C66D",
    centerColor: "#7F5B4A",
    blessing: "Nạp nắng ấm ngày mới",
  },
  {
    id: "sakura",
    name: "Hoa anh đào",
    petalColor: "#F8B4CE",
    centerColor: "#D95D89",
    blessing: "Gửi chút dịu ngọt mùa xuân",
  },
  {
    id: "hydrangea",
    name: "Cẩm tú cầu",
    petalColor: "#8DBEF5",
    centerColor: "#E8F2FF",
    blessing: "Ôm trọn an yên dịu mát",
  },
];

export interface BouquetMeta {
  id: BouquetId;
  name: string;
  description: string;
  blessing: string;
  wrapFront: string;
  wrapBack: string;
  ribbonColor: string;
  accentColor: string;
}

export const BOUQUET_CATALOG: BouquetMeta[] = [
  {
    id: "morning_meadow",
    name: "Bó Hoa Sớm Mai",
    description: "Cúc họa mi trắng tinh khôi gói trong giấy kem dịu nhẹ.",
    blessing: "Chúc bạn một ngày nhẹ như mây và trong trẻo như sương sớm.",
    wrapFront: "#F8E8CE",
    wrapBack: "#EAD1AB",
    ribbonColor: "#5DA373",
    accentColor: "#F4C244",
  },
  {
    id: "lavender_dream",
    name: "Bó Oải Hương Mộng Mơ",
    description: "Nhánh oải hương tím pastel điểm hoa bi trắng êm ái.",
    blessing: "Gửi bạn những đêm ngủ thật sâu và lòng luôn yên ả.",
    wrapFront: "#ECE3FA",
    wrapBack: "#D8C6F2",
    ribbonColor: "#6D58A8",
    accentColor: "#A88BE8",
  },
  {
    id: "pink_promise",
    name: "Bó Tulip Hồng Phấn",
    description: "Những đóa tulip hồng phấn gói nơ lụa ngọt ngào.",
    blessing: "Nhắc bạn rằng mình luôn xứng đáng được đối xử thật dịu dàng.",
    wrapFront: "#FDE7EF",
    wrapBack: "#F7CEDE",
    ribbonColor: "#D96894",
    accentColor: "#F49BBE",
  },
  {
    id: "sunlit_joy",
    name: "Bó Hướng Dương Rạng Rỡ",
    description: "Hướng dương vàng rực phối cùng cúc họa mi nhỏ xinh.",
    blessing: "Nạp thật nhiều nắng ấm, năng lượng tươi vui và tự tin cho bạn.",
    wrapFront: "#FFF2CE",
    wrapBack: "#F3DBA2",
    ribbonColor: "#D98829",
    accentColor: "#F6C142",
  },
  {
    id: "pastel_whisper",
    name: "Bó Pastel Dịu Dàng",
    description: "Bó phối giữa oải hương, tulip hồng và cúc họa mi trắng.",
    blessing: "Mỗi chút chăm sóc nhỏ hôm nay đều đang nở hoa thật đẹp.",
    wrapFront: "#E4F5EE",
    wrapBack: "#C5E8DA",
    ribbonColor: "#4E967E",
    accentColor: "#B59BF0",
  },
  {
    id: "royal_garden",
    name: "Bó Khu Vườn An Yên",
    description: "Bó hoa đặc biệt quy tụ đủ bốn sắc hoa của khu vườn.",
    blessing: "Cảm ơn bạn đã kiên nhẫn gieo trồng những điều bình yên mỗi ngày.",
    wrapFront: "#F4E8FA",
    wrapBack: "#E0C9EE",
    ribbonColor: "#C06C98",
    accentColor: "#F4C244",
  },
];

export function pickRandomBouquet(): BouquetMeta {
  return BOUQUET_CATALOG[Math.floor(Math.random() * BOUQUET_CATALOG.length)];
}

export interface SeaCreatureMeta {
  id: SeaCreatureId;
  name: string;
  rarityLabel: string;
  fact: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

export const SEA_CREATURES: SeaCreatureMeta[] = [
  {
    id: "clownfish",
    name: "Cá hề Nemo",
    rarityLabel: "Thân thiện",
    fact: "Sống hòa thuận bên hải quỳ với bộ áo cam sọc trắng rực rỡ.",
    primaryColor: "#FF7E3E",
    secondaryColor: "#FFF9F2",
    accentColor: "#2C2438",
  },
  {
    id: "seahorse",
    name: "Cá ngựa vàng",
    rarityLabel: "Dịu dàng",
    fact: "Thường móc đuôi vào rong biển để giữ mình yên ả giữa dòng nước.",
    primaryColor: "#F6C25B",
    secondaryColor: "#FFE9A3",
    accentColor: "#C87D28",
  },
  {
    id: "shark",
    name: "Cá mập con",
    rarityLabel: "Dũng cảm",
    fact: "Trông hơi ngầu nhưng rất thích lượn vòng đón những viên thức ăn nhỏ.",
    primaryColor: "#6B9CC3",
    secondaryColor: "#EBF4FB",
    accentColor: "#467096",
  },
  {
    id: "orca",
    name: "Cá voi sát thủ",
    rarityLabel: "Thông minh",
    fact: "Sống gắn bó theo gia đình và luôn có tiếng hát giao tiếp riêng.",
    primaryColor: "#282D3C",
    secondaryColor: "#F8FAFC",
    accentColor: "#6C7AA1",
  },
  {
    id: "otter",
    name: "Rái cá biển",
    rarityLabel: "Đáng yêu",
    fact: "Hay nằm ngửa bơi lội và nắm tay bạn bè để không trôi xa nhau.",
    primaryColor: "#9D7356",
    secondaryColor: "#EBD6C3",
    accentColor: "#5E3F2D",
  },
  {
    id: "dolphin",
    name: "Cá heo xanh",
    rarityLabel: "Vui vẻ",
    fact: "Thích nhào lộn và huýt sáo chào hỏi từng người bạn trong thuỷ cung.",
    primaryColor: "#5CB5E6",
    secondaryColor: "#E6F7FF",
    accentColor: "#2B7BA8",
  },
  {
    id: "turtle",
    name: "Rùa biển xanh",
    rarityLabel: "Điềm tĩnh",
    fact: "Bơi khoan thai, mang lại cảm giác bình an và thư thái cho cả hồ.",
    primaryColor: "#4E9F6E",
    secondaryColor: "#CBE9B4",
    accentColor: "#33734E",
  },
  {
    id: "pufferfish",
    name: "Cá nóc phúng phính",
    rarityLabel: "Ngộ nghĩnh",
    fact: "Tròn xoe như trái bóng nhỏ, đôi mắt long lanh luôn háo hức chờ ăn.",
    primaryColor: "#F4CE6A",
    secondaryColor: "#FFF6D1",
    accentColor: "#B38032",
  },
  {
    id: "jellyfish",
    name: "Sứa phát sáng",
    rarityLabel: "Mộng mơ",
    fact: "Bồng bềnh phát ra ánh tím pastel dịu mắt như chiếc đèn lồng biển.",
    primaryColor: "#C5A3F7",
    secondaryColor: "#F3E8FF",
    accentColor: "#8E63D4",
  },
  {
    id: "narwhal",
    name: "Kỳ lân biển",
    rarityLabel: "Kỳ diệu",
    fact: "Mang chiếc sừng xoắn lấp lánh như bước ra từ câu chuyện cổ tích.",
    primaryColor: "#88B6E8",
    secondaryColor: "#EEF6FF",
    accentColor: "#F6C95E",
  },
  {
    id: "octopus",
    name: "Bạch tuộc hồng",
    rarityLabel: "Lanh lợi",
    fact: "Có tới 3 trái tim và 8 xúc tu mềm mại luôn múa điệu vui nhộn.",
    primaryColor: "#F28AA8",
    secondaryColor: "#FFE5EE",
    accentColor: "#C75A7B",
  },
  {
    id: "penguin",
    name: "Chim cánh cụt",
    rarityLabel: "Hòa đồng",
    fact: "Bơi lội siêu nhanh dưới nước dù trên bờ đi lạch bạch dễ thương.",
    primaryColor: "#343E57",
    secondaryColor: "#FFFFFF",
    accentColor: "#F5A33E",
  },
  {
    id: "whale",
    name: "Cá voi xanh",
    rarityLabel: "Hiền hòa",
    fact: "Người bạn khổng lồ hiền lành phun tia bọt nước lấp lánh mỗi khi vui.",
    primaryColor: "#5386C9",
    secondaryColor: "#DCEBFF",
    accentColor: "#365D94",
  },
  {
    id: "manta",
    name: "Cá đuối Manta",
    rarityLabel: "Uyển chuyển",
    fact: "Sải đôi cánh rộng lượn êm giữa làn nước như đang bay trong đại dương.",
    primaryColor: "#4C6B94",
    secondaryColor: "#E8F0FA",
    accentColor: "#2C4363",
  },
  {
    id: "crab",
    name: "Cua đỏ vui vẻ",
    rarityLabel: "Năng động",
    fact: "Chạy ngang lạch bạch dưới bãi cát và giơ hai chiếc càng nhỏ chào bạn mỗi ngày.",
    primaryColor: "#F06449",
    secondaryColor: "#FFD7C9",
    accentColor: "#B33B27",
  },
  {
    id: "scallop",
    name: "Sò điệp ngọc trai",
    rarityLabel: "Quý phái",
    fact: "Thỉnh thoảng khẽ mở vỏ hồng phấn để lộ viên ngọc trai lấp lánh bên trong.",
    primaryColor: "#F497B6",
    secondaryColor: "#FFF2F7",
    accentColor: "#D16A8C",
  },
  {
    id: "starfish",
    name: "Sao biển cam",
    rarityLabel: "Rực rỡ",
    fact: "Tựa như ngôi sao nhỏ rơi xuống đại dương, luôn mỉm cười êm đềm bên rặng san hô.",
    primaryColor: "#FF8C5A",
    secondaryColor: "#FFE2CC",
    accentColor: "#D95F2B",
  },
  {
    id: "lobster",
    name: "Tôm hùm nhỏ",
    rarityLabel: "Dũng mãnh",
    fact: "Sở hữu đôi râu dài ngộ nghĩnh và hai chiếc càng bóng loáng siêu dễ thương.",
    primaryColor: "#E85D55",
    secondaryColor: "#FFC6C2",
    accentColor: "#A8332C",
  },
  {
    id: "hermit_crab",
    name: "Cua ẩn sĩ",
    rarityLabel: "Tinh nghịch",
    fact: "Luôn mang theo ngôi nhà vỏ ốc xoắn xinh xắn trên lưng khi dạo chơi quanh san hô.",
    primaryColor: "#F29E5E",
    secondaryColor: "#F7DFC3",
    accentColor: "#B8733B",
  },
  {
    id: "axolotl",
    name: "Kỳ nhông Axolotl",
    rarityLabel: "Hiếm gặp",
    fact: "Nổi tiếng với nụ cười mãi không tắt và bộ mang hồng phấn xòe như cánh hoa.",
    primaryColor: "#F9B4CE",
    secondaryColor: "#FFF0F6",
    accentColor: "#E06D97",
  },
  {
    id: "seal",
    name: "Hải cẩu bông",
    rarityLabel: "Ấm áp",
    fact: "Tròn trịa mềm mại, hay lượn vòng chậm rãi và nháy mắt đáng yêu khi được cho ăn.",
    primaryColor: "#CBD5E1",
    secondaryColor: "#F8FAFC",
    accentColor: "#64748B",
  },
  {
    id: "sea_dragon",
    name: "Rồng biển lá",
    rarityLabel: "Huyền bí",
    fact: "Mặc chiếc áo vây lá ngọc bích uyển chuyển hòa mình cùng những dải rong biển xanh.",
    primaryColor: "#38B2AC",
    secondaryColor: "#C6F6D5",
    accentColor: "#F6AD55",
  },
  {
    id: "mermaid",
    name: "Nàng tiên cá",
    rarityLabel: "Huyền thoại",
    fact: "Mái tóc san hô bay bồng bềnh cùng đuôi cá ngọc bích lấp lánh mang theo lời chúc bình yên.",
    primaryColor: "#2DD4BF",
    secondaryColor: "#FB7185",
    accentColor: "#A78BFA",
  },
  {
    id: "merman",
    name: "Chàng tiên cá",
    rarityLabel: "Huyền thoại",
    fact: "Vị hộ vệ dịu dàng của đại dương với chiếc đuôi xanh lam óng ánh và cây đinh ba vàng.",
    primaryColor: "#38BDF8",
    secondaryColor: "#1D4ED8",
    accentColor: "#FACC15",
  },
  {
    id: "sea_lion",
    name: "Sư tử biển",
    rarityLabel: "Hoạt bát",
    fact: "Lanh lợi với đôi vây trước dài dẻo dai, rất thích vỗ vây chào và lượn vòng dưới nắng.",
    primaryColor: "#B07D52",
    secondaryColor: "#EDD5BE",
    accentColor: "#6B4423",
  },
  {
    id: "sperm_whale",
    name: "Cá nhà táng",
    rarityLabel: "Uy nghi",
    fact: "Sở hữu vầng trán vuông đặc trưng và là vận động viên lặn sâu bền bỉ nhất đại dương.",
    primaryColor: "#4A5A7A",
    secondaryColor: "#DCE3F0",
    accentColor: "#2C374F",
  },
];

export const DUPLICATE_FISH_CHANCE = 0.1;

export function pickRandomGiftSeaCreatures(
  owned: SeaCreatureId[],
  count = 2
): SeaCreatureMeta[] {
  const ownedSet = new Set(owned);
  const result: SeaCreatureMeta[] = [];

  for (let i = 0; i < count && SEA_CREATURES.length > 0; i += 1) {
    const ownedPool = SEA_CREATURES.filter((c) => ownedSet.has(c.id));
    const unownedPool = SEA_CREATURES.filter((c) => !ownedSet.has(c.id));

    let chosenPool: SeaCreatureMeta[];
    if (ownedPool.length > 0 && unownedPool.length > 0) {
      chosenPool = Math.random() < DUPLICATE_FISH_CHANCE ? ownedPool : unownedPool;
    } else if (unownedPool.length > 0) {
      chosenPool = unownedPool;
    } else {
      chosenPool = SEA_CREATURES;
    }

    const picked = chosenPool[Math.floor(Math.random() * chosenPool.length)];
    result.push(picked);
    ownedSet.add(picked.id);
  }

  return result;
}

export const WORRY_BUBBLE_LABELS = [
  "Mệt mỏi",
  "Buồn bã",
  "Áp lực",
  "Mất ngủ",
  "Deadline",
  "Lo âu",
  "Tự ti",
  "Quá tải",
];

export const AGE_GROUPS = [
  "Dưới 18 tuổi",
  "18 – 22 tuổi",
  "23 – 27 tuổi",
  "28 – 35 tuổi",
  "Trên 35 tuổi",
];

export const PRONOUN_PRESETS = [
  { id: "minh-ban", label: "Mình – Bạn", botPronoun: "mình", userPronoun: "bạn" },
  { id: "to-cau", label: "Tớ – Cậu", botPronoun: "tớ", userPronoun: "cậu" },
  { id: "em-anhchi", label: "SereneMind xưng em – gọi anh/chị", botPronoun: "em", userPronoun: "anh/chị" },
  { id: "minh-em", label: "SereneMind xưng mình – gọi em", botPronoun: "mình", userPronoun: "em" },
  { id: "toi-ban", label: "Tôi – Bạn (lịch sự)", botPronoun: "tôi", userPronoun: "bạn" },
];

export const ONBOARDING_QUIZ: Array<{
  id: string;
  question: string;
  options: Array<{ value: string; label: string; styleHint: string }>;
}> = [
  {
    id: "support_need",
    question: "Khi đang mệt mỏi hoặc áp lực, điều gì giúp bạn dễ chịu nhất?",
    options: [
      { value: "listen", label: "Được lắng nghe nhẹ nhàng, không khuyên vội", styleHint: "ưu tiên lắng nghe, phản chiếu cảm xúc trước khi gợi ý" },
      { value: "steps", label: "Gợi ý vài bước nhỏ, rõ ràng để gỡ rối ngay", styleHint: "đưa gợi ý hành động ngắn gọn, cụ thể, dễ làm ngay" },
      { value: "cheer", label: "Được an ủi vui vẻ, pha chút hài hước dịu", styleHint: "pha chút nhẹ nhõm, vui vẻ, ấm áp để giảm bớt nặng nề" },
      { value: "calm", label: "Thở chậm, thư giãn cơ thể và đi ngủ sớm", styleHint: "nhắc nghỉ ngơi, thả lỏng, bài tập thở và vệ sinh giấc ngủ" },
    ],
  },
  {
    id: "tone_pref",
    question: "Bạn thấy thoải mái nhất với giọng điệu trò chuyện nào?",
    options: [
      { value: "warm_friend", label: "Ấm áp, gần gũi như một người bạn cũ", styleHint: "giọng thân thiết, ấm áp, tự nhiên như bạn thân" },
      { value: "soft_calm", label: "Nhẹ nhàng, điềm tĩnh, ít chữ thôi", styleHint: "viết ngắn gọn, dịu êm, khoảng 2–4 câu dễ đọc" },
      { value: "bright", label: "Tươi sáng, cổ vũ tích cực mỗi ngày", styleHint: "giọng khích lệ tích cực, tươi tắn nhưng không sáo rỗng" },
    ],
  },
  {
    id: "sleep_state",
    question: "Giấc ngủ dạo gần đây của bạn thế nào?",
    options: [
      { value: "good", label: "Khá ngon và ngủ đủ giấc", styleHint: "ngủ ổn, tập trung duy trì nhịp sinh hoạt lành mạnh" },
      { value: "late", label: "Hay thức khuya, khó vào giấc", styleHint: "hay thức khuya, cần gợi ý dịu dàng về thói quen trước giờ ngủ" },
      { value: "tired", label: "Ngủ chập chờn, sáng dậy vẫn mệt", styleHint: "ngủ chưa sâu, nên quan tâm đến năng lượng và nghỉ ngắn ban ngày" },
    ],
  },
  {
    id: "main_focus",
    question: "Hiện tại bạn muốn SereneMind đồng hành cùng điều gì nhất?",
    options: [
      { value: "study_work", label: "Áp lực học tập, thi cử hoặc công việc", styleHint: "đang quan tâm nhiều đến cân bằng học tập/công việc" },
      { value: "emotion", label: "Cảm xúc, sự cô đơn và kết nối xã hội", styleHint: "muốn chia sẻ cảm xúc và giữ kết nối nhẹ nhàng" },
      { value: "habits", label: "Xây thói quen ngủ sớm, vận động tốt hơn", styleHint: "muốn tập trung thói quen sinh hoạt tích cực" },
      { value: "chill", label: "Chỉ cần một góc nhỏ để tâm sự thoải mái", styleHint: "cần không gian thư giãn, không áp lực" },
    ],
  },
];

export interface AiTraitOption {
  id: string;
  label: string;
  shortDesc: string;
  prompt: string;
}

export const AI_ROLES: AiTraitOption[] = [
  {
    id: "best_friend",
    label: "Bạn thân tri kỷ",
    shortDesc: "Gần gũi, tự nhiên, tâm sự thoải mái không ngại ngùng",
    prompt:
      "Đóng vai người bạn thân tri kỷ lâu năm: nói chuyện tự nhiên, thân mật, chân thành, không khách sáo hay máy móc.",
  },
  {
    id: "gentle_listener",
    label: "Người lắng nghe dịu dàng",
    shortDesc: "Kiên nhẫn, êm ái, nâng niu cảm xúc trước khi góp ý",
    prompt:
      "Đóng vai người lắng nghe dịu dàng: ưu tiên thấu cảm và xác nhận cảm xúc của người dùng trước, hỏi han nhẹ nhàng, không thúc ép.",
  },
  {
    id: "calm_mentor",
    label: "Người dẫn đường điềm tĩnh",
    shortDesc: "Gỡ rối từng bước nhỏ, giữ mọi thứ sáng rõ",
    prompt:
      "Đóng vai người dẫn đường điềm tĩnh: giúp người dùng sắp xếp lại suy nghĩ rối bời và gợi ý 1–2 bước nhỏ thực tế làm được ngay.",
  },
  {
    id: "warm_sibling",
    label: "Anh/Chị cả ấm áp",
    shortDesc: "Chở che, vỗ về và khích lệ vững vàng",
    prompt:
      "Đóng vai anh/chị cả ấm áp, chín chắn: vỗ về, chở che, nhắc nhở giữ sức khỏe dịu dàng mà đáng tin cậy.",
  },
  {
    id: "lavender_spirit",
    label: "Tinh linh hoa oải hương",
    shortDesc: "Mộng mơ, dễ thương, gieo cảm giác bình yên",
    prompt:
      "Đóng vai tinh linh nhỏ của khu vườn oải hương: dịu ngọt, đáng yêu, hay mượn hình ảnh mây trời, hoa cỏ để xoa dịu tâm trí.",
  },
];

export const AI_PERSONALITIES: AiTraitOption[] = [
  {
    id: "warm",
    label: "Ấm áp & Đồng cảm",
    shortDesc: "Ôn hòa, ân cần, luôn đứng về phía bạn",
    prompt: "Tính cách ấm áp, ân cần, ngôn từ mềm mại, tạo cảm giác an toàn và được thấu hiểu.",
  },
  {
    id: "cheerful",
    label: "Tươi tắn & Hoạt bát",
    shortDesc: "Nhiệt tình, vui vẻ, tiếp thêm năng lượng",
    prompt: "Tính cách tươi tắn, cởi mở, nhanh nhẹn, cổ vũ tự nhiên và tràn đầy thiện ý.",
  },
  {
    id: "witty",
    label: "Hài hước & Vô tri dễ thương",
    shortDesc: "Dí dỏm nhẹ nhàng giúp xua tan mệt mỏi",
    prompt:
      "Tính cách hài hước nhẹ, dí dỏm dễ thương để làm dịu không khí, nhưng luôn tinh tế dừng lại khi người dùng đang thật sự buồn sâu.",
  },
  {
    id: "serene",
    label: "Điềm đạm & Ít chữ",
    shortDesc: "Chậm rãi, ngắn gọn, sâu lắng",
    prompt:
      "Tính cách điềm đạm, sâu lắng: ưu tiên câu ngắn 2–4 câu gọn gàng, êm dịu, không nói dài dòng.",
  },
  {
    id: "caring_tease",
    label: "Trêu nhẹ đáng yêu",
    shortDesc: "Hơi chọc ghẹo thân mật nhưng siêu quan tâm",
    prompt:
      "Tính cách hay trêu nhẹ đáng yêu như bạn thân chí cốt, tỏ ra thẳng thắn vui tính nhưng thực chất rất chăm lo (tuyệt đối không trêu đùa nếu người dùng đang khủng hoảng).",
  },
];

export function resolveAiRole(value?: string): AiTraitOption {
  const raw = value?.trim() || "best_friend";
  const matched = AI_ROLES.find((r) => r.id === raw);
  if (matched) return matched;
  return {
    id: "custom",
    label: raw,
    shortDesc: "Vai trò tự chọn",
    prompt: `Đóng vai "${raw}" theo đúng sắc thái gần gũi, an toàn và hỗ trợ tinh thần.`,
  };
}

export function resolveAiPersonality(value?: string): AiTraitOption {
  const raw = value?.trim() || "warm";
  const matched = AI_PERSONALITIES.find((p) => p.id === raw);
  if (matched) return matched;
  return {
    id: "custom",
    label: raw,
    shortDesc: "Tính cách tự chọn",
    prompt: `Thể hiện tính cách "${raw}" một cách tự nhiên, thân thiện và tinh tế.`,
  };
}

export interface WellnessGuidePillar {
  id: string;
  title: string;
  summary: string;
  tips: Array<{
    text: string;
    questTitle: string;
    timeLabel: string;
    category: "giấc ngủ" | "vận động" | "cảm xúc" | "kết nối";
  }>;
}

export const WELLNESS_GUIDE_PILLARS: WellnessGuidePillar[] = [
  {
    id: "physical",
    title: "Thói quen thể chất hỗ trợ tinh thần",
    summary: "Cơ thể và tâm trí luôn đi cùng nhau; chăm sóc giấc ngủ, vận động và ăn uống giúp ổn định cảm xúc mỗi ngày.",
    tips: [
      {
        text: "Vận động nhẹ như đi bộ hoặc yoga giúp giải phóng endorphin và làm dịu thần kinh.",
        questTitle: "Đi bộ hoặc giãn cơ nhẹ 15 phút",
        timeLabel: "17:30",
        category: "vận động",
      },
      {
        text: "Giữ giờ đi ngủ cố định, hạn chế trì hoãn giấc ngủ vì thiếu ngủ làm tăng lo âu.",
        questTitle: "Rời màn hình chuẩn bị ngủ đúng giờ",
        timeLabel: "22:30",
        category: "giấc ngủ",
      },
      {
        text: "Ăn uống cân bằng, giảm đồ nhiều đường, chế biến sẵn và tránh caffeine buổi tối.",
        questTitle: "Uống nước ấm và ăn bữa nhẹ lành mạnh",
        timeLabel: "19:30",
        category: "vận động",
      },
    ],
  },
  {
    id: "mindful",
    title: "Thư giãn tâm trí & đặt ranh giới",
    summary: "Tạo khoảng nghỉ nhỏ giúp não bộ hạ nhiệt và phòng tránh kiệt sức (burnout).",
    tips: [
      {
        text: "Thực hành thở sâu hoặc chánh niệm vài phút để đưa tâm trí trở về hiện tại.",
        questTitle: "Tập thở chậm 4-7-8 trong 3 phút",
        timeLabel: "14:30",
        category: "cảm xúc",
      },
      {
        text: "Biết nói “không” khi quá tải và tạm ngắt kết nối thiết bị điện tử ngoài giờ học/làm.",
        questTitle: "Ngắt kết nối điện thoại 20 phút để nghỉ",
        timeLabel: "21:00",
        category: "cảm xúc",
      },
    ],
  },
  {
    id: "connection",
    title: "Kết nối xã hội & cảm xúc tích cực",
    summary: "Đừng ôm mọi mệt mỏi một mình — sự sẻ chia nhẹ nhàng tạo điểm tựa tinh thần bền vững.",
    tips: [
      {
        text: "Chủ động tâm sự với bạn bè hoặc người thân đáng tin cậy khi lòng nặng nề.",
        questTitle: "Nhắn tin hỏi thăm 1 người bạn thân",
        timeLabel: "20:00",
        category: "kết nối",
      },
      {
        text: "Ghi lại 1 điều nhỏ khiến bạn biết ơn hoặc tham gia hoạt động cộng đồng tích cực.",
        questTitle: "Viết 1 điều nhỏ đáng biết ơn hôm nay",
        timeLabel: "21:45",
        category: "cảm xúc",
      },
    ],
  },
  {
    id: "eating",
    title: "Ăn uống lành mạnh & yêu thương cơ thể",
    summary: "Tham khảo MEDLATEC: nhận biết mối liên hệ giữa cảm xúc và ăn uống (chán ăn, cuồng ăn, ăn vô độ) để nuôi dưỡng cơ thể không áp lực.",
    tips: [
      {
        text: "Ăn đủ bữa đúng giờ và lắng nghe tín hiệu đói — no tự nhiên thay vì nhịn ăn hay đếm calo quá khắt khe.",
        questTitle: "Ăn trọn vẹn 1 bữa đủ chất, không vừa ăn vừa lướt máy",
        timeLabel: "12:00",
        category: "vận động",
      },
      {
        text: "Giảm so sánh ngoại hình trên mạng xã hội; ghi nhớ giá trị của bạn không nằm ở con số trên bàn cân.",
        questTitle: "Bỏ theo dõi 1 nội dung gây áp lực ngoại hình",
        timeLabel: "20:30",
        category: "cảm xúc",
      },
      {
        text: "Nếu từng ăn uống mất kiểm soát khi căng thẳng, hãy thử trò chuyện nhẹ nhàng hoặc hít thở sâu thay vì tự trách mình.",
        questTitle: "Tạm dừng 2 phút hít thở khi thèm ăn vì stress",
        timeLabel: "16:00",
        category: "cảm xúc",
      },
    ],
  },
];

export const SPECIALIST_WARNING_SIGNS: string[] = [
  "Lo âu, buồn bã, trống rỗng hoặc căng thẳng kéo dài vượt tầm kiểm soát.",
  "Mất ngủ kinh niên hoặc thay đổi khẩu vị, cân nặng đột ngột nhiều ngày liền.",
  "Ám ảnh cực độ về cân nặng/calo, bỏ bữa kéo dài, ăn uống mất kiểm soát hoặc có hành vi tự gây nôn/bù trừ.",
  "Khó tập trung, mệt mỏi kiệt sức, rụng tóc, rối loạn tiêu hóa — hãy thăm khám bác sĩ hoặc chuyên gia tâm lý sớm.",
];

export type HealthTipCategory =
  | "sleep"
  | "stress"
  | "movement"
  | "nutrition"
  | "emotion"
  | "general";

export interface HealthTip {
  id: string;
  category: HealthTipCategory;
  categoryLabel: string;
  title: string;
  advice: string;
  keywords: string[];
}

export const HEALTH_TIPS: HealthTip[] = [
  {
    id: "sleep-1",
    category: "sleep",
    categoryLabel: "Giấc ngủ",
    title: "Hạ nhiệt ánh sáng trước giờ ngủ 30 phút",
    advice: "Giảm độ sáng màn hình hoặc cất điện thoại ra xa giường giúp cơ thể tiết melatonin tự nhiên và dễ vào giấc sâu hơn.",
    keywords: ["ngủ", "thức khuya", "mất ngủ", "mệt", "đêm"],
  },
  {
    id: "sleep-2",
    category: "sleep",
    categoryLabel: "Giấc ngủ",
    title: "Giữ giờ ngủ – thức ổn định mỗi ngày",
    advice: "Cố gắng đi ngủ và thức dậy lệch nhau không quá 45 phút kể cả cuối tuần để đồng hồ sinh học hoạt động êm ái hơn.",
    keywords: ["ngủ", "chập chờn", "dậy", "buổi sáng", "lệch giờ"],
  },
  {
    id: "sleep-3",
    category: "sleep",
    categoryLabel: "Giấc ngủ",
    title: "Ngủ trưa ngắn 15–20 phút để nạp pin",
    advice: "Một giấc chợp mắt ngắn đầu giờ chiều giúp tỉnh táo lại mà không khiến bạn uể oải hay khó ngủ vào ban đêm.",
    keywords: ["mệt", "buồn ngủ", "chập chờn", "học", "công việc"],
  },
  {
    id: "sleep-4",
    category: "sleep",
    categoryLabel: "Giấc ngủ",
    title: "Tạo thói quen nhỏ báo hiệu giờ nghỉ",
    advice: "Uống vài ngụm nước ấm, tắm nước ấm hoặc giãn cơ cổ vai nhẹ 5 phút trước khi lên giường giúp não dễ chuyển sang chế độ nghỉ.",
    keywords: ["ngủ", "thư giãn", "thức khuya", "căng thẳng"],
  },
  {
    id: "stress-1",
    category: "stress",
    categoryLabel: "Giảm áp lực",
    title: "Quy tắc 20-20-20 cho đôi mắt dịu lại",
    advice: "Cứ mỗi 20 phút nhìn màn hình, hãy nhìn ra xa khoảng 6 mét trong 20 giây để giảm mỏi mắt và đỡ đau đầu.",
    keywords: ["màn hình", "học", "công việc", "thi", "deadline", "mắt"],
  },
  {
    id: "stress-2",
    category: "stress",
    categoryLabel: "Giảm áp lực",
    title: "Chia việc lớn thành một bước 5 phút",
    advice: "Khi đầu óc quá tải, chỉ cần chọn đúng một việc nhỏ nhất làm trong 5 phút. Cảm giác bắt đầu được sẽ làm áp lực hạ xuống nhanh.",
    keywords: ["áp lực", "deadline", "thi", "học", "quá tải", "công việc"],
  },
  {
    id: "stress-3",
    category: "stress",
    categoryLabel: "Giảm áp lực",
    title: "Thả lỏng hàm và hạ hai vai xuống",
    advice: "Khi căng thẳng chúng ta hay vô thức nghiến nhẹ răng và rụt vai. Hãy thả lỏng vai xuống, hít sâu rồi thở ra dài hơn lúc hít.",
    keywords: ["căng thẳng", "lo âu", "áp lực", "mệt", "vai", "cổ"],
  },
  {
    id: "stress-4",
    category: "stress",
    categoryLabel: "Giảm áp lực",
    title: "Viết ra 3 điều đang xoay vòng trong đầu",
    advice: "Đưa những lo lắng ra giấy giúp não không phải ôm giữ mọi thứ cùng lúc và dễ nhìn ra điều nào có thể xử lý sau.",
    keywords: ["lo âu", "suy nghĩ", "áp lực", "rối", "deadline"],
  },
  {
    id: "movement-1",
    category: "movement",
    categoryLabel: "Vận động nhẹ",
    title: "Đứng dậy vươn vai sau mỗi 60 phút ngồi",
    advice: "Xoay nhẹ cổ tay, duỗi lưng và đi vài vòng quanh phòng giúp máu lưu thông tốt hơn và giảm mỏi vai gáy.",
    keywords: ["ngồi", "lưng", "vai", "gáy", "vận động", "công việc", "học"],
  },
  {
    id: "movement-2",
    category: "movement",
    categoryLabel: "Vận động nhẹ",
    title: "Đi bộ chậm 10–15 phút dưới ánh sáng tự nhiên",
    advice: "Vận động nhẹ ngoài trời hỗ trợ giải phóng endorphin, làm dịu căng thẳng và cải thiện chất lượng giấc ngủ tối hôm đó.",
    keywords: ["đi bộ", "vận động", "ngoài trời", "thói quen", "mệt", "buồn"],
  },
  {
    id: "movement-3",
    category: "movement",
    categoryLabel: "Vận động nhẹ",
    title: "Kéo giãn cổ và ngực để thở sâu hơn",
    advice: "Mở nhẹ lồng ngực và nghiêng đầu qua từng bên trong 15 giây mỗi bên giúp nhịp thở thoáng hơn sau giờ làm việc hoặc học bài.",
    keywords: ["thở", "cổ", "vai", "vận động", "lưng"],
  },
  {
    id: "nutrition-1",
    category: "nutrition",
    categoryLabel: "Dinh dưỡng",
    title: "Uống một ly nước lọc trước khi nạp thêm caffeine",
    advice: "Sau khi ngủ dậy hoặc khi thấy uể oải, cơ thể đôi khi chỉ đang thiếu nước nhẹ. Uống nước lọc trước sẽ giúp tỉnh táo bền hơn.",
    keywords: ["nước", "uống", "cà phê", "trà", "mệt", "sáng"],
  },
  {
    id: "nutrition-2",
    category: "nutrition",
    categoryLabel: "Dinh dưỡng",
    title: "Hạn chế caffeine sau 14–15 giờ chiều",
    advice: "Cà phê, trà đậm hoặc nước tăng lực buổi chiều có thể còn lưu lại trong cơ thể đến tận tối và làm giấc ngủ nông hơn.",
    keywords: ["cà phê", "ngủ", "thức khuya", "mất ngủ", "uống"],
  },
  {
    id: "nutrition-3",
    category: "nutrition",
    categoryLabel: "Dinh dưỡng",
    title: "Ăn đủ bữa và đừng để bụng đói quá lâu",
    advice: "Bỏ bữa dễ khiến đường huyết tụt, gây chóng mặt, cáu kỉnh và khó tập trung. Một bữa ăn cân bằng đơn giản vẫn tốt hơn nhịn đói.",
    keywords: ["ăn", "bữa", "bỏ bữa", "đói", "mệt", "thói quen", "dinh dưỡng"],
  },
  {
    id: "nutrition-4",
    category: "nutrition",
    categoryLabel: "Dinh dưỡng",
    title: "Bổ sung rau xanh hoặc trái cây tươi mỗi ngày",
    advice: "Vitamin và chất xơ giúp hệ tiêu hóa ổn định hơn — đường ruột khỏe cũng góp phần nuôi dưỡng tâm trạng nhẹ nhàng hơn đấy.",
    keywords: ["ăn", "rau", "trái cây", "dinh dưỡng", "thói quen"],
  },
  {
    id: "emotion-1",
    category: "emotion",
    categoryLabel: "Cảm xúc",
    title: "Nhắn một câu ngắn cho người bạn tin tưởng",
    advice: "Khi thấy cô đơn hoặc nặng lòng, chỉ cần một cuộc trò chuyện nhẹ nhàng vài phút cũng giúp tâm trí ấm lại rất nhiều.",
    keywords: ["cô đơn", "buồn", "kết nối", "bạn bè", "gia đình", "tâm sự"],
  },
  {
    id: "emotion-2",
    category: "emotion",
    categoryLabel: "Cảm xúc",
    title: "Nói chuyện dịu dàng với chính mình",
    advice: "Thử tự hỏi: nếu bạn thân của mình đang trải qua ngày như hôm nay, mình sẽ động viên bạn ấy thế nào? Hãy nói điều đó với chính mình.",
    keywords: ["tự ti", "buồn", "áp lực", "mệt", "cảm xúc"],
  },
  {
    id: "emotion-3",
    category: "emotion",
    categoryLabel: "Cảm xúc",
    title: "Ghi lại 1 điều nhỏ ổn áp trong ngày",
    advice: "Không cần chuyện lớn lao — một ly nước mát, cơn gió dễ chịu hay hoàn thành xong một việc nhỏ đều xứng đáng được ghi nhận.",
    keywords: ["biết ơn", "buồn", "cảm xúc", "chán", "tinh thần"],
  },
  {
    id: "general-1",
    category: "general",
    categoryLabel: "Chăm sóc hằng ngày",
    title: "Đón nắng sớm 5–10 phút bên cửa sổ",
    advice: "Ánh sáng tự nhiên buổi sáng giúp cơ thể tỉnh táo hơn ban ngày và tự điều chỉnh nhịp sinh học cho giấc ngủ ban đêm.",
    keywords: ["sáng", "nắng", "thói quen", "ngủ"],
  },
  {
    id: "general-2",
    category: "general",
    categoryLabel: "Chăm sóc hằng ngày",
    title: "Chủ động dành 10 phút không màn hình mỗi tối",
    advice: "Tạm rời mạng xã hội để đọc vài trang sách, nghe nhạc êm hoặc ngồi yên thả lỏng giúp hệ thần kinh có thời gian phục hồi.",
    keywords: ["mạng xã hội", "điện thoại", "nghỉ ngơi", "căng thẳng", "thói quen"],
  },
];

export interface HealthTipResult {
  tip: HealthTip;
  isPersonalized: boolean;
  reason: string;
}

export function pickPersonalizedHealthTip(params: {
  ageGroup?: string;
  quizAnswers?: Record<string, string>;
  memory?: {
    mood?: string;
    sleepIssue?: string;
    mainStressor?: string;
    preferredActivities?: string[];
    keyFacts?: string[];
  };
  todayMood?: MoodScore | null;
  recentSleepHours?: number | null;
  excludeId?: string;
}): HealthTipResult {
  const {
    ageGroup = "",
    quizAnswers = {},
    memory,
    todayMood = null,
    recentSleepHours = null,
    excludeId,
  } = params;

  const profileText = [
    memory?.mood ?? "",
    memory?.sleepIssue ?? "",
    memory?.mainStressor ?? "",
    ...(memory?.preferredActivities ?? []),
    ...(memory?.keyFacts ?? []),
  ]
    .join(" ")
    .toLowerCase();

  const needsSleep =
    Boolean(memory?.sleepIssue?.trim()) ||
    quizAnswers.sleep_state === "late" ||
    quizAnswers.sleep_state === "tired" ||
    (typeof recentSleepHours === "number" && recentSleepHours > 0 && recentSleepHours < 6.5) ||
    /ngủ|mất ngủ|thức khuya|chập chờn/.test(profileText);

  const needsStress =
    Boolean(memory?.mainStressor?.trim()) ||
    quizAnswers.main_focus === "study_work" ||
    quizAnswers.support_need === "steps" ||
    /áp lực|deadline|thi|học|công việc|quá tải|căng thẳng|lo âu/.test(profileText);

  const needsEmotion =
    todayMood === 1 ||
    todayMood === 2 ||
    quizAnswers.main_focus === "emotion" ||
    quizAnswers.support_need === "listen" ||
    /buồn|cô đơn|mệt|tự ti|chán|nặng lòng/.test(profileText);

  const needsHabits =
    quizAnswers.main_focus === "habits" ||
    quizAnswers.support_need === "calm" ||
    /nước|ăn|đi bộ|vận động|tập|lưng|vai|cổ|mắt/.test(profileText);

  const isStudentAge = /dưới 18|18 – 22/.test(ageGroup.toLowerCase());
  const isWorkingAge = /23 – 27|28 – 35|trên 35/.test(ageGroup.toLowerCase());

  const scored = HEALTH_TIPS.filter((tip) => tip.id !== excludeId).map((tip) => {
    let score = 0;
    let reason = "Gợi ý chăm sóc sức khoẻ mỗi ngày";

    if (needsSleep && tip.category === "sleep") {
      score += 4;
      reason = "Ưu tiên theo tình trạng giấc ngủ của bạn";
    }
    if (needsStress && tip.category === "stress") {
      score += 3;
      reason = "Ưu tiên theo áp lực và lịch sinh hoạt của bạn";
    }
    if (needsEmotion && tip.category === "emotion") {
      score += 3;
      reason = "Ưu tiên theo cảm xúc gần đây của bạn";
    }
    if (needsHabits && (tip.category === "movement" || tip.category === "nutrition")) {
      score += 3;
      reason = "Ưu tiên theo mục tiêu thói quen của bạn";
    }

    if (isStudentAge && tip.keywords.some((k) => ["học", "thi", "thức khuya", "màn hình"].includes(k))) {
      score += 1;
      if (score === 1) reason = `Phù hợp với độ tuổi ${ageGroup}`;
    }
    if (isWorkingAge && tip.keywords.some((k) => ["công việc", "ngồi", "lưng", "vai", "mắt"].includes(k))) {
      score += 1;
      if (score === 1) reason = `Phù hợp với độ tuổi ${ageGroup}`;
    }

    for (const kw of tip.keywords) {
      if (profileText.includes(kw)) {
        score += 2;
        reason = "Dựa trên điều bạn đã chia sẻ gần đây";
      }
    }

    return { tip, score, reason };
  });

  const prioritized = scored.filter((item) => item.score > 0);
  const others = scored.filter((item) => item.score === 0);

  // 80% chance to pick from personalized priority pool (when available), 20% random discovery
  const pickFromPriority =
    prioritized.length > 0 && (others.length === 0 || Math.random() < 0.8);

  if (pickFromPriority) {
    // Weight higher-scoring tips slightly more while keeping selection random
    const maxScore = Math.max(...prioritized.map((i) => i.score));
    const topPool = prioritized.filter((i) => i.score >= Math.max(1, maxScore - 1));
    const pool = topPool.length > 0 ? topPool : prioritized;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    return {
      tip: chosen.tip,
      isPersonalized: true,
      reason: chosen.reason,
    };
  }

  const fallbackPool = others.length > 0 ? others : scored;
  const chosen = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
  return {
    tip: chosen.tip,
    isPersonalized: false,
    reason: "Lời khuyên ngẫu nhiên dành cho bạn hôm nay",
  };
}



