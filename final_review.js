// =========================================================================
// ==================== HỆ THỐNG TỔNG ÔN TẬP (FINAL REVIEW) ====================
// =========================================================================

// Dữ liệu 4 bài tập dịch câu VỪA PHẢI, THỰC TẾ, CƠ BẢN DÀNH CHO B1 VSTEP
const finalReviewTests = [
    {
        id: "test1",
        title: "BÀI TẬP 1",
        subTitle: "Thông tin, thói quen, kế hoạch & miêu tả thực tế",
        desc: "Luyện tập dịch 10 câu nòng cốt, rõ ràng, chuẩn ngữ pháp, tránh các lỗi dịch từng từ (word-by-word) thường gặp.",
        questions: [
            {
                q: "Tôi thường dành hai tiếng mỗi ngày để học tiếng Anh.",
                a: [
                    "I usually spend two hours every day studying English.",
                    "I usually spend two hours every day studying English",
                    "I usually spend 2 hours every day studying English.",
                    "I often spend two hours every day studying English.",
                    "I usually spend two hours a day studying English."
                ],
                hints: [
                    { en: "usually / often", vn: "thường (trạng từ tần suất đứng trước động từ)" },
                    { en: "spend time + V-ing", vn: "dành thời gian làm gì" },
                    { en: "every day", vn: "mỗi ngày (đứng cuối câu)" }
                ],
                exp: "• <b>Cấu trúc:</b> <i>spend + thời gian + V-ing</i>.<br>• <b>Vị trí trạng từ chỉ tần suất:</b> đứng trước động từ thường (I usually spend)."
            },
            {
                q: "Thành phố này có rất nhiều địa điểm thú vị để tham quan.",
                a: [
                    "This city has a lot of interesting places to visit.",
                    "This city has a lot of interesting places to visit",
                    "This city has many interesting places to visit.",
                    "There are many interesting places to visit in this city.",
                    "There are a lot of interesting places to visit in this city."
                ],
                hints: [
                    { en: "interesting places", vn: "địa điểm thú vị (tính từ đứng trước danh từ)" },
                    { en: "to visit", vn: "để tham quan (to-V)" }
                ],
                exp: "• <b>Trật tự từ:</b> Tính từ đứng trước danh từ (interesting places).<br>• <b>Động từ chỉ mục đích:</b> to visit."
            },
            {
                q: "Tôi muốn giới thiệu một cuốn sách hay cho bạn.",
                a: [
                    "I want to recommend a good book to you.",
                    "I want to recommend a good book to you",
                    "I want to introduce a good book to you.",
                    "I would like to recommend a good book to you.",
                    "I want to suggest a good book to you."
                ],
                hints: [
                    { en: "recommend / introduce ... to you", vn: "giới thiệu... cho bạn" },
                    { en: "a good book", vn: "một cuốn sách hay" }
                ],
                exp: "• <b>Cấu trúc:</b> want to + V nguyên mẫu.<br>• <b>Giới từ:</b> recommend sth to sb."
            },
            {
                q: "Ngủ đủ giấc giúp học sinh tập trung tốt hơn trong lớp học.",
                a: [
                    "Getting enough sleep helps students concentrate better in class.",
                    "Getting enough sleep helps students concentrate better in class",
                    "Getting enough sleep helps students focus better in class.",
                    "Getting enough sleep helps students focus better in class",
                    "Sleeping enough helps students concentrate better in class.",
                    "Getting enough sleep helps students concentrate better during class."
                ],
                hints: [
                    { en: "Getting enough sleep", vn: "Ngủ đủ giấc (chủ ngữ Danh động từ chia động từ số ít)" },
                    { en: "concentrate / focus better", vn: "tập trung tốt hơn (trạng từ so sánh hơn)" },
                    { en: "in class", vn: "trong lớp học" }
                ],
                exp: "• <b>Chủ ngữ Danh động từ:</b> Getting enough sleep (chia động từ số ít: helps).<br>• <b>Cấu trúc:</b> help + O + V nguyên mẫu (concentrate / focus).<br>• <b>Trạng từ so sánh hơn:</b> better."
            },
            {
                q: "Học ngoại ngữ giúp con người dễ dàng tìm được một công việc tốt.",
                a: [
                    "Learning a foreign language helps people easily find a good job.",
                    "Learning a foreign language helps people easily find a good job",
                    "Learning a foreign language helps people find a good job easily.",
                    "Learning a foreign language helps people find a good job easily",
                    "Studying a foreign language helps people easily find a good job.",
                    "Learning foreign languages helps people easily find a good job."
                ],
                hints: [
                    { en: "Learning a foreign language", vn: "Học ngoại ngữ (chủ ngữ Danh động từ)" },
                    { en: "easily find", vn: "dễ dàng tìm được (trạng từ đứng trước động từ)" },
                    { en: "a good job", vn: "một công việc tốt" }
                ],
                exp: "• <b>Chủ ngữ Danh động từ:</b> Learning a foreign language (chia động từ số ít: helps).<br>• <b>Cấu trúc:</b> help + O + V (find).<br>• <b>Trạng từ:</b> easily."
            },
            {
                q: "Thời tiết ở đây rất mát mẻ và dễ chịu vào mùa hè.",
                a: [
                    "The weather here is very cool and pleasant in the summer.",
                    "The weather here is very cool and pleasant in the summer",
                    "The weather here is very cool and comfortable in the summer.",
                    "The weather here is very cool and pleasant in summer."
                ],
                hints: [
                    { en: "cool and pleasant", vn: "mát mẻ và dễ chịu (tính từ)" },
                    { en: "in the summer", vn: "vào mùa hè (giới từ chỉ mùa: in)" }
                ],
                exp: "• <b>Liên từ đẳng lập:</b> cool and pleasant.<br>• <b>Giới từ chỉ mùa:</b> in the summer."
            },
            {
                q: "Tôi cảm thấy rất hào hứng về chuyến đi sắp tới của chúng tôi.",
                a: [
                    "I feel very excited about our upcoming trip.",
                    "I feel very excited about our upcoming trip",
                    "I am very excited about our upcoming trip.",
                    "I feel really excited about our upcoming trip.",
                    "I feel very excited about our next trip."
                ],
                hints: [
                    { en: "feel excited about", vn: "cảm thấy hào hứng về... (tính từ đuôi -ed chỉ cảm xúc con người)" },
                    { en: "upcoming trip", vn: "chuyến đi sắp tới" }
                ],
                exp: "• <b>Động từ nối + Tính từ:</b> feel + excited about (dùng đuôi -ed cho cảm xúc người).<br>• <b>Tính từ sở hữu:</b> our upcoming trip."
            },
            {
                q: "Bảo tàng mở cửa từ 8 giờ sáng đến 5 giờ chiều mỗi ngày.",
                a: [
                    "The museum opens from 8 a.m. to 5 p.m. every day.",
                    "The museum opens from 8 a.m. to 5 p.m. every day",
                    "The museum is open from 8 a.m. to 5 p.m. every day.",
                    "The museum opens from 8 AM to 5 PM every day.",
                    "The museum opens from 8:00 AM to 5:00 PM every day."
                ],
                hints: [
                    { en: "opens", vn: "mở cửa (Hiện tại đơn số ít chỉ lịch trình)" },
                    { en: "from ... to ...", vn: "từ... đến..." },
                    { en: "every day", vn: "mỗi ngày" }
                ],
                exp: "• <b>Thì Hiện tại đơn:</b> The museum (số ít) chia động từ opens có 's'.<br>• <b>Cặp giới từ chỉ thời gian:</b> from ... to ..."
            },
            {
                q: "Mặc dù trời mưa to, chúng tôi vẫn quyết định đi cắm trại.",
                a: [
                    "Although it rained heavily, we still decided to go camping.",
                    "Although it rained heavily, we still decided to go camping",
                    "Even though it rained heavily, we still decided to go camping.",
                    "Although it was raining heavily, we still decided to go camping.",
                    "Though it rained heavily, we still decided to go camping."
                ],
                hints: [
                    { en: "Although", vn: "Mặc dù (mệnh đề đứng đầu câu có dấu phẩy)" },
                    { en: "rained heavily", vn: "mưa to (heavily là trạng từ bổ nghĩa cho rained)" },
                    { en: "decided to go camping", vn: "quyết định đi cắm trại" }
                ],
                exp: "• <b>Liên từ chỉ sự nhượng bộ:</b> Although.<br>• <b>Trạng từ:</b> heavily.<br>• <b>Cấu trúc:</b> decide to-V."
            },
            {
                q: "Chuyến đi này sẽ mang lại cho bạn nhiều trải nghiệm tuyệt vời.",
                a: [
                    "This trip will bring you many wonderful experiences.",
                    "This trip will bring you many wonderful experiences",
                    "This trip will bring you many great experiences.",
                    "This journey will bring you many wonderful experiences.",
                    "This trip will give you many wonderful experiences."
                ],
                hints: [
                    { en: "will bring you", vn: "sẽ mang lại cho bạn (động từ 2 tân ngữ)" },
                    { en: "wonderful experiences", vn: "những trải nghiệm tuyệt vời" }
                ],
                exp: "• <b>Thì Tương lai đơn:</b> will bring.<br>• <b>Động từ 2 tân ngữ:</b> bring + you (tân ngữ 1) + many wonderful experiences (tân ngữ 2)."
            }
        ]
    },
    {
        id: "test2",
        title: "BÀI TẬP 2",
        subTitle: "Đưa ra lời khuyên, đề xuất kế hoạch, chỉ dẫn & chào tạm biệt",
        desc: "Luyện tập dịch 10 câu quen thuộc dùng để viết phần thân bài và kết thư trong Task 1.",
        questions: [
            {
                q: "Bạn có thể chỉ cho tôi một khách sạn tốt ở gần trung tâm không?",
                a: [
                    "Can you recommend a good hotel near the center?",
                    "Can you show me a good hotel near the center?",
                    "Could you recommend a good hotel near the city center?",
                    "Could you show me a good hotel near the center?",
                    "Can you suggest a good hotel near the center?"
                ],
                hints: [
                    { en: "recommend / show me", vn: "giới thiệu / chỉ cho tôi" },
                    { en: "a good hotel", vn: "khách sạn tốt" },
                    { en: "near the center", vn: "ở gần trung tâm (giới từ nơi chốn: near)" }
                ],
                exp: "• <b>Câu hỏi yêu cầu lịch sự:</b> Can/Could you + V...?<br>• <b>Giới từ chỉ nơi chốn:</b> near the center."
            },
            {
                q: "Chúng ta có thể gặp nhau ở quán cà phê trước trường vào lúc 9 giờ sáng.",
                a: [
                    "We can meet at the coffee shop in front of the school at 9 a.m.",
                    "We can meet at the cafe in front of the school at 9 a.m.",
                    "We can meet at the coffee shop in front of the school at 9 AM.",
                    "We can meet at a coffee shop in front of the school at 9 o'clock."
                ],
                hints: [
                    { en: "in front of the school", vn: "ở trước trường (giới từ chỉ vị trí)" },
                    { en: "at 9 a.m.", vn: "vào lúc 9 giờ sáng (giới từ chỉ giờ: at)" }
                ],
                exp: "• <b>Giới từ chỉ nơi chốn:</b> at the coffee shop, in front of the school.<br>• <b>Giới từ chỉ thời gian:</b> at 9 a.m."
            },
            {
                q: "Theo tôi, bạn nên mua một chiếc máy tính xách tay để phục vụ việc học.",
                a: [
                    "In my opinion, you should buy a laptop for your study.",
                    "In my opinion, you should buy a laptop for your study",
                    "In my view, you should buy a laptop for your studies.",
                    "I think you should buy a laptop for your study.",
                    "In my opinion, you should buy a new laptop for your study."
                ],
                hints: [
                    { en: "In my opinion,", vn: "Theo tôi, (có dấu phẩy)" },
                    { en: "should buy a laptop", vn: "nên mua một chiếc máy tính xách tay" },
                    { en: "for your study", vn: "cho việc học của bạn" }
                ],
                exp: "• <b>Cụm từ đưa lời khuyên:</b> In my opinion, you should + V.<br>• <b>Giới từ:</b> for your study."
            },
            {
                q: "Tôi khuyên bạn nên mang theo áo ấm vì thời tiết ở đây khá lạnh.",
                a: [
                    "I advise you to bring warm clothes because the weather here is quite cold.",
                    "I advise you to take warm clothes because the weather here is quite cold.",
                    "I suggest that you bring warm clothes because the weather here is quite cold.",
                    "I recommend you bring warm clothes because the weather here is quite cold."
                ],
                hints: [
                    { en: "advise you to bring...", vn: "khuyên bạn nên mang theo..." },
                    { en: "warm clothes", vn: "áo ấm / quần áo ấm" },
                    { en: "quite cold", vn: "khá lạnh (quite là trạng từ chỉ mức độ)" }
                ],
                exp: "• <b>Cấu trúc:</b> advise sb to-V.<br>• <b>Từ nối:</b> because (không có dấu phẩy phía trước).<br>• <b>Trạng từ mức độ:</b> quite cold."
            },
            {
                q: "Tôi đã đặt vé máy bay rồi, vì vậy bạn không cần phải lo lắng.",
                a: [
                    "I have booked the flight tickets, so you do not need to worry.",
                    "I have booked the flight tickets, so you do not need to worry",
                    "I booked the flight tickets, so you do not need to worry.",
                    "I have already booked the flight ticket, so you do not need to worry.",
                    "I bought the flight tickets, so you don't have to worry."
                ],
                hints: [
                    { en: "have booked the flight tickets", vn: "đã đặt vé máy bay (HTHT)" },
                    { en: "so", vn: "vì vậy (từ nối có dấu phẩy)" },
                    { en: "do not need to worry", vn: "không cần phải lo lắng" }
                ],
                exp: "• <b>Thì Hiện tại hoàn thành:</b> have booked.<br>• <b>Từ nối FANBOYS:</b> so (nối 2 mệnh đề có dấu phẩy)."
            },
            {
                q: "Chuyến đi này sẽ là một cơ hội tuyệt vời để chúng ta thư giãn cùng nhau.",
                a: [
                    "This trip will be a great opportunity for us to relax together.",
                    "This trip will be a great opportunity for us to relax together",
                    "This trip will be a wonderful opportunity for us to relax together.",
                    "This trip will be a great chance for us to relax together."
                ],
                hints: [
                    { en: "a great opportunity", vn: "một cơ hội tuyệt vời" },
                    { en: "for us to relax", vn: "để chúng ta thư giãn (for sb to-V)" },
                    { en: "together", vn: "cùng nhau (trạng từ)" }
                ],
                exp: "• <b>Thì Tương lai đơn:</b> will be.<br>• <b>Cấu trúc:</b> an opportunity for sb to-V."
            },
            {
                q: "Bạn có thể gửi cho tôi một vài bức ảnh về chuyến đi vừa rồi được không?",
                a: [
                    "Can you send me some photos of the recent trip?",
                    "Could you send me some photos of the recent trip?",
                    "Can you send me some pictures of the last trip?",
                    "Could you please send me some photos of the recent trip?"
                ],
                hints: [
                    { en: "send me some photos", vn: "gửi cho tôi vài bức ảnh (S + V + O1 + O2)" },
                    { en: "recent trip / last trip", vn: "chuyến đi vừa rồi" }
                ],
                exp: "• <b>Cấu trúc 2 tân ngữ:</b> send + me (O1) + some photos (O2).<br>• <b>Tính từ:</b> recent trip."
            },
            {
                q: "Nếu bạn đến muộn, xin vui lòng gọi điện thoại cho tôi trước.",
                a: [
                    "If you arrive late, please call me in advance.",
                    "If you arrive late, please call me in advance",
                    "If you come late, please call me in advance.",
                    "If you arrive late, please phone me in advance.",
                    "If you are late, please call me in advance."
                ],
                hints: [
                    { en: "arrive late", vn: "đến muộn (late là trạng từ)" },
                    { en: "in advance", vn: "trước / báo trước" }
                ],
                exp: "• <b>Câu điều kiện loại 1 kết hợp câu mệnh lệnh:</b> If + HTĐ, please + V.<br>• <b>Cụm trạng ngữ:</b> in advance."
            },
            {
                q: "Tôi tin rằng bạn sẽ vượt qua kỳ thi phỏng vấn một cách dễ dàng.",
                a: [
                    "I believe that you will pass the interview easily.",
                    "I believe that you will pass the interview easily",
                    "I believe you will pass the job interview easily.",
                    "I am sure that you will pass the interview easily."
                ],
                hints: [
                    { en: "pass the interview", vn: "vượt qua kỳ phỏng vấn" },
                    { en: "easily", vn: "một cách dễ dàng (trạng từ chỉ thể cách đứng cuối câu)" }
                ],
                exp: "• <b>Mệnh đề danh từ:</b> I believe that + S + V.<br>• <b>Trạng từ chỉ cách thức:</b> easily (thêm -ly từ tính từ easy)."
            },
            {
                q: "Tập thể dục buổi sáng giúp tôi cảm thấy tràn đầy năng lượng cả ngày.",
                a: [
                    "Exercising in the morning helps me feel energetic all day.",
                    "Exercising in the morning helps me feel energetic all day",
                    "Exercising in the morning helps me feel full of energy all day.",
                    "Morning exercise helps me feel energetic all day.",
                    "Doing exercise in the morning helps me feel energetic all day."
                ],
                hints: [
                    { en: "Exercising in the morning", vn: "Tập thể dục buổi sáng (chủ ngữ Danh động từ)" },
                    { en: "feel energetic", vn: "cảm thấy tràn đầy năng lượng" },
                    { en: "all day", vn: "cả ngày" }
                ],
                exp: "• <b>Chủ ngữ Danh động từ:</b> Exercising (chia động từ số ít: helps).<br>• <b>Cấu trúc:</b> help + O + V (feel).<br>• <b>Tính từ:</b> energetic."
            }
        ]
    },
    {
        id: "test3",
        title: "BÀI TẬP 3",
        subTitle: "Giới trẻ, Giáo dục, Thói quen & Sức khỏe",
        desc: "Luyện tập dịch 10 câu nòng cốt, tự nhiên, thường xuyên xuất hiện trong các bài luận Writing Task 2.",
        questions: [
            {
                q: "Nghe nhạc là một cách hiệu quả để thư giãn sau giờ học.",
                a: [
                    "Listening to music is an effective way to relax after school.",
                    "Listening to music is an effective way to relax after school",
                    "Listening to music is an effective way to relax after class.",
                    "Listening to music is a great way to relax after school."
                ],
                hints: [
                    { en: "Listening to music", vn: "Nghe nhạc (chủ ngữ Danh động từ chia động từ số ít)" },
                    { en: "an effective way", vn: "một cách hiệu quả (mạo từ 'an' trước nguyên âm)" },
                    { en: "relax after school", vn: "thư giãn sau giờ học" }
                ],
                exp: "• <b>Chủ ngữ Danh động từ:</b> Listening to music (chia to be số ít: is).<br>• <b>Cụm danh từ:</b> an effective way.<br>• <b>Giới từ:</b> after school."
            },
            {
                q: "Người trẻ nên ăn uống lành mạnh và tập thể dục thường xuyên để giữ sức khỏe.",
                a: [
                    "Young people should eat healthily and exercise regularly to stay healthy.",
                    "Young people should eat healthily and exercise regularly to stay healthy",
                    "Young people should eat healthily and exercise regularly to keep fit.",
                    "Young people should eat healthily and exercise regularly to maintain good health.",
                    "Young people should eat healthy food and exercise regularly to stay healthy."
                ],
                hints: [
                    { en: "eat healthily", vn: "ăn uống lành mạnh (healthily là trạng từ)" },
                    { en: "exercise regularly", vn: "tập thể dục thường xuyên (regularly là trạng từ)" },
                    { en: "stay healthy / keep fit", vn: "giữ sức khỏe" }
                ],
                exp: "• <b>Động từ tình thái:</b> should + V nguyên mẫu.<br>• <b>Trạng từ chỉ cách thức:</b> healthily, regularly.<br>• <b>Mục đích:</b> to stay healthy."
            },
            {
                q: "Làm việc nhóm giúp người ta phát triển kỹ năng giao tiếp.",
                a: [
                    "Teamwork helps people develop communication skills.",
                    "Teamwork helps people develop communication skills",
                    "Working in a team helps people develop communication skills.",
                    "Working in teams helps people develop communication skills.",
                    "Teamwork helps people improve communication skills."
                ],
                hints: [
                    { en: "Teamwork", vn: "Làm việc nhóm (danh từ không đếm được, chia động từ số ít)" },
                    { en: "develop (v)", vn: "phát triển" },
                    { en: "communication skills", vn: "kỹ năng giao tiếp" }
                ],
                exp: "• <b>Chủ ngữ số ít:</b> Teamwork (động từ chia helps có 's').<br>• <b>Cấu trúc:</b> help + O + V (helps people develop).<br>• <b>Cụm danh từ:</b> communication skills."
            },
            {
                q: "Nhiều học sinh phải đối mặt với áp lực học tập lớn.",
                a: [
                    "Many students face great study pressure.",
                    "Many students face great study pressure",
                    "Many students have to face great study pressure.",
                    "Many students face heavy study pressure.",
                    "Many students have to deal with heavy academic pressure."
                ],
                hints: [
                    { en: "face / have to face", vn: "đối mặt với / phải đối mặt với" },
                    { en: "study pressure / academic pressure", vn: "áp lực học tập" }
                ],
                exp: "• <b>Lượng từ:</b> Many students (danh từ đếm được số nhiều).<br>• <b>Cụm tính từ + danh từ:</b> great study pressure."
            },
            {
                q: "Đọc sách mỗi ngày giúp học sinh mở rộng kiến thức và vốn từ vựng.",
                a: [
                    "Reading books every day helps students expand their knowledge and vocabulary.",
                    "Reading books every day helps students expand their knowledge and vocabulary",
                    "Reading books daily helps students widen their knowledge and vocabulary.",
                    "Reading books every day helps students broaden their knowledge and vocabulary."
                ],
                hints: [
                    { en: "expand / widen / broaden", vn: "mở rộng" },
                    { en: "knowledge and vocabulary", vn: "kiến thức và từ vựng" }
                ],
                exp: "• <b>Chủ ngữ V-ing:</b> Reading books (chia helps có 's').<br>• <b>Tính từ sở hữu:</b> their knowledge.<br>• <b>Danh từ không đếm được:</b> knowledge."
            },
            {
                q: "Thức ăn nhanh rất tiện lợi nhưng nó có thể gây ra các vấn đề về sức khỏe.",
                a: [
                    "Fast food is very convenient, but it can cause health problems.",
                    "Fast food is very convenient, but it can cause health problems",
                    "Fast food is very convenient, but it may cause health problems.",
                    "Fast food is very convenient, but it can lead to health problems."
                ],
                hints: [
                    { en: "convenient (adj)", vn: "tiện lợi" },
                    { en: "but", vn: "nhưng (liên từ nối 2 mệnh đề có dấu phẩy phía trước)" },
                    { en: "cause health problems", vn: "gây ra các vấn đề về sức khỏe" }
                ],
                exp: "• <b>Liên từ FANBOYS:</b> but (có dấu phẩy khi nối 2 mệnh đề độc lập).<br>• <b>Đại từ:</b> it thay thế cho fast food.<br>• <b>Động từ tình thái:</b> can cause."
            },
            {
                q: "Nhiều trẻ em dành quá nhiều thời gian xem tivi thay vì chơi thể thao.",
                a: [
                    "Many children spend too much time watching TV instead of playing sports.",
                    "Many children spend too much time watching TV instead of playing sports",
                    "Many children spend too much time watching television instead of playing sports.",
                    "Many kids spend too much time watching TV instead of playing sports."
                ],
                hints: [
                    { en: "spend time + V-ing", vn: "dành thời gian làm gì" },
                    { en: "too much time", vn: "quá nhiều thời gian (much đi với danh từ không đếm được)" },
                    { en: "instead of + V-ing", vn: "thay vì làm gì" }
                ],
                exp: "• <b>Cấu trúc:</b> spend time + V-ing.<br>• <b>Giới từ:</b> instead of + V-ing (instead of playing sports)."
            },
            {
                q: "Nếu sinh viên quản lý thời gian tốt, họ sẽ ít bị căng thẳng hơn.",
                a: [
                    "If students manage their time well, they will be less stressed.",
                    "If students manage their time well, they will be less stressed",
                    "If students manage time well, they will feel less stressed.",
                    "If students manage their time well, they will have less stress."
                ],
                hints: [
                    { en: "manage time well", vn: "quản lý thời gian tốt (well là trạng từ)" },
                    { en: "less stressed", vn: "ít bị căng thẳng hơn (so sánh kém của tính từ stressed)" }
                ],
                exp: "• <b>Câu điều kiện loại 1:</b> If + Hiện tại đơn, Tương lai đơn.<br>• <b>Trạng từ:</b> well bổ nghĩa cho động từ manage."
            },
            {
                q: "Học tiếng Anh giúp mọi người có nhiều cơ hội việc làm tốt hơn trong tương lai.",
                a: [
                    "Learning English helps people have better job opportunities in the future.",
                    "Learning English helps people have better job opportunities in the future",
                    "Learning English helps people get better job opportunities in the future.",
                    "Studying English helps people have better job opportunities in the future."
                ],
                hints: [
                    { en: "job opportunities", vn: "cơ hội việc làm (danh từ số nhiều)" },
                    { en: "better", vn: "tốt hơn (so sánh hơn của good)" },
                    { en: "in the future", vn: "trong tương lai (cụm giới từ)" }
                ],
                exp: "• <b>Chủ ngữ Danh động từ:</b> Learning English.<br>• <b>So sánh hơn:</b> better job opportunities.<br>• <b>Giới từ:</b> in the future."
            },
            {
                q: "Tóm lại, gia đình và nhà trường đóng vai trò quan trọng trong việc giáo dục con cái.",
                a: [
                    "In conclusion, family and school play an important role in educating children.",
                    "In conclusion, family and school play an important role in educating children",
                    "To sum up, family and school play an important role in educating children.",
                    "In summary, family and school play an important role in children's education.",
                    "In short, family and school play an important role in educating children."
                ],
                hints: [
                    { en: "In conclusion, / To sum up,", vn: "Tóm lại, (từ nối kết bài luận có dấu phẩy)" },
                    { en: "play an important role in + V-ing", vn: "đóng vai trò quan trọng trong..." },
                    { en: "educating children", vn: "việc giáo dục trẻ em" }
                ],
                exp: "• <b>Từ nối kết bài:</b> In conclusion,.<br>• <b>Cụm thành ngữ cố định:</b> play an important role in + V-ing/Noun."
            }
        ]
    },
    {
        id: "test4",
        title: "BÀI TẬP 4",
        subTitle: "Công nghệ, Môi trường, Lối sống & Xã hội",
        desc: "Luyện tập dịch 10 câu giải pháp, phân tích hai mặt và kết luận có tính ứng dụng cao nhất.",
        questions: [
            {
                q: "Điện thoại thông minh giúp con người tìm kiếm thông tin một cách nhanh chóng.",
                a: [
                    "Smartphones help people search for information quickly.",
                    "Smartphones help people search for information quickly",
                    "Smartphones help people find information quickly.",
                    "Smartphones help people search for information fast."
                ],
                hints: [
                    { en: "Smartphones", vn: "Điện thoại thông minh (danh từ số nhiều)" },
                    { en: "search for information", vn: "tìm kiếm thông tin (information không đếm được)" },
                    { en: "quickly", vn: "một cách nhanh chóng (trạng từ chỉ thể cách)" }
                ],
                exp: "• <b>Chủ ngữ số nhiều:</b> Smartphones (động từ help nguyên mẫu).<br>• <b>Giới từ:</b> search for.<br>• <b>Trạng từ:</b> quickly."
            },
            {
                q: "Một mặt, mua sắm trực tuyến giúp tiết kiệm rất nhiều thời gian.",
                a: [
                    "On the one hand, online shopping helps save a lot of time.",
                    "On the one hand, online shopping helps save a lot of time",
                    "On the one hand, shopping online helps save a lot of time.",
                    "On the one hand, online shopping helps people save a lot of time."
                ],
                hints: [
                    { en: "On the one hand,", vn: "Một mặt, (từ nối nêu mặt thứ nhất có dấu phẩy)" },
                    { en: "online shopping", vn: "mua sắm trực tuyến (danh động từ số ít)" },
                    { en: "save a lot of time", vn: "tiết kiệm nhiều thời gian" }
                ],
                exp: "• <b>Cụm từ liên kết:</b> On the one hand,.<br>• <b>Chủ ngữ Danh động từ:</b> online shopping (chia động từ số ít: helps)."
            },
            {
                q: "Mặt khác, người mua không thể kiểm tra chất lượng sản phẩm trực tiếp.",
                a: [
                    "On the other hand, buyers cannot check product quality directly.",
                    "On the other hand, buyers cannot check product quality directly",
                    "On the other hand, customers cannot check the quality of products directly.",
                    "On the other hand, shoppers cannot check product quality directly."
                ],
                hints: [
                    { en: "On the other hand,", vn: "Mặt khác, (từ nối nêu mặt đối lập có dấu phẩy)" },
                    { en: "cannot check", vn: "không thể kiểm tra (động từ khuyết thiếu)" },
                    { en: "product quality", vn: "chất lượng sản phẩm" },
                    { en: "directly", vn: "trực tiếp (trạng từ đứng cuối câu)" }
                ],
                exp: "• <b>Cụm từ liên kết đối lập:</b> On the other hand,.<br>• <b>Động từ tình thái:</b> cannot + V nguyên mẫu.<br>• <b>Trạng từ:</b> directly."
            },
            {
                q: "Để bảo vệ môi trường, chính phủ nên khuyến khích người dân sử dụng phương tiện công cộng.",
                a: [
                    "To protect the environment, the government should encourage people to use public transport.",
                    "To protect the environment, the government should encourage people to use public transport",
                    "In order to protect the environment, the government should encourage people to use public transportation.",
                    "To protect the environment, the government should encourage citizens to use public transport."
                ],
                hints: [
                    { en: "To protect the environment,", vn: "Để bảo vệ môi trường, (mục đích đứng đầu câu có dấu phẩy)" },
                    { en: "encourage sb to + V", vn: "khuyến khích ai làm gì" },
                    { en: "public transport", vn: "phương tiện công cộng" }
                ],
                exp: "• <b>Mệnh đề chỉ mục đích:</b> To-V đứng đầu câu.<br>• <b>Cấu trúc động từ:</b> encourage + O + to-V."
            },
            {
                q: "Sử dụng túi vải thay vì túi nilon là một hành động đơn giản nhưng hiệu quả.",
                a: [
                    "Using cloth bags instead of plastic bags is a simple but effective action.",
                    "Using cloth bags instead of plastic bags is a simple but effective action",
                    "Using canvas bags instead of plastic bags is a simple but effective action.",
                    "Using cloth bags instead of plastic bags is simple but effective."
                ],
                hints: [
                    { en: "Using cloth bags", vn: "Sử dụng túi vải (chủ ngữ V-ing chia số ít: is)" },
                    { en: "instead of + N", vn: "thay vì..." },
                    { en: "plastic bags", vn: "túi nilon" },
                    { en: "simple but effective", vn: "đơn giản nhưng hiệu quả" }
                ],
                exp: "• <b>Chủ ngữ Danh động từ:</b> Using cloth bags.<br>• <b>Giới từ:</b> instead of.<br>• <b>Liên từ đẳng lập:</b> simple but effective."
            },
            {
                q: "Mặc dù sống ở thành phố rất tiện lợi, chi phí sinh hoạt ở đây lại rất cao.",
                a: [
                    "Although living in the city is very convenient, the cost of living here is very high.",
                    "Although living in the city is very convenient, the cost of living here is very high",
                    "Even though living in the city is very convenient, the cost of living here is very high.",
                    "Though living in a city is very convenient, the cost of living here is very high."
                ],
                hints: [
                    { en: "living in the city", vn: "sống ở thành phố (chủ ngữ V-ing)" },
                    { en: "convenient (adj)", vn: "thuận tiện / tiện lợi" },
                    { en: "the cost of living", vn: "chi phí sinh hoạt" }
                ],
                exp: "• <b>Liên từ phụ thuộc:</b> Although (mệnh đề phụ đứng trước có dấu phẩy).<br>• <b>Tính từ:</b> convenient, high."
            },
            {
                q: "Đi xe đạp không những giúp bảo vệ môi trường mà còn cải thiện sức khỏe.",
                a: [
                    "Cycling not only helps protect the environment but also improves health.",
                    "Cycling not only helps protect the environment but also improves health",
                    "Riding a bicycle not only helps protect the environment but also improves health.",
                    "Riding a bike not only helps protect the environment but also improves our health."
                ],
                hints: [
                    { en: "Cycling / Riding a bicycle", vn: "Đi xe đạp (chủ ngữ V-ing)" },
                    { en: "not only ... but also ...", vn: "không những... mà còn..." },
                    { en: "improve health", vn: "cải thiện sức khỏe" }
                ],
                exp: "• <b>Liên từ tương quan:</b> not only ... but also ... (các động từ chia đồng bộ số ít: helps, improves)."
            },
            {
                q: "Nhiều người trẻ ngày nay thích làm việc từ xa vì nó mang lại sự linh hoạt.",
                a: [
                    "Many young people today prefer working remotely because it provides flexibility.",
                    "Many young people today prefer working remotely because it provides flexibility",
                    "Many young people today like working remotely because it brings flexibility.",
                    "Many young people nowadays like working from home because it offers flexibility."
                ],
                hints: [
                    { en: "working remotely / from home", vn: "làm việc từ xa" },
                    { en: "because", vn: "bởi vì" },
                    { en: "flexibility", vn: "sự linh hoạt (danh từ)" }
                ],
                exp: "• <b>Động từ sở thích:</b> prefer / like + V-ing.<br>• <b>Từ nối:</b> because.<br>• <b>Đại từ:</b> it thay thế cho việc làm việc từ xa."
            },
            {
                q: "Mỗi cá nhân đều có thể đóng góp vào việc giữ gìn thành phố sạch đẹp.",
                a: [
                    "Each individual can contribute to keeping the city clean and beautiful.",
                    "Each individual can contribute to keeping the city clean and beautiful",
                    "Every individual can contribute to keeping the city clean and beautiful.",
                    "Every person can contribute to keeping the city clean and beautiful."
                ],
                hints: [
                    { en: "Each individual / Every person", vn: "Mỗi cá nhân" },
                    { en: "contribute to + V-ing", vn: "đóng góp vào việc làm gì" },
                    { en: "clean and beautiful", vn: "sạch và đẹp (tính từ)" }
                ],
                exp: "• <b>Đại từ không xác định:</b> Each individual.<br>• <b>Cụm động từ + giới từ:</b> contribute to + V-ing.<br>• <b>Cấu trúc:</b> keep + O + adj (keeping the city clean and beautiful)."
            },
            {
                q: "Tóm lại, công nghệ mang lại nhiều lợi ích nếu chúng ta biết sử dụng nó đúng cách.",
                a: [
                    "In conclusion, technology brings many benefits if we know how to use it properly.",
                    "In conclusion, technology brings many benefits if we know how to use it properly",
                    "To sum up, technology brings many benefits if we use it properly.",
                    "In summary, technology brings a lot of benefits if we know how to use it properly.",
                    "In short, technology provides many benefits if we use it in the right way."
                ],
                hints: [
                    { en: "In conclusion, / To sum up,", vn: "Tóm lại, (kết bài luận)" },
                    { en: "technology", vn: "công nghệ (danh từ không đếm được chia số ít: brings)" },
                    { en: "know how to use", vn: "biết cách sử dụng" },
                    { en: "properly", vn: "đúng cách (trạng từ chỉ cách thức)" }
                ],
                exp: "• <b>Từ nối kết bài:</b> In conclusion,.<br>• <b>Mệnh đề điều kiện:</b> if we know how to use it properly.<br>• <b>Trạng từ:</b> properly."
            }
        ]
    }
];

// Biến trạng thái của hệ thống Tổng Ôn Tập
let currentReviewTestId = 'test1';
let reviewUserAnswers = {}; // { 'test1': { 0: '...', 1: '...' } }
let reviewTimers = {}; // Lưu timer countdown cho từng test
let reviewTimeLeft = {}; // Số giây còn lại (20 * 60 = 1200 giây)
let reviewStarted = {}; // { 'test1': true/false }
let reviewSubmitted = {}; // { 'test1': true/false }
let reviewLastResult = {}; // { 'test1': { perfectCount, totalScore, detailReports, timeSpentSec } }

// Khởi tạo ban đầu
finalReviewTests.forEach(test => {
    if (!reviewUserAnswers[test.id]) reviewUserAnswers[test.id] = {};
    if (reviewTimeLeft[test.id] === undefined) reviewTimeLeft[test.id] = 20 * 60;
    if (reviewStarted[test.id] === undefined) reviewStarted[test.id] = false;
    if (reviewSubmitted[test.id] === undefined) reviewSubmitted[test.id] = false;
});

function countAnsweredReview(testId) {
    const test = finalReviewTests.find(t => t.id === testId);
    if (!test) return 0;
    const ansObj = reviewUserAnswers[testId] || {};
    let count = 0;
    for (let i = 0; i < test.questions.length; i++) {
        if ((ansObj[i] || '').trim()) count++;
    }
    return count;
}

window.handleReviewInput = function(testId, qIdx, value) {
    if (!reviewUserAnswers[testId]) reviewUserAnswers[testId] = {};
    reviewUserAnswers[testId][qIdx] = value;

    const expDiv = document.getElementById(`review-exp-${testId}-${qIdx}`);
    if (expDiv) expDiv.style.display = 'none';

    const card = document.getElementById(`review-card-${testId}-${qIdx}`);
    if (card) card.classList.toggle('filled', !!value.trim());

    const test = finalReviewTests.find(t => t.id === testId);
    if (test) {
        const answered = countAnsweredReview(testId);
        const total = test.questions.length;
        const pct = Math.round((answered / total) * 100);
        const txt = document.getElementById(`review-progress-txt-${testId}`);
        const bar = document.getElementById(`review-progress-bar-${testId}`);
        if (txt) txt.textContent = `Đã làm ${answered}/${total} câu`;
        if (bar) bar.style.width = `${pct}%`;
    }
};

// Bắt đầu làm bài (khi bấm nút "Bắt đầu làm bài")
window.startReviewTestSession = function(testId) {
    if (typeof window.isFinalReviewUnlocked === 'function' && !window.isFinalReviewUnlocked()) {
        renderFinalReviewView();
        return;
    }
    reviewStarted[testId] = true;
    renderFinalReviewView();
    window.startReviewTimer(testId);
};

// Làm lại đề thi
window.resetReviewTest = function(testId) {
    const test = finalReviewTests.find(t => t.id === testId);
    if (!test) return;
    if (reviewTimers[testId]) {
        clearInterval(reviewTimers[testId]);
        reviewTimers[testId] = null;
    }
    reviewUserAnswers[testId] = {};
    reviewTimeLeft[testId] = 20 * 60;
    reviewSubmitted[testId] = false;
    reviewStarted[testId] = true;
    delete reviewLastResult[testId];

    const modal = document.getElementById('comprehensive-scorecard-modal');
    if (modal) modal.style.display = 'none';

    renderFinalReviewView();
    window.startReviewTimer(testId);
};

// Mở lại bảng điểm đã nộp
window.reopenReviewScorecard = function(testId) {
    const test = finalReviewTests.find(t => t.id === testId);
    const saved = reviewLastResult[testId];
    if (test && saved) {
        showComprehensiveScorecard(test, saved.perfectCount, saved.totalScore, saved.detailReports, saved.timeSpentSec);
    }
};

// Đếm ngược 20 phút
window.startReviewTimer = function(testId) {
    if (reviewTimers[testId]) return;
    if (reviewSubmitted[testId]) return;

    reviewTimers[testId] = setInterval(() => {
        if (reviewTimeLeft[testId] > 0) {
            reviewTimeLeft[testId]--;
            updateReviewTimerDisplay(testId);
        } else {
            clearInterval(reviewTimers[testId]);
            reviewTimers[testId] = null;
            alert("⏰ ĐÃ HẾT THỜI GIAN 20 PHÚT! Hệ thống đang tự động nộp bài và phân tích kết quả bài làm của bạn.");
            window.submitFinalReview(testId, true);
        }
    }, 1000);
};

// Cập nhật text hiển thị đồng hồ
function updateReviewTimerDisplay(testId) {
    const timerEl = document.getElementById(`review-timer-${testId}`);
    if (!timerEl) return;
    const secLeft = reviewTimeLeft[testId] !== undefined ? reviewTimeLeft[testId] : 1200;
    const minutes = Math.floor(secLeft / 60);
    const seconds = secLeft % 60;
    const strMin = minutes < 10 ? '0' + minutes : String(minutes);
    const strSec = seconds < 10 ? '0' + seconds : String(seconds);

    timerEl.classList.toggle('urgent', secLeft <= 180 && !reviewSubmitted[testId]);
    timerEl.innerHTML = `<i class="fa-regular fa-clock"></i><span>${reviewSubmitted[testId] ? 'Đã dừng:' : 'Còn lại:'}</span><span class="fr-timer-digits">${strMin}:${strSec}</span>`;
}

// Bật/tắt gợi ý từ vựng dưới mỗi câu
window.toggleReviewHints = function(testId, qIdx) {
    const hintBox = document.getElementById(`review-hint-${testId}-${qIdx}`);
    const hintBtn = document.getElementById(`review-hint-btn-${testId}-${qIdx}`);
    if (!hintBox) return;

    const willOpen = (hintBox.style.display === 'none' || !hintBox.style.display);
    hintBox.style.display = willOpen ? 'block' : 'none';
    if (hintBtn) {
        hintBtn.innerHTML = willOpen
            ? '<i class="fa-regular fa-lightbulb"></i> Ẩn từ vựng gợi ý'
            : '<i class="fa-regular fa-lightbulb"></i> Xem từ vựng gợi ý';
    }
};

// Chuyển đề thi
window.switchReviewTest = function(testId) {
    if (typeof window.isFinalReviewUnlocked === 'function' && !window.isFinalReviewUnlocked()) {
        renderFinalReviewView();
        return;
    }
    currentReviewTestId = testId;
    renderFinalReviewView();
};

// Chuyển kết quả từ VstepSmartGrader sang định dạng chấm điểm chi tiết của Tổng ôn tập
function toReviewEvalResult(userVal, q, gradeRes) {
    const trimmed = (userVal || '').trim();
    if (!trimmed || (gradeRes && gradeRes.status === 'empty')) {
        return {
            status: 'empty',
            isCorrect: false,
            score: 0,
            errorMsg: '⚠️ Bạn chưa nhập câu trả lời cho câu này!'
        };
    }

    const contractions = (gradeRes && gradeRes.contractionFound)
        || (window.VstepSmartGrader && window.VstepSmartGrader.findContractions ? window.VstepSmartGrader.findContractions(trimmed) : []);
    if (contractions.length > 0) {
        return {
            status: 'contraction_error',
            isCorrect: false,
            score: 0,
            errorMsg: `❌ <b>Không dùng dạng viết tắt (<i>${contractions.join(', ')}</i>)!</b> Trong văn viết luận (Academic Writing), bạn cần viết dạng đầy đủ (ví dụ: <i>do not, cannot, will not, is not, I am...</i>).`
        };
    }

    const firstChar = trimmed.charAt(0);
    const isFirstCharLetter = /[a-zA-Z]/.test(firstChar);
    const isCapitalized = isFirstCharLetter ? (firstChar === firstChar.toUpperCase()) : true;
    const hasDot = trimmed.endsWith('.') || trimmed.endsWith('?') || trimmed.endsWith('!');

    const isContentCorrect = gradeRes
        ? !!gradeRes.isContentCorrect
        : (window.VstepSmartGrader ? window.VstepSmartGrader.matchOffline(trimmed, q.a) : false);
    const aiNote = (gradeRes && window.VstepSmartGrader) ? window.VstepSmartGrader.formatAiNote(gradeRes) : '';

    if (isContentCorrect) {
        if (isCapitalized && hasDot) {
            return {
                status: 'perfect',
                isCorrect: true,
                score: 1,
                errorMsg: `✅ <b>Xuất sắc!</b> Câu dịch hoàn toàn chính xác cả ngữ pháp, từ vựng và dấu câu.${aiNote}`
            };
        } else if (!isCapitalized && !hasDot) {
            return {
                status: 'punctuation_error',
                isCorrect: false,
                score: 0.5,
                errorMsg: `⚠️ <b>Lỗi hình thức câu:</b> Bạn dịch đúng nghĩa nhưng chưa <b>VIẾT HOA chữ cái đầu câu</b> và <b>thiếu DẤU CHẤM ở cuối câu</b>.${aiNote}`
            };
        } else if (!isCapitalized) {
            return {
                status: 'capital_error',
                isCorrect: false,
                score: 0.75,
                errorMsg: `⚠️ <b>Lỗi viết hoa:</b> Bạn dịch đúng nhưng chưa <b>VIẾT HOA chữ cái đầu câu</b>.${aiNote}`
            };
        } else {
            return {
                status: 'dot_error',
                isCorrect: false,
                score: 0.75,
                errorMsg: `⚠️ <b>Lỗi dấu câu:</b> Cuối câu bắt buộc phải có <b>DẤU CHẤM (.)</b> hoặc dấu chấm hỏi nhé.${aiNote}`
            };
        }
    } else {
        let note = '';
        if (!isCapitalized) note += ' (Đồng thời đầu câu chưa viết hoa)';
        if (!hasDot) note += ' (Đồng thời cuối câu thiếu dấu chấm)';

        return {
            status: 'grammar_error',
            isCorrect: false,
            score: 0,
            errorMsg: `❌ <b>Chưa chính xác về từ vựng / ngữ pháp!</b>${note}${aiNote}<br><br><b>💡 Gợi ý câu chuẩn:</b><br>- ${q.a.slice(0, 3).join('<br>- ')}`
        };
    }
}

function evaluateReviewSentence(userVal, q) {
    return toReviewEvalResult(userVal, q, null);
}

function renderReviewEvalCard(expDiv, evalResult, q) {
    if (!expDiv) return;
    expDiv.style.display = 'block';

    if (evalResult.status === 'perfect') {
        expDiv.style.background = '#f0fdf4';
        expDiv.style.color = '#166534';
        expDiv.style.border = '1px solid #bbf7d0';
        expDiv.innerHTML = `${evalResult.errorMsg}<br><div style="margin-top: 8px; font-size: 0.95rem; color: #15803d; border-top: 1px dashed #bbf7d0; padding-top: 6px;"><b>Phân tích:</b> ${q.exp}</div>`;
    } else if (evalResult.status.includes('error') && evalResult.isCorrect === false && evalResult.score > 0) {
        expDiv.style.background = '#fffbeb';
        expDiv.style.color = '#b45309';
        expDiv.style.border = '1px solid #fde68a';
        expDiv.innerHTML = `${evalResult.errorMsg}<br><div style="margin-top: 8px; font-size: 0.95rem; border-top: 1px dashed #fde68a; padding-top: 6px;"><b>Phân tích:</b> ${q.exp}</div>`;
    } else {
        expDiv.style.background = '#fef2f2';
        expDiv.style.color = '#991b1b';
        expDiv.style.border = '1px solid #fecaca';
        expDiv.innerHTML = `${evalResult.errorMsg}<br><div style="margin-top: 8px; font-size: 0.95rem; color: #475569; border-top: 1px dashed #cbd5e1; padding-top: 6px;"><b>Phân tích:</b> ${q.exp}</div>`;
    }
}

// Kiểm tra 1 câu đơn lẻ (nếu học viên muốn check thử)
window.checkSingleReviewSentence = async function(testId, qIdx) {
    const test = finalReviewTests.find(t => t.id === testId);
    if (!test) return;
    const q = test.questions[qIdx];
    const val = (reviewUserAnswers[testId][qIdx] || '').trim();
    const expDiv = document.getElementById(`review-exp-${testId}-${qIdx}`);
    if (!expDiv) return;

    let gradeRes = null;
    if (window.VstepSmartGrader) {
        const hasContraction = window.VstepSmartGrader.findContractions && window.VstepSmartGrader.findContractions(val).length > 0;
        if (val && !hasContraction && !window.VstepSmartGrader.matchOffline(val, q.a) && window.VstepSmartGrader.isAiEnabled()) {
            window.VstepSmartGrader.setCheckingState(expDiv);
        }
        gradeRes = await window.VstepSmartGrader.gradeOne({
            userRaw: val,
            prompt: q.vi || q.q || '',
            validAnswers: q.a,
            requireSentenceForm: true,
            topicHint: `Final review - ${test.title || testId}`
        });
    }
    const evalResult = toReviewEvalResult(val, q, gradeRes);
    renderReviewEvalCard(expDiv, evalResult, q);
};

// NỘP BÀI & KIỂM TRA ĐÁP ÁN (Rà soát toàn diện, chấm điểm, bắt lỗi chi tiết)
window.submitFinalReview = async function(testId, isAutoSubmit = false) {
    if (typeof window.isFinalReviewUnlocked === 'function' && !window.isFinalReviewUnlocked()) {
        renderFinalReviewView();
        return;
    }
    const test = finalReviewTests.find(t => t.id === testId);
    if (!test) return;

    if (!isAutoSubmit) {
        let unanswered = 0;
        test.questions.forEach((_, idx) => {
            const val = (reviewUserAnswers[testId][idx] || '').trim();
            if (!val) unanswered++;
        });

        if (unanswered > 0) {
            const confirmSubmit = confirm(`Bạn còn ${unanswered} câu chưa điền câu dịch. Bạn có chắc chắn muốn nộp bài ngay bây giờ không?`);
            if (!confirmSubmit) return;
        }
    }

    // Dừng timer
    if (reviewTimers[testId]) {
        clearInterval(reviewTimers[testId]);
        reviewTimers[testId] = null;
    }
    reviewSubmitted[testId] = true;
    const timeSpentSec = Math.max(0, 1200 - (reviewTimeLeft[testId] !== undefined ? reviewTimeLeft[testId] : 0));

    const submitBtn = document.getElementById(`review-submit-btn-${testId}`);
    const topSubmitBtn = document.getElementById(`review-top-submit-${testId}`);
    [submitBtn, topSubmitBtn].forEach(btn => {
        if (!btn) return;
        btn.disabled = true;
        if (window.VstepSmartGrader && window.VstepSmartGrader.isAiEnabled()) {
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang chấm bài...';
        }
    });

    const items = test.questions.map((q, idx) => ({
        userRaw: (reviewUserAnswers[testId][idx] || '').trim(),
        prompt: q.vi || q.q || '',
        validAnswers: q.a,
        requireSentenceForm: true,
        topicHint: `Final review - ${test.title || testId}`
    }));

    let gradeResults = null;
    if (window.VstepSmartGrader) {
        items.forEach((it, idx) => {
            const hasContraction = window.VstepSmartGrader.findContractions && window.VstepSmartGrader.findContractions(it.userRaw).length > 0;
            if (it.userRaw && !hasContraction && !window.VstepSmartGrader.matchOffline(it.userRaw, it.validAnswers) && window.VstepSmartGrader.isAiEnabled()) {
                window.VstepSmartGrader.setCheckingState(document.getElementById(`review-exp-${testId}-${idx}`));
            }
        });
        gradeResults = await window.VstepSmartGrader.gradeBatch(items);
    }

    let perfectCount = 0;
    let totalScore = 0;
    let detailReports = [];

    test.questions.forEach((q, idx) => {
        const val = (reviewUserAnswers[testId][idx] || '').trim();
        const evalResult = toReviewEvalResult(val, q, gradeResults ? gradeResults[idx] : null);
        
        if (evalResult.status === 'perfect') perfectCount++;
        totalScore += evalResult.score;

        detailReports.push({
            qNum: idx + 1,
            userText: val || '<i>(Bỏ trống)</i>',
            eval: evalResult,
            standard: q.a[0]
        });
    });

    reviewLastResult[testId] = { perfectCount, totalScore, detailReports, timeSpentSec };

    // Re-render to reflect submitted state, locked inputs, left borders, and inline feedback
    renderFinalReviewView();

    // Báo kết quả về E-Learning Profile
    try {
        if (window.VstepAccessTracker) {
            const pct = Math.round((perfectCount / test.questions.length) * 100);
            const spentMin = Math.floor(timeSpentSec / 60);
            const spentSec = timeSpentSec % 60;
            const spentFmt = `${spentMin} phút ${spentSec < 10 ? '0' + spentSec : spentSec} giây`;
            const cleanTitle = `Tổng ôn tập — ${test.title}`;
            const studentName = localStorage.getItem('studentName') || 'Học viên';
            const ssoObj = (() => { try { return JSON.parse(localStorage.getItem('vstep_elearning_sso_v1') || '{}'); } catch (_) { return {}; } })();
            const realStName = (ssoObj && ssoObj.studentName) || studentName || 'hv';
            const bwSlug = (realStName + '_' + cleanTitle).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').slice(0, 56);
            window.VstepAccessTracker.setContent(cleanTitle);
            window.VstepAccessTracker.setResult(`${cleanTitle}: ${perfectCount}/${test.questions.length} (${pct}%)`);
            window.VstepAccessTracker.submitWork({
                submissionId: 'bw_' + bwSlug,
                skillType: 'WRITING - BASIC',
                topic: cleanTitle,
                result: `${perfectCount}/${test.questions.length} (${pct}%)`,
                workText: `Hoàn thành: ${cleanTitle}\nKết quả: ${perfectCount}/${test.questions.length} câu hoàn hảo (${pct}%)\nThời gian làm bài: ${spentFmt}`
            });
        }
    } catch (_) {}

    // Mở Phiếu Báo Cáo Kết Quả Chuyên Nghiệp
    showComprehensiveScorecard(test, perfectCount, totalScore, detailReports, timeSpentSec);

    if (typeof window.saveProgress === 'function') {
        window.saveProgress(true);
    }
};

// Phiếu báo cáo kết quả chuyên nghiệp (đồng bộ phong cách với hệ thống)
function showComprehensiveScorecard(test, perfectCount, totalScore, detailReports, overrideSpentSec) {
    const studentName = localStorage.getItem('studentName') || 'Học viên';
    const studentClass = localStorage.getItem('studentClass') || 'Chưa cập nhật';
    const now = new Date();
    const pad2 = n => String(n).padStart(2, '0');
    const submittedAt = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())} — ${pad2(now.getDate())}/${pad2(now.getMonth() + 1)}/${now.getFullYear()}`;
    const totalQ = test.questions.length || 10;
    const pct = Math.round((perfectCount / totalQ) * 100);

    let modal = document.getElementById('comprehensive-scorecard-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'comprehensive-scorecard-modal';
        modal.className = 'fr-modal-overlay';
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.style.display = 'none';
        });
        document.body.appendChild(modal);
    }

    let gradeTitle = '';
    let accent = '';
    let softBg = '';
    let gradeFeedback = '';

    if (perfectCount >= 9) {
        gradeTitle = 'Xuất sắc (Chuẩn B2 / C1)';
        accent = '#059669';
        softBg = '#ecfdf5';
        gradeFeedback = 'Kỹ năng dựng câu, từ loại và dấu câu đạt mức rất chắc. Sẵn sàng bứt phá điểm VSTEP Writing.';
    } else if (perfectCount >= 7) {
        gradeTitle = 'Đạt yêu cầu (Chuẩn B1+ – B2)';
        accent = '#2563eb';
        softBg = '#eff6ff';
        gradeFeedback = 'Khả năng dịch câu tốt, nắm vững cấu trúc. Chú ý thêm lỗi dấu câu và diễn đạt để đạt điểm tối đa.';
    } else if (perfectCount >= 5) {
        gradeTitle = 'Mức độ Đạt (Chuẩn B1)';
        accent = '#d97706';
        softBg = '#fffbeb';
        gradeFeedback = 'Đã nắm ý cơ bản nhưng còn lỗi chia thì, từ vựng hoặc hình thức câu. Xem lại nhận xét từng câu bên dưới.';
    } else {
        gradeTitle = 'Cần ôn tập thêm';
        accent = '#dc2626';
        softBg = '#fef2f2';
        gradeFeedback = 'Nên ôn lại lý thuyết các chủ điểm ngữ pháp cốt lõi rồi làm lại đề này để nâng độ chính xác.';
    }

    const timeSpentSec = overrideSpentSec !== undefined
        ? overrideSpentSec
        : Math.max(0, 1200 - (reviewTimeLeft[test.id] !== undefined ? reviewTimeLeft[test.id] : 0));
    const spentMin = Math.floor(timeSpentSec / 60);
    const spentSec = timeSpentSec % 60;
    const spentTimeFormatted = spentMin > 0
        ? `${spentMin} phút ${pad2(spentSec)} giây`
        : `${spentSec} giây`;
    const isRushed = timeSpentSec < 30;

    const itemsSummaryHtml = detailReports.map(item => {
        const pillClass = item.eval.status === 'perfect' ? 'ok' : (item.eval.score > 0 ? 'near' : 'bad');
        const pillText = item.eval.status === 'perfect' ? 'Đúng hoàn hảo' : (item.eval.score > 0 ? 'Lỗi hình thức' : 'Chưa đạt');
        return `
            <div class="fr-detail-item">
                <div class="fr-detail-top">
                    <span style="font-weight: 800; color: #0f172a;">Câu ${pad2(item.qNum)}</span>
                    <span class="fr-detail-pill ${pillClass}">${pillText}</span>
                </div>
                <div style="color: #334155;"><b>Bài làm:</b> ${item.userText}</div>
                ${item.eval.status !== 'perfect' ? `<div style="color: #15803d; margin-top: 3px;"><b>Tham khảo:</b> ${item.standard}</div>` : ''}
            </div>
        `;
    }).join('');

    modal.innerHTML = `
        <div id="capture-scorecard-card" class="fr-modal-card">
            <div class="fr-modal-head">
                <div class="fr-modal-eyebrow">ENGLISH WITH MISS NGUYET • TỔNG ÔN TẬP</div>
                <h2 class="fr-modal-title">PHIẾU BÁO CÁO KẾT QUẢ</h2>
                <div class="fr-modal-sub">${test.title} — ${test.subTitle}</div>
            </div>

            <div class="fr-modal-body">
                <div class="fr-meta-grid">
                    <div class="fr-meta-item">
                        <span class="fr-meta-lbl">Họ và tên</span>
                        <span class="fr-meta-val">${studentName}</span>
                    </div>
                    <div class="fr-meta-item">
                        <span class="fr-meta-lbl">Lớp</span>
                        <span class="fr-meta-val" style="color: #4338ca;">${studentClass}</span>
                    </div>
                    <div class="fr-meta-item">
                        <span class="fr-meta-lbl">Thời gian nộp</span>
                        <span class="fr-meta-val" style="font-weight: 700; color: #334155;">${submittedAt}</span>
                    </div>
                    <div class="fr-meta-item">
                        <span class="fr-meta-lbl">Thời gian làm bài</span>
                        <span class="fr-meta-val" style="color: ${isRushed ? '#dc2626' : '#4338ca'};">${spentTimeFormatted}</span>
                    </div>
                </div>

                <div class="fr-score-panel" style="background: ${softBg}; border: 1.5px solid ${accent};">
                    <div class="fr-score-row">
                        <span class="fr-score-big" style="color: ${accent};">${perfectCount}/${totalQ}</span>
                        <span class="fr-score-pct" style="background: ${accent};">${pct}%</span>
                    </div>
                    <div style="background: rgba(15,23,42,0.08); height: 8px; border-radius: 999px; overflow: hidden; margin: 12px 0 6px 0;">
                        <div style="width: ${pct}%; height: 100%; background: ${accent}; border-radius: 999px;"></div>
                    </div>
                    <div class="fr-score-grade" style="color: ${accent};">${gradeTitle}</div>
                    <p class="fr-score-fb">${gradeFeedback}</p>
                </div>

                <h4 class="fr-detail-heading"><i class="fa-solid fa-list-check" style="color: #4f46e5; margin-right: 6px;"></i>Chi tiết từng câu</h4>
                <div>${itemsSummaryHtml}</div>

                <div class="fr-modal-actions">
                    <button type="button" class="fr-btn-ghost" onclick="window.resetReviewTest('${test.id}')">
                        <i class="fa-solid fa-rotate-right"></i> Làm lại đề này
                    </button>
                    <button type="button" class="fr-btn-primary" style="padding: 10px 28px;" onclick="document.getElementById('comprehensive-scorecard-modal').style.display='none';">
                        Đóng lại
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.style.display = 'flex';
}

// Render toàn bộ giao diện Tổng Ôn Tập
window.renderFinalReviewView = function() {
    const contentWrapper = document.getElementById('content-wrapper');
    if (!contentWrapper) return;

    const lockInfo = typeof window.getFinalReviewLockInfo === 'function'
        ? window.getFinalReviewLockInfo()
        : { unlocked: true, unlockedCount: 9, totalCount: 9, lockedNames: [] };

    if (!lockInfo.unlocked) {
        Object.keys(reviewTimers).forEach(tid => {
            if (reviewTimers[tid]) {
                clearInterval(reviewTimers[tid]);
                reviewTimers[tid] = null;
            }
        });
        const lockedText = lockInfo.lockedNames.length
            ? `Chủ điểm chưa mở: <b>${lockInfo.lockedNames.join(', ')}</b>.`
            : 'Vui lòng hoàn thành và chờ giáo viên mở toàn bộ các chủ điểm.';
        contentWrapper.innerHTML = `
            <div class="content-fade-in fr-shell">
                <div class="fr-hero">
                    <div>
                        <div class="fr-hero-eyebrow"><i class="fa-solid fa-graduation-cap"></i> VSTEP Writing B1–B2 • Tổng ôn tập</div>
                        <h1 class="fr-hero-title">Luyện Tập Dịch Câu Tổng Hợp</h1>
                        <p class="fr-hero-sub">4 đề thực hành bám sát toàn bộ chủ điểm ngữ pháp Chương 1 &amp; Chương 2.</p>
                    </div>
                    <div class="fr-hero-stat">
                        <div class="fr-hero-stat-num">${lockInfo.unlockedCount} / ${lockInfo.totalCount}</div>
                        <div class="fr-hero-stat-lbl">Chủ điểm đã mở</div>
                    </div>
                </div>
                <div class="sp-locked-card">
                    <div class="sp-locked-ico">🔒</div>
                    <h3>Phần Tổng ôn tập chưa được mở khóa</h3>
                    <p>Lớp của bạn cần được mở đủ <b>${lockInfo.totalCount}/${lockInfo.totalCount} chủ điểm</b> trước khi làm phần Tổng ôn tập.<br>${lockedText}</p>
                    <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                        <button type="button" class="fr-btn-primary" onclick="document.querySelector('.nav-item[data-target=\\'practice\\']')?.click()">
                            🎯 Qua Tự luyện tập
                        </button>
                        <button type="button" class="fr-btn-ghost" onclick="if (typeof window.refreshRemoteBwUnlock === 'function') window.refreshRemoteBwUnlock(true).then(() => window.renderFinalReviewView());">
                            🔄 Kiểm tra lại
                        </button>
                    </div>
                </div>
            </div>
        `;
        return;
    }

    const curTest = finalReviewTests.find(t => t.id === currentReviewTestId) || finalReviewTests[0];
    const isStarted = !!reviewStarted[curTest.id];
    const isSubmitted = !!reviewSubmitted[curTest.id];
    const lastRes = reviewLastResult[curTest.id] || null;
    const completedTests = finalReviewTests.filter(t => reviewSubmitted[t.id]).length;
    const pad2 = n => String(n).padStart(2, '0');

    // 4-card test selector grid
    const testCardsHtml = finalReviewTests.map((t, idx) => {
        const isActive = t.id === curTest.id;
        const isDone = !!reviewSubmitted[t.id];
        const inProg = !isDone && !!reviewStarted[t.id];
        const savedScore = reviewLastResult[t.id];
        const statusCls = isDone ? 'done' : (inProg ? 'progress' : 'idle');
        const statusText = isDone
            ? `<i class="fa-solid fa-check"></i> ${savedScore ? `${savedScore.perfectCount}/${t.questions.length}` : 'Đã nộp'}`
            : (inProg ? 'Đang làm' : 'Chưa làm');
        return `
            <button type="button" onclick="window.switchReviewTest('${t.id}')" class="fr-test-card ${isActive ? 'active' : ''}">
                <div class="fr-test-card-top">
                    <span class="fr-test-num">ĐỀ ${pad2(idx + 1)}</span>
                    <span class="fr-test-status ${statusCls}">${statusText}</span>
                </div>
                <div class="fr-test-title">${t.title}</div>
                <div class="fr-test-desc">${t.subTitle}</div>
            </button>
        `;
    }).join('');

    let mainBodyHtml = '';
    if (!isStarted) {
        mainBodyHtml = `
            <div class="fr-start-card">
                <div class="fr-start-head">
                    <div>
                        <span class="fr-start-badge"><i class="fa-solid fa-layer-group"></i> Đề tổng hợp chuẩn VSTEP B1–B2</span>
                        <h2 class="fr-start-title">${curTest.title}</h2>
                        <p class="fr-start-sub">${curTest.subTitle}</p>
                    </div>
                </div>
                <div class="fr-start-body">
                    <div class="fr-specs-grid">
                        <div class="fr-spec-tile">
                            <div class="fr-spec-ico"><i class="fa-solid fa-pen-to-square"></i></div>
                            <div>
                                <div class="fr-spec-val">${curTest.questions.length} câu dịch</div>
                                <div class="fr-spec-lbl">Phủ trọn 7 chủ điểm</div>
                            </div>
                        </div>
                        <div class="fr-spec-tile">
                            <div class="fr-spec-ico"><i class="fa-regular fa-clock"></i></div>
                            <div>
                                <div class="fr-spec-val">20 phút</div>
                                <div class="fr-spec-lbl">Đếm ngược tự động</div>
                            </div>
                        </div>
                        <div class="fr-spec-tile">
                            <div class="fr-spec-ico"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
                            <div>
                                <div class="fr-spec-val">Chấm chuẩn AI</div>
                                <div class="fr-spec-lbl">Nhận mọi cách dịch đúng</div>
                            </div>
                        </div>
                    </div>

                    <div class="fr-rules-box">
                        <div class="fr-rules-title"><i class="fa-solid fa-circle-info" style="color: #4f46e5; margin-right: 6px;"></i>Lưu ý trước khi làm bài</div>
                        <ul class="fr-rules-list">
                            <li>Bắt buộc <b>viết hoa chữ cái đầu câu</b> và có <b>dấu chấm (.) hoặc chấm hỏi (?)</b> cuối câu.</li>
                            <li><b>Không dùng dạng viết tắt</b> (ví dụ: viết <i>do not, cannot, is not</i> thay vì <i>don't, can't, isn't</i>) để đúng chuẩn văn viết luận.</li>
                            <li>Hệ thống ghi nhận <b>thời gian làm bài thực tế</b> và không cho sao chép/dán trong khung làm bài.</li>
                        </ul>
                    </div>

                    <div class="fr-start-actions">
                        <button type="button" class="fr-btn-primary" onclick="window.startReviewTestSession('${curTest.id}')">
                            <i class="fa-solid fa-play"></i> Bắt đầu làm bài (20 phút)
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        const answeredCount = countAnsweredReview(curTest.id);
        const totalQ = curTest.questions.length;
        const progressPct = Math.round((answeredCount / totalQ) * 100);

        const questionsHtml = curTest.questions.map((q, idx) => {
            const userVal = (reviewUserAnswers[curTest.id] && reviewUserAnswers[curTest.id][idx]) || '';
            const safeVal = String(userVal).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const hintsHtml = q.hints
                ? q.hints.map(h => `<span class="fr-hint-chip"><b>${h.en}</b>: <i>${h.vn}</i></span>`).join('')
                : '';

            let cardState = userVal.trim() ? 'filled' : '';
            if (isSubmitted && lastRes && lastRes.detailReports[idx]) {
                const ev = lastRes.detailReports[idx].eval;
                cardState = ev.status === 'perfect' ? 'state-perfect' : (ev.score > 0 ? 'state-near' : 'state-wrong');
            }

            return `
                <div id="review-card-${curTest.id}-${idx}" class="quiz-item fr-q-card ${cardState}">
                    <div class="fr-q-head">
                        <span class="fr-q-num">Câu ${pad2(idx + 1)}</span>
                        <p class="fr-q-prompt">${q.q}</p>
                    </div>

                    <textarea id="review_ans_${curTest.id}_${idx}" class="fr-textarea" rows="2" ${isSubmitted ? 'disabled' : ''} placeholder="Nhập câu dịch tiếng Anh (viết hoa đầu câu, không viết tắt, có dấu chấm cuối câu)..." oninput="window.handleReviewInput('${curTest.id}', ${idx}, this.value)">${safeVal}</textarea>

                    ${hintsHtml ? `
                        <div class="fr-q-tools">
                            <button type="button" id="review-hint-btn-${curTest.id}-${idx}" class="fr-hint-toggle" onclick="window.toggleReviewHints('${curTest.id}', ${idx})">
                                <i class="fa-regular fa-lightbulb"></i> Xem từ vựng gợi ý
                            </button>
                        </div>
                        <div id="review-hint-${curTest.id}-${idx}" class="fr-hint-box">
                            <div class="fr-hint-chips">${hintsHtml}</div>
                        </div>
                    ` : ''}

                    <div id="review-exp-${curTest.id}-${idx}" class="fr-eval-box"></div>
                </div>
            `;
        }).join('');

        mainBodyHtml = `
            <div class="fr-sticky-bar">
                <div class="fr-sticky-meta">
                    <div class="fr-sticky-title">${curTest.title} <span style="font-weight: 500; color: var(--text-muted); font-size: 0.9rem;">• ${curTest.subTitle}</span></div>
                    <div class="fr-progress-row">
                        <span id="review-progress-txt-${curTest.id}">Đã làm ${answeredCount}/${totalQ} câu</span>
                        <div class="fr-progress-track">
                            <div id="review-progress-bar-${curTest.id}" class="fr-progress-fill" style="width: ${progressPct}%;"></div>
                        </div>
                    </div>
                </div>

                <div class="fr-sticky-right">
                    <div id="review-timer-${curTest.id}" class="fr-timer-pill"></div>
                    ${isSubmitted ? `
                        <button type="button" class="fr-btn-primary" style="padding: 9px 16px; font-size: 0.9rem;" onclick="window.reopenReviewScorecard('${curTest.id}')">
                            <i class="fa-solid fa-file-lines"></i> Xem phiếu điểm
                        </button>
                        <button type="button" class="fr-btn-ghost" onclick="window.resetReviewTest('${curTest.id}')">
                            <i class="fa-solid fa-rotate-right"></i> Làm lại
                        </button>
                    ` : `
                        <button type="button" id="review-top-submit-${curTest.id}" class="fr-btn-primary fr-btn-success" style="padding: 9px 18px; font-size: 0.92rem;" onclick="window.submitFinalReview('${curTest.id}')">
                            <i class="fa-solid fa-paper-plane"></i> Nộp bài
                        </button>
                    `}
                </div>
            </div>

            <div>${questionsHtml}</div>

            <div class="fr-submit-footer">
                ${isSubmitted ? `
                    <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
                        <button type="button" class="fr-btn-primary" onclick="window.reopenReviewScorecard('${curTest.id}')">
                            <i class="fa-solid fa-file-lines"></i> Xem phiếu báo cáo (${lastRes ? `${lastRes.perfectCount}/${totalQ}` : 'Đã nộp'})
                        </button>
                        <button type="button" class="fr-btn-ghost" onclick="window.resetReviewTest('${curTest.id}')">
                            <i class="fa-solid fa-rotate-right"></i> Làm lại đề này
                        </button>
                    </div>
                ` : `
                    <button type="button" id="review-submit-btn-${curTest.id}" class="fr-btn-primary fr-btn-success" onclick="window.submitFinalReview('${curTest.id}')">
                        <i class="fa-solid fa-paper-plane"></i> NỘP BÀI & KIỂM TRA ĐÁP ÁN
                    </button>
                    <div class="fr-submit-note">Hệ thống rà soát ngữ pháp, từ vựng, chữ hoa đầu câu, dấu chấm cuối câu và xuất phiếu báo cáo chi tiết.</div>
                `}
            </div>
        `;
    }

    contentWrapper.innerHTML = `
        <div class="content-fade-in fr-shell">
            <div class="fr-hero">
                <div>
                    <div class="fr-hero-eyebrow"><i class="fa-solid fa-graduation-cap"></i> VSTEP Writing B1–B2 • Tổng ôn tập</div>
                    <h1 class="fr-hero-title">Luyện Tập Dịch Câu Tổng Hợp</h1>
                    <p class="fr-hero-sub">4 đề thực hành bám sát 7 chủ điểm ngữ pháp cốt lõi, tính giờ 20 phút và chấm tự động kết hợp AI.</p>
                </div>
                <div class="fr-hero-stat">
                    <div class="fr-hero-stat-num">${completedTests} / ${finalReviewTests.length}</div>
                    <div class="fr-hero-stat-lbl">Đề đã hoàn thành</div>
                </div>
            </div>

            <div class="fr-test-grid">${testCardsHtml}</div>

            ${mainBodyHtml}
        </div>
    `;

    if (isStarted) {
        updateReviewTimerDisplay(curTest.id);
        if (isSubmitted && lastRes && Array.isArray(lastRes.detailReports)) {
            curTest.questions.forEach((q, idx) => {
                const rep = lastRes.detailReports[idx];
                if (rep) {
                    renderReviewEvalCard(document.getElementById(`review-exp-${curTest.id}-${idx}`), rep.eval, q);
                }
            });
        }
    }
};
