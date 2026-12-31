// =========================================================================
// ==================== HỆ THỐNG TỰ LUYỆN TẬP (SELF PRACTICE) ====================
// =========================================================================

const selfPracticeTopics = [
    { id: 'components', chapter: 'Chương 1', title: '1. Thành phần câu cơ bản', icon: '🧱', desc: 'Luyện tập nhận diện Chủ ngữ (S), Động từ (V), Tân ngữ (O), Bổ ngữ (C), Trạng ngữ (A).' },
    { id: 'structures', chapter: 'Chương 1', title: '2. Cấu trúc câu cơ bản', icon: '📐', desc: 'Luyện tập 6 cấu trúc câu chuẩn VSTEP: S+V, S+V+O, S+V+C, S+V+O+O, S+V+O+C, There + be...' },
    { id: 'nouns', chapter: 'Chương 2', title: '3. Danh từ (Nouns)', icon: '📦', desc: 'Nhận biết đuôi danh từ, danh từ số ít/số nhiều, đếm được/không đếm được, cụm danh từ.' },
    { id: 'pronouns', chapter: 'Chương 2', title: '4. Đại từ (Pronouns)', icon: '👥', desc: 'Đại từ nhân xưng, tân ngữ, tính từ sở hữu, đại từ sở hữu, đại từ phản thân.' },
    { id: 'verbs', chapter: 'Chương 2', title: '5. Động từ (Verbs)', icon: '⚡', desc: 'Chia thì hiện tại, quá khứ, tương lai, to-be, động từ thường và động từ khiếm khuyết.' },
    { id: 'prepositions', chapter: 'Chương 2', title: '6. Giới từ (Prepositions)', icon: '📍', desc: 'Giới từ chỉ thời gian (in, on, at), nơi chốn, phương hướng và cụm giới từ đi kèm.' },
    { id: 'adjectives', chapter: 'Chương 2', title: '7. Tính từ (Adjectives)', icon: '🎨', desc: 'Vị trí tính từ, hậu tố tính từ, trật tự tính từ OSASCOMP, tính từ -ing/-ed.' },
    { id: 'adverbs', chapter: 'Chương 2', title: '8. Trạng từ (Adverbs)', icon: '🚀', desc: 'Trạng từ chỉ cách thức, tần suất, mức độ, nơi chốn, thời gian và vị trí trong câu.' },
    { id: 'conjunctions', chapter: 'Chương 2', title: '9. Từ nối (Conjunctions)', icon: '🔗', desc: 'Liên từ kết hợp (FANBOYS), liên từ phụ thuộc (Because, Although...), từ liên kết (However, Therefore...).' }
];

const selfPracticeData = {
    "components": [
        {
                "title": "Bài 1: Xác định Chủ ngữ (Subject)",
                "type": "mcq",
                "desc": "Chọn đáp án xác định đúng Chủ ngữ (Subject - S) trong mỗi câu dưới đây.",
                "questions": [
                        {
                                "q": "Xác định Chủ ngữ (Subject) trong câu sau: \"Taking regular exercise helps improve both physical and mental health.\"",
                                "options": [
                                        "helps improve",
                                        "Taking regular exercise",
                                        "both physical and mental health",
                                        "regular exercise helps"
                                ],
                                "a": 1,
                                "exp": "Cụm danh động từ (Gerund phrase) \"Taking regular exercise\" đứng đầu câu làm Chủ ngữ (S), điều khiển động từ số ít \"helps\"."
                        },
                        {
                                "q": "Xác định Chủ ngữ (Subject) trong câu sau: \"Online courses provided by international universities are becoming increasingly popular.\"",
                                "options": [
                                        "Online courses provided by international universities",
                                        "international universities",
                                        "are becoming",
                                        "increasingly popular"
                                ],
                                "a": 0,
                                "exp": "Chủ ngữ là cụm danh từ hoàn chỉnh kèm mệnh đề quan hệ rút gọn bị động: \"Online courses provided by international universities\"."
                        },
                        {
                                "q": "Xác định Chủ ngữ (Subject) trong câu sau: \"In recent years, renewable energy has played a vital role in protecting the environment.\"",
                                "options": [
                                        "In recent years",
                                        "has played",
                                        "renewable energy",
                                        "the environment"
                                ],
                                "a": 2,
                                "exp": "\"renewable energy\" (năng lượng tái tạo) là cụm danh từ làm Chủ ngữ. \"In recent years\" đứng đầu câu nhưng là Trạng ngữ chỉ thời gian (A)."
                        },
                        {
                                "q": "Xác định Chủ ngữ (Subject) trong câu sau: \"To master English communication skills requires continuous effort and practical application.\"",
                                "options": [
                                        "English communication skills",
                                        "continuous effort",
                                        "requires",
                                        "To master English communication skills"
                                ],
                                "a": 3,
                                "exp": "Cụm động từ nguyên mẫu có 'to' (To-infinitive phrase) \"To master English communication skills\" đóng vai trò là Chủ ngữ (S) của câu."
                        },
                        {
                                "q": "Xác định Chủ ngữ (Subject) trong câu sau: \"The rapid development of modern artificial intelligence has transformed global industries.\"",
                                "options": [
                                        "The rapid development of modern artificial intelligence",
                                        "modern artificial intelligence",
                                        "has transformed",
                                        "global industries"
                                ],
                                "a": 0,
                                "exp": "Cụm danh từ đầy đủ \"The rapid development of modern artificial intelligence\" (với danh từ trung tâm là \"development\") là Chủ ngữ của câu."
                        }
                ]
        },
        {
                "title": "Bài 2: Xác định Tân ngữ (Object)",
                "type": "mcq",
                "desc": "Chọn đáp án xác định đúng Tân ngữ (Object - O) chịu sự tác động của hành động trong câu.",
                "questions": [
                        {
                                "q": "Xác định Tân ngữ trực tiếp trong câu sau: \"All university students must submit their research papers before the official deadline.\"",
                                "options": [
                                        "All university students",
                                        "their research papers",
                                        "must submit",
                                        "before the official deadline"
                                ],
                                "a": 1,
                                "exp": "\"their research papers\" là Cụm danh từ đứng sau ngoại động từ \"submit\", tiếp nhận trực tiếp hành động nộp bài."
                        },
                        {
                                "q": "Xác định Tân ngữ trong câu sau: \"Modern smartphones have significantly changed our daily communication habits.\"",
                                "options": [
                                        "Modern smartphones",
                                        "significantly changed",
                                        "daily habits",
                                        "our daily communication habits"
                                ],
                                "a": 3,
                                "exp": "\"our daily communication habits\" là cụm danh từ làm Tân ngữ trực tiếp cho động từ \"have changed\". \"Significantly\" là trạng từ chỉ mức độ."
                        },
                        {
                                "q": "Xác định Tân ngữ trong câu sau: \"The evaluation committee will thoroughly review all submitted project proposals next week.\"",
                                "options": [
                                        "all submitted project proposals",
                                        "The evaluation committee",
                                        "will thoroughly review",
                                        "next week"
                                ],
                                "a": 0,
                                "exp": "\"all submitted project proposals\" là cụm Tân ngữ trực tiếp nhận tác động từ hành động \"review\". \"Next week\" là Trạng ngữ chỉ thời gian."
                        },
                        {
                                "q": "Xác định Tân ngữ trong câu sau: \"Young consumers should avoid excessive fast food and sugary beverages.\"",
                                "options": [
                                        "Young consumers",
                                        "should avoid",
                                        "excessive fast food and sugary beverages",
                                        "sugary beverages"
                                ],
                                "a": 2,
                                "exp": "Cụm danh từ ghép \"excessive fast food and sugary beverages\" làm Tân ngữ trực tiếp cho động từ \"avoid\"."
                        },
                        {
                                "q": "Xác định Tân ngữ trực tiếp trong câu sau: \"The local government constructed a modern community sports center last year.\"",
                                "options": [
                                        "The local government",
                                        "a modern community sports center",
                                        "constructed",
                                        "last year"
                                ],
                                "a": 1,
                                "exp": "\"a modern community sports center\" là Tân ngữ trực tiếp của ngoại động từ \"constructed\". \"Last year\" là Trạng ngữ thời gian."
                        }
                ]
        },
        {
                "title": "Bài 3: Phân biệt Tân ngữ (O) và Bổ ngữ (C)",
                "type": "mcq",
                "desc": "Xác định thành phần in đậm trong câu đóng vai trò là Tân ngữ (Object) hay Bổ ngữ (Complement).",
                "questions": [
                        {
                                "q": "Thành phần in đậm trong câu sau đóng vai trò là gì? \"After graduating with honors, Lan became <b>a dedicated English teacher</b>.\"",
                                "options": [
                                        "Tân ngữ trực tiếp (Direct Object)",
                                        "Bổ ngữ cho chủ ngữ (Subject Complement)",
                                        "Trạng ngữ chỉ cách thức (Adverbial)",
                                        "Tân ngữ gián tiếp (Indirect Object)"
                                ],
                                "a": 1,
                                "exp": "\"a dedicated English teacher\" đứng sau động từ liên kết (linking verb) \"became\" nhằm mô tả đặc điểm/nghề nghiệp của chủ ngữ Lan, nên là Bổ ngữ (C)."
                        },
                        {
                                "q": "Thành phần in đậm trong câu sau đóng vai trò là gì? \"The company decided to purchase <b>a sophisticated management software</b>.\"",
                                "options": [
                                        "Bổ ngữ cho chủ ngữ (Subject Complement)",
                                        "Trạng ngữ chỉ mục đích (Adverbial)",
                                        "Tân ngữ trực tiếp (Direct Object)",
                                        "Bổ ngữ cho tân ngữ (Object Complement)"
                                ],
                                "a": 2,
                                "exp": "\"a sophisticated management software\" chịu tác động trực tiếp từ ngoại động từ \"purchase\" (mua cái gì), không mô tả chủ ngữ, nên là Tân ngữ (O)."
                        },
                        {
                                "q": "Thành phần in đậm trong câu sau đóng vai trò là gì? \"During the winter storm, the weather turned <b>unusually severe and freezing</b>.\"",
                                "options": [
                                        "Bổ ngữ cho chủ ngữ (Subject Complement)",
                                        "Tân ngữ trực tiếp (Direct Object)",
                                        "Trạng ngữ chỉ thời gian (Adverbial)",
                                        "Tân ngữ gián tiếp (Indirect Object)"
                                ],
                                "a": 0,
                                "exp": "\"turned\" ở đây là động từ liên kết (linking verb mang nghĩa \"trở nên\"), và tính từ \"unusually severe and freezing\" là Bổ ngữ (C) bổ nghĩa cho chủ ngữ \"the weather\"."
                        },
                        {
                                "q": "Thành phần in đậm trong câu sau đóng vai trò là gì? \"The board of directors appointed Mr. David <b>the new chief executive officer</b>.\"",
                                "options": [
                                        "Tân ngữ gián tiếp (Indirect Object)",
                                        "Trạng ngữ nơi chốn (Adverbial)",
                                        "Bổ ngữ cho chủ ngữ (Subject Complement)",
                                        "Bổ ngữ cho tân ngữ (Object Complement)"
                                ],
                                "a": 3,
                                "exp": "\"the new chief executive officer\" bổ nghĩa cho tân ngữ \"Mr. David\" (chỉ rõ chức vụ mới của tân ngữ), do đó đây là Bổ ngữ cho tân ngữ (Object Complement - C trong cấu trúc S+V+O+C)."
                        },
                        {
                                "q": "Thành phần in đậm trong câu sau đóng vai trò là gì? \"The freshly baked traditional bread in that bakery always smells <b>incredibly delicious</b>.\"",
                                "options": [
                                        "Tân ngữ trực tiếp (Direct Object)",
                                        "Bổ ngữ cho chủ ngữ (Subject Complement)",
                                        "Trạng từ chỉ cách thức (Adverbial)",
                                        "Bổ ngữ cho tân ngữ (Object Complement)"
                                ],
                                "a": 1,
                                "exp": "\"smells\" là động từ chỉ tri giác/giác quan (linking verb), theo sau là cụm tính từ \"incredibly delicious\" đóng vai trò là Bổ ngữ (C) cho chủ ngữ bánh mì."
                        }
                ]
        },
        {
                "title": "Bài 4: Nhận diện Trạng ngữ (Adverbial)",
                "type": "mcq",
                "desc": "Chọn thành phần đóng vai trò Trạng ngữ (Adverbial - A) chỉ thời gian, nơi chốn, nguyên nhân hoặc cách thức.",
                "questions": [
                        {
                                "q": "Xác định Trạng ngữ trong câu sau: \"Our sales team will meet the European clients at the head office tomorrow.\"",
                                "options": [
                                        "Our sales team",
                                        "the European clients",
                                        "will meet",
                                        "at the head office tomorrow"
                                ],
                                "a": 3,
                                "exp": "\"at the head office tomorrow\" là cụm Trạng ngữ kép chỉ nơi chốn (at the head office) và thời gian (tomorrow)."
                        },
                        {
                                "q": "Xác định Trạng ngữ chỉ cách thức trong câu sau: \"The university students listened to the keynote speaker's presentation attentively.\"",
                                "options": [
                                        "attentively",
                                        "The university students",
                                        "listened to",
                                        "the keynote speaker's presentation"
                                ],
                                "a": 0,
                                "exp": "Trạng từ \"attentively\" (chăm chú) bổ nghĩa cho động từ \"listened to\", đóng vai trò Trạng ngữ chỉ cách thức (Adverbial of manner)."
                        },
                        {
                                "q": "Xác định Trạng ngữ chỉ nguyên nhân trong câu sau: \"Due to unprecedented heavy floods, several international flights were temporarily suspended.\"",
                                "options": [
                                        "several international flights",
                                        "Due to unprecedented heavy floods",
                                        "were temporarily suspended",
                                        "heavy floods were suspended"
                                ],
                                "a": 1,
                                "exp": "\"Due to unprecedented heavy floods\" (Do lũ lụt nghiêm trọng chưa từng có) là cụm Trạng ngữ chỉ nguyên nhân đứng ở đầu câu."
                        },
                        {
                                "q": "Xác định Trạng ngữ chỉ thời gian trong câu sau: \"Most office employees participate in professional training workshops on Friday afternoons.\"",
                                "options": [
                                        "Most office employees",
                                        "professional training workshops",
                                        "on Friday afternoons",
                                        "participate in"
                                ],
                                "a": 2,
                                "exp": "\"on Friday afternoons\" (vào các chiều thứ Sáu) là cụm giới từ đóng vai trò Trạng ngữ chỉ thời gian (Adverbial of time)."
                        },
                        {
                                "q": "Xác định Trạng ngữ trong câu sau: \"The engineering team worked diligently around the clock to finish the infrastructure project.\"",
                                "options": [
                                        "The engineering team",
                                        "the infrastructure project",
                                        "diligently around the clock",
                                        "finish the project"
                                ],
                                "a": 2,
                                "exp": "\"diligently around the clock\" (một cách siêng năng suốt ngày đêm) là thành phần Trạng ngữ chỉ cách thức và thời gian của câu."
                        }
                ]
        },
        {
                "title": "Bài 5: Phân tích đầy đủ cấu trúc câu S-V-O-C-A",
                "type": "mcq",
                "desc": "Phân tích và xác định mô hình cấu trúc ngữ pháp đầy đủ (S, V, O, C, A) của câu.",
                "questions": [
                        {
                                "q": "Phân tích cấu trúc của câu sau: \"The municipal council appointed Mr. Harrison committee chairman yesterday.\"",
                                "options": [
                                        "S - V - O - A",
                                        "S - V - O - C - A",
                                        "S - V - O - O - A",
                                        "S - V - C - A"
                                ],
                                "a": 1,
                                "exp": "The municipal council (S) + appointed (V) + Mr. Harrison (O) + committee chairman (C - bổ ngữ cho tân ngữ) + yesterday (A - trạng ngữ)."
                        },
                        {
                                "q": "Phân tích cấu trúc của câu sau: \"The university awarded high-achieving graduates special scholarships at the graduation ceremony.\"",
                                "options": [
                                        "S - V - O - O - A",
                                        "S - V - O - C - A",
                                        "S - V - O - A - A",
                                        "S - V - C - O - A"
                                ],
                                "a": 0,
                                "exp": "The university (S) + awarded (V) + high-achieving graduates (O gián tiếp - người nhận) + special scholarships (O trực tiếp - vật được trao) + at the graduation ceremony (A)."
                        },
                        {
                                "q": "Phân tích cấu trúc của câu sau: \"The tired passengers were sleeping peacefully in the waiting lounge.\"",
                                "options": [
                                        "S - V - O - A",
                                        "S - V - C - A",
                                        "S - V - A - A",
                                        "S - V - O - C"
                                ],
                                "a": 2,
                                "exp": "The tired passengers (S) + were sleeping (V - nội động từ) + peacefully (A - trạng ngữ cách thức) + in the waiting lounge (A - trạng ngữ nơi chốn)."
                        },
                        {
                                "q": "Phân tích cấu trúc của câu sau: \"The unexpected promotion made the young architect extremely confident.\"",
                                "options": [
                                        "S - V - O - O",
                                        "S - V - O - A",
                                        "S - V - C - A",
                                        "S - V - O - C"
                                ],
                                "a": 3,
                                "exp": "The unexpected promotion (S) + made (V) + the young architect (O) + extremely confident (C - bổ ngữ tính từ mô tả tân ngữ architect)."
                        },
                        {
                                "q": "Phân tích cấu trúc của câu sau: \"Ms. Helena became an inspiring creative director after years of dedication.\"",
                                "options": [
                                        "S - V - C - A",
                                        "S - V - O - A",
                                        "S - V - O - C",
                                        "S - V - A - A"
                                ],
                                "a": 0,
                                "exp": "Ms. Helena (S) + became (V - linking verb) + an inspiring creative director (C - bổ ngữ cho chủ ngữ Helena) + after years of dedication (A - trạng ngữ thời gian)."
                        }
                ]
        }
],
    "structures": [
        {
                "title": "Bài 1: Xác định cấu trúc câu S + V + O",
                "type": "mcq",
                "desc": "Nhận diện câu và thành phần thuộc cấu trúc Dạng 1: S + V + O (Chủ ngữ + Ngoại động từ + Tân ngữ trực tiếp).",
                "questions": [
                        {
                                "q": "Câu nào dưới đây thuộc cấu trúc S + V + O?",
                                "options": [
                                        "The morning sun rose slowly over the horizon.",
                                        "International volunteers planted thousands of trees in the forest.",
                                        "The old building looks very mysterious at night.",
                                        "The children were sleeping soundly in their bedrooms."
                                ],
                                "a": 1,
                                "exp": "International volunteers (S) + planted (V) + thousands of trees (O) + in the forest (A). Các câu khác: A và D là S+V+A, C là S+V+C."
                        },
                        {
                                "q": "Trong câu \"Modern technology enhances educational opportunities worldwide.\", thành phần \"educational opportunities\" đóng vai trò là:",
                                "options": [
                                        "Chủ ngữ (Subject)",
                                        "Bổ ngữ cho chủ ngữ (Subject Complement)",
                                        "Tân ngữ trực tiếp (Direct Object)",
                                        "Trạng ngữ chỉ nơi chốn (Adverbial)"
                                ],
                                "a": 2,
                                "exp": "\"educational opportunities\" là Tân ngữ trực tiếp chịu tác động từ ngoại động từ \"enhances\". Cấu trúc: S + V + O + A."
                        },
                        {
                                "q": "Xác định mô hình cấu trúc của câu sau: \"Leading scientists have published breakthrough findings on climate change.\"",
                                "options": [
                                        "S + V + O",
                                        "S + V + C",
                                        "S + V",
                                        "S + V + O + C"
                                ],
                                "a": 0,
                                "exp": "Leading scientists (S) + have published (V) + breakthrough findings on climate change (O - cụm tân ngữ hoàn chỉnh)."
                        },
                        {
                                "q": "Câu nào dưới đây KHÔNG thuộc cấu trúc S + V + O?",
                                "options": [
                                        "The company developed an innovative mobile application.",
                                        "Experienced farmers harvested golden wheat fields.",
                                        "Many rare migratory birds arrived during the winter season.",
                                        "The environmental organization organized clean-up campaigns."
                                ],
                                "a": 2,
                                "exp": "Câu C có \"arrived\" là nội động từ (không có tân ngữ), cấu trúc là S + V + A (\"during the winter season\" là trạng ngữ). Các câu A, B, D đều có Tân ngữ trực tiếp."
                        },
                        {
                                "q": "Xác định cấu trúc của câu: \"Local authorities strictly protect endangered wildlife reserves.\"",
                                "options": [
                                        "S + V + C",
                                        "S + V + O + C",
                                        "S + V + O",
                                        "S + V + A"
                                ],
                                "a": 2,
                                "exp": "Local authorities (S) + strictly protect (V - kèm trạng từ strictly) + endangered wildlife reserves (O). Đây là cấu trúc chuẩn S + V + O."
                        }
                ]
        },
        {
                "title": "Bài 2: Xác định cấu trúc câu S + V + C",
                "type": "mcq",
                "desc": "Nhận diện cấu trúc Dạng 2: S + V + C với Động từ liên kết (Linking verbs: be, become, remain, seem, look, feel, taste, sound...).",
                "questions": [
                        {
                                "q": "Câu nào dưới đây thuộc cấu trúc S + V + C (Chủ ngữ + Động từ liên kết + Bổ ngữ)?",
                                "options": [
                                        "The team completed the quarterly report on time.",
                                        "Frequent physical exercise keeps your body healthy.",
                                        "The sudden weather change remained completely unpredictable.",
                                        "The manager sent an important email to all employees."
                                ],
                                "a": 2,
                                "exp": "The sudden weather change (S) + remained (V - linking verb) + completely unpredictable (C - bổ ngữ tính từ)."
                        },
                        {
                                "q": "Trong câu \"The freshly brewed herbal tea smells delightfully fragrant.\", cụm từ \"delightfully fragrant\" đóng vai trò là:",
                                "options": [
                                        "Tân ngữ trực tiếp (Direct Object)",
                                        "Bổ ngữ cho chủ ngữ (Subject Complement)",
                                        "Trạng ngữ chỉ thể cách (Adverbial)",
                                        "Tân ngữ gián tiếp (Indirect Object)"
                                ],
                                "a": 1,
                                "exp": "\"smells\" là động từ tri giác (linking verb), theo sau là cụm tính từ \"delightfully fragrant\" làm Bổ ngữ cho chủ ngữ (Subject Complement)."
                        },
                        {
                                "q": "Xác định cấu trúc của câu sau: \"Online collaborative platforms have become essential tools for remote workers.\"",
                                "options": [
                                        "S + V + C",
                                        "S + V + O",
                                        "S + V + O + C",
                                        "S + V + A"
                                ],
                                "a": 0,
                                "exp": "Online collaborative platforms (S) + have become (V - linking verb) + essential tools for remote workers (C - cụm danh từ làm bổ ngữ cho S)."
                        },
                        {
                                "q": "Câu nào dưới đây sử dụng Động từ liên kết (Linking verb) nối với Bổ ngữ?",
                                "options": [
                                        "The professor explained the complicated concept clearly.",
                                        "The international conference proved extremely productive.",
                                        "The students took thorough notes during the seminar.",
                                        "The organization published an annual financial review."
                                ],
                                "a": 1,
                                "exp": "\"proved\" trong câu này là linking verb mang nghĩa \"tỏ ra / chứng minh là\", theo sau là cụm tính từ \"extremely productive\" (Bổ ngữ). Các câu khác dùng ngoại động từ kèm tân ngữ."
                        },
                        {
                                "q": "Xác định cấu trúc của câu: \"The candidate's extensive portfolio seemed very impressive to the interviewers.\"",
                                "options": [
                                        "S + V + O",
                                        "S + V + O + C",
                                        "S + V + O + A",
                                        "S + V + C + A"
                                ],
                                "a": 3,
                                "exp": "The candidate's extensive portfolio (S) + seemed (V liên kết) + very impressive (C - bổ ngữ tính từ) + to the interviewers (A - trạng ngữ)."
                        }
                ]
        },
        {
                "title": "Bài 3: Xác định cấu trúc câu S + V (Nội động từ)",
                "type": "mcq",
                "desc": "Xác định cấu trúc Dạng 3: S + V (Chủ ngữ + Nội động từ - Intransitive Verb, hành động tự thân không cần tân ngữ).",
                "questions": [
                        {
                                "q": "Câu nào dưới đây sử dụng Nội động từ (Intransitive Verb) và thuộc cấu trúc cơ bản S + V?",
                                "options": [
                                        "Severe natural disasters frequently happen in coastal regions.",
                                        "The university provides modern facilities for students.",
                                        "The director approved the annual project budget.",
                                        "They painted the laboratory walls bright white."
                                ],
                                "a": 0,
                                "exp": "Severe natural disasters (S) + frequently happen (V - nội động từ không nhận tân ngữ) + in coastal regions (A - trạng ngữ nơi chốn)."
                        },
                        {
                                "q": "Xác định cấu trúc của câu: \"Global sea levels are steadily rising.\"",
                                "options": [
                                        "S + V + O",
                                        "S + V",
                                        "S + V + C",
                                        "S + V + O + C"
                                ],
                                "a": 1,
                                "exp": "Global sea levels (S) + are steadily rising (V - nội động từ \"rise\" kèm trạng từ \"steadily\"). Câu không có tân ngữ, thuộc cấu trúc S + V."
                        },
                        {
                                "q": "Câu nào dưới đây chứa Nội động từ (không cần Tân ngữ theo sau để tạo thành câu hoàn chỉnh)?",
                                "options": [
                                        "The research team discovered a new chemical element.",
                                        "Experienced doctors examined the patients carefully.",
                                        "The exhausted marathon runners rested near the finish line.",
                                        "The publishing house launched a bestselling novel."
                                ],
                                "a": 2,
                                "exp": "\"rested\" (nghỉ ngơi) là nội động từ diễn tả hành động tự thân, theo sau là cụm trạng ngữ nơi chốn \"near the finish line\"."
                        },
                        {
                                "q": "Xác định cấu trúc của câu: \"The historic old clock suddenly stopped.\"",
                                "options": [
                                        "S + V + C",
                                        "S + V + O",
                                        "S + V",
                                        "S + V + A"
                                ],
                                "a": 2,
                                "exp": "The historic old clock (S) + suddenly stopped (V - nội động từ dừng lại). Không có tân ngữ hay bổ ngữ, mô hình cốt lõi là S + V."
                        },
                        {
                                "q": "Trong câu \"Heavy autumn rain was falling through the night.\", động từ \"was falling\" là:",
                                "options": [
                                        "Ngoại động từ nhận tân ngữ trực tiếp",
                                        "Động từ liên kết nối chủ ngữ với bổ ngữ",
                                        "Trợ động từ không mang nghĩa",
                                        "Nội động từ trong cấu trúc S + V (kèm Trạng ngữ)"
                                ],
                                "a": 3,
                                "exp": "\"fall\" (rơi) là nội động từ diễn tả hành động tự thân không nhận tân ngữ, đi kèm cụm trạng ngữ thời gian \"through the night\" (S + V + A)."
                        }
                ]
        },
        {
                "title": "Bài 4: Xác định cấu trúc câu S + V + O + Adv",
                "type": "mcq",
                "desc": "Nhận diện cấu trúc Dạng 4: S + V + O + Adv (Tân ngữ kết hợp với Trạng ngữ chỉ cách thức, thời gian, nơi chốn).",
                "questions": [
                        {
                                "q": "Câu nào dưới đây có cấu trúc chuẩn S + V + O + Adv (Trạng ngữ)?",
                                "options": [
                                        "The experienced pilot landed the commercial airplane smoothly.",
                                        "The ambitious candidate became a respected member of parliament.",
                                        "The new smartphone seems remarkably durable.",
                                        "The president awarded the courageous firefighter a gold medal."
                                ],
                                "a": 0,
                                "exp": "The experienced pilot (S) + landed (V) + the commercial airplane (O) + smoothly (Adv - trạng ngữ cách thức)."
                        },
                        {
                                "q": "Trong câu \"Environmental activists gathered plastic waste on the public beach yesterday.\", thành phần \"on the public beach yesterday\" là:",
                                "options": [
                                        "Bổ ngữ cho tân ngữ (Object Complement)",
                                        "Tân ngữ gián tiếp (Indirect Object)",
                                        "Trạng ngữ chỉ nơi chốn và thời gian (Adverbial)",
                                        "Bổ ngữ cho chủ ngữ (Subject Complement)"
                                ],
                                "a": 2,
                                "exp": "\"on the public beach\" (nơi chốn) và \"yesterday\" (thời gian) là các cụm Trạng ngữ (Adv/A) bổ sung bối cảnh cho hành động gom rác."
                        },
                        {
                                "q": "Xác định cấu trúc ngữ pháp của câu: \"The diligent students solved the complex mathematics problem with ease.\"",
                                "options": [
                                        "S + V + O + C",
                                        "S + V + O + Adv",
                                        "S + V + O + O",
                                        "S + V + C + Adv"
                                ],
                                "a": 1,
                                "exp": "The diligent students (S) + solved (V) + the complex mathematics problem (O) + with ease (Adv - trạng ngữ chỉ cách thức = easily)."
                        },
                        {
                                "q": "Trong câu \"The company launched its flagship product in major cities last month.\", cấu trúc của câu là:",
                                "options": [
                                        "S + V + C + Adv",
                                        "S + V + O + C",
                                        "S + V + O + O",
                                        "S + V + O + Adv"
                                ],
                                "a": 3,
                                "exp": "The company (S) + launched (V) + its flagship product (O) + in major cities last month (Adv - cụm trạng ngữ nơi chốn & thời gian)."
                        },
                        {
                                "q": "Câu nào dưới đây KHÔNG thuộc cấu trúc S + V + O + Adv?",
                                "options": [
                                        "The strict editor revised the entire manuscript meticulously.",
                                        "The chef prepared a wonderful dinner for the guests.",
                                        "The sudden heavy thunderstorm made the outdoor wedding chaotic.",
                                        "The technician repaired the broken air conditioner in the morning."
                                ],
                                "a": 2,
                                "exp": "Câu C thuộc cấu trúc S + V + O + C: The sudden heavy thunderstorm (S) + made (V) + the outdoor wedding (O) + chaotic (C - bổ ngữ tính từ). Các câu A, B, D đều là S + V + O + Adv."
                        }
                ]
        },
        {
                "title": "Bài 5: Phân biệt cấu trúc S + V + O + C và S + V + O1 + O2",
                "type": "mcq",
                "desc": "Phân biệt Dạng 5: S + V + O + C (Bổ ngữ cho tân ngữ) và Dạng 6: S + V + O1 + O2 (Động từ trao tặng kèm 2 tân ngữ: Gián tiếp & Trực tiếp).",
                "questions": [
                        {
                                "q": "Câu nào dưới đây có cấu trúc S + V + O + C (Bổ ngữ cho tân ngữ)?",
                                "options": [
                                        "The generous sponsor offered the university a substantial grant.",
                                        "The research findings proved the original hypothesis completely false.",
                                        "The international airline sent all affected passengers apology letters.",
                                        "The manager handed the newly hired employee the office key."
                                ],
                                "a": 1,
                                "exp": "The research findings (S) + proved (V) + the original hypothesis (O) + completely false (C - bổ ngữ tính từ mô tả tính chất của tân ngữ hypothesis). Các câu A, C, D đều có 2 tân ngữ (S + V + O1 + O2)."
                        },
                        {
                                "q": "Câu nào dưới đây có cấu trúc S + V + O1 + O2 (2 Tân ngữ: Tân ngữ gián tiếp chỉ người + Tân ngữ trực tiếp chỉ vật)?",
                                "options": [
                                        "The demanding clients considered the project proposal unacceptable.",
                                        "The modern renovation made the old apartment remarkably spacious.",
                                        "The senior supervisor assigned the talented intern a challenging task.",
                                        "The company board elected Ms. Watson the executive chairwoman."
                                ],
                                "a": 2,
                                "exp": "The senior supervisor (S) + assigned (V) + the talented intern (O1 gián tiếp) + a challenging task (O2 trực tiếp). Các câu A, B, D đều là S + V + O + C."
                        },
                        {
                                "q": "Trong câu \"The committee declared the annual charity campaign a resounding success.\", cụm từ \"a resounding success\" đóng vai trò là:",
                                "options": [
                                        "Tân ngữ gián tiếp (Indirect Object)",
                                        "Bổ ngữ cho tân ngữ (Object Complement)",
                                        "Trạng ngữ chỉ cách thức (Adverbial)",
                                        "Bổ ngữ cho chủ ngữ (Subject Complement)"
                                ],
                                "a": 1,
                                "exp": "\"a resounding success\" (thành công vang dội) là cụm danh từ làm Bổ ngữ cho tân ngữ \"the annual charity campaign\" sau động từ \"declared\"."
                        },
                        {
                                "q": "Xác định cấu trúc của câu sau: \"The foreign professor gave the outstanding student helpful advice on writing essays.\"",
                                "options": [
                                        "S + V + O1 + O2",
                                        "S + V + O + C",
                                        "S + V + O + Adv",
                                        "S + V + C + Adv"
                                ],
                                "a": 0,
                                "exp": "The foreign professor (S) + gave (V) + the outstanding student (O1 gián tiếp) + helpful advice on writing essays (O2 trực tiếp)."
                        },
                        {
                                "q": "Xác định cấu trúc của câu sau: \"Long-term stress and poor sleep can make individuals irritable and anxious.\"",
                                "options": [
                                        "S + V + O1 + O2",
                                        "S + V + O + Adv",
                                        "S + V + C + Adv",
                                        "S + V + O + C"
                                ],
                                "a": 3,
                                "exp": "Long-term stress and poor sleep (S) + can make (V) + individuals (O) + irritable and anxious (C - cặp tính từ làm bổ ngữ cho tân ngữ individuals)."
                        }
                ]
        }
],
    "nouns": [
        {
            "title": "Bài 1: Nhận biết Danh từ qua Hậu tố (Suffixes)",
            "type": "mcq",
            "desc": "Chọn từ là Danh từ trong các nhóm từ dưới đây.",
            "questions": [
                {
                    "q": "Từ nào dưới đây là Danh từ?",
                    "options": [
                        "develop",
                        "development",
                        "developing",
                        "developed"
                    ],
                    "a": 1,
                    "exp": "Đuôi -ment là hậu tố tạo danh từ (development = sự phát triển)."
                },
                {
                    "q": "Từ nào dưới đây là Danh từ?",
                    "options": [
                        "significant",
                        "significantly",
                        "significance",
                        "signify"
                    ],
                    "a": 2,
                    "exp": "Đuôi -ance là hậu tố tạo danh từ (significance = tầm quan trọng)."
                },
                {
                    "q": "Từ nào dưới đây là Danh từ?",
                    "options": [
                        "pollution",
                        "pollute",
                        "polluted",
                        "polluting"
                    ],
                    "a": 0,
                    "exp": "Đuôi -tion là hậu tố tạo danh từ (pollution = sự ô nhiễm)."
                },
                {
                    "q": "Từ nào dưới đây là Danh từ?",
                    "options": [
                        "responsible",
                        "responsibility",
                        "responsibly",
                        "respond"
                    ],
                    "a": 1,
                    "exp": "Đuôi -ity là hậu tố tạo danh từ (responsibility = trách nhiệm)."
                },
                {
                    "q": "Từ nào dưới đây là Danh từ?",
                    "options": [
                        "happy",
                        "happily",
                        "happiness",
                        "happening"
                    ],
                    "a": 2,
                    "exp": "Đuôi -ness là hậu tố tạo danh từ (happiness = niềm hạnh phúc)."
                }
            ]
        },
        {
            "title": "Bài 2: Danh từ đếm được và Danh từ không đếm được",
            "type": "mcq",
            "desc": "Chọn câu sử dụng đúng lượng từ cho Danh từ.",
            "questions": [
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "I need many informations about the course.",
                        "I need much information about the course.",
                        "I need an information about the course.",
                        "I need many information about the course."
                    ],
                    "a": 1,
                    "exp": "'information' là danh từ không đếm được, dùng với 'much' và không thêm 's'."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "She gave me some useful advice.",
                        "She gave me some useful advices.",
                        "She gave me an advice.",
                        "She gave me many advices."
                    ],
                    "a": 0,
                    "exp": "'advice' là danh từ không đếm được, không thêm 's'."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "He does not have many experience in this field.",
                        "He does not have much experience in this field.",
                        "He does not have an experience in this field.",
                        "He does not have experiences in this field."
                    ],
                    "a": 1,
                    "exp": "'experience' (kinh nghiệm) là danh từ không đếm được, dùng với 'much'."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "They bought some new furnitures for the house.",
                        "They bought some new furniture for the house.",
                        "They bought a new furniture for the house.",
                        "They bought many furnitures for the house."
                    ],
                    "a": 1,
                    "exp": "'furniture' là danh từ không đếm được, không có dạng số nhiều 'furnitures'."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "We need a lot of luggage for the trip.",
                        "We need a lot of luggages for the trip.",
                        "We need many luggages for the trip.",
                        "We need an luggage for the trip."
                    ],
                    "a": 0,
                    "exp": "'luggage' là danh từ không đếm được."
                }
            ]
        },
        {
            "title": "Bài 3: Thành lập Cụm danh từ (Noun Phrases)",
            "type": "trans",
            "desc": "Dịch các Cụm danh từ hoàn chỉnh chuẩn VSTEP.",
            "questions": [
                {
                    "q": "Một nguồn thông tin đáng tin cậy",
                    "a": [
                        "A reliable source of information.",
                        "A trustworthy source of information."
                    ],
                    "hint": "source (nguồn), information (thông tin), reliable / trustworthy (đáng tin cậy)."
                },
                {
                    "q": "Các phương tiện giao thông công cộng hiện đại",
                    "a": [
                        "Modern public transport vehicles.",
                        "Modern public transportation systems.",
                        "Modern public means of transport."
                    ],
                    "hint": "modern (hiện đại), public transport (giao thông công cộng), vehicle (phương tiện)."
                },
                {
                    "q": "Cơ hội việc làm tốt cho sinh viên tốt nghiệp",
                    "a": [
                        "Good job opportunities for graduates.",
                        "Great employment opportunities for graduates."
                    ],
                    "hint": "opportunity (cơ hội), job / employment (việc làm), graduate (sinh viên tốt nghiệp)."
                },
                {
                    "q": "Sự ô nhiễm môi trường nghiêm trọng",
                    "a": [
                        "Serious environmental pollution.",
                        "Severe environmental pollution."
                    ],
                    "hint": "serious / severe (nghiêm trọng), environment (môi trường), pollution (sự ô nhiễm)."
                },
                {
                    "q": "Các hoạt động ngoại khóa bổ ích",
                    "a": [
                        "Useful extracurricular activities.",
                        "Beneficial extracurricular activities."
                    ],
                    "hint": "extracurricular (ngoại khóa), activity (hoạt động), useful / beneficial (bổ ích)."
                }
            ]
        },
        {
            "title": "Bài 4: Sửa lỗi sai về Danh từ",
            "type": "mcq",
            "desc": "Tìm từ bị dùng sai trong câu.",
            "questions": [
                {
                    "q": "The <u>pollute</u> of water causes severe <u>damage</u> to marine <u>life</u> in this <u>area</u>.",
                    "options": [
                        "pollute",
                        "damage",
                        "life",
                        "area"
                    ],
                    "a": 0,
                    "exp": "Sau 'The' và trước 'of' phải là Danh từ 'pollution' thay vì động từ 'pollute'."
                },
                {
                    "q": "He gave me a lot of useful <u>advices</u> about <u>career</u> <u>orientation</u> last <u>week</u>.",
                    "options": [
                        "advices",
                        "career",
                        "orientation",
                        "week"
                    ],
                    "a": 0,
                    "exp": "'advice' là danh từ không đếm được, không thêm 's'."
                },
                {
                    "q": "The <u>important</u> of <u>education</u> cannot be <u>denied</u> in modern <u>society</u>.",
                    "options": [
                        "important",
                        "education",
                        "denied",
                        "society"
                    ],
                    "a": 0,
                    "exp": "Làm chủ ngữ phải dùng danh từ 'importance' thay vì tính từ 'important'."
                },
                {
                    "q": "Many <u>child</u> in the village <u>walk</u> to school <u>every</u> <u>morning</u>.",
                    "options": [
                        "child",
                        "walk",
                        "every",
                        "morning"
                    ],
                    "a": 0,
                    "exp": "Sau 'Many' phải dùng danh từ số nhiều 'children'."
                },
                {
                    "q": "She bought two <u>loafs</u> of <u>bread</u> and some <u>milk</u> at the <u>supermarket</u>.",
                    "options": [
                        "loafs",
                        "bread",
                        "milk",
                        "supermarket"
                    ],
                    "a": 0,
                    "exp": "Dạng số nhiều của 'loaf' là 'loaves'."
                }
            ]
        },
        {
            "title": "Bài 5: Dịch câu áp dụng Danh từ và Cụm danh từ",
            "type": "trans",
            "desc": "Dịch câu hoàn chỉnh sang tiếng Anh.",
            "questions": [
                {
                    "q": "Sự ô nhiễm không khí ảnh hưởng nghiêm trọng đến sức khỏe con người.",
                    "a": [
                        "Air pollution seriously affects human health.",
                        "Air pollution has a serious impact on human health."
                    ],
                    "hint": "air pollution (ô nhiễm không khí), affect (ảnh hưởng), seriously (nghiêm trọng), human health (sức khỏe con người)."
                },
                {
                    "q": "Việc đọc sách mang lại nhiều kiến thức bổ ích cho chúng ta.",
                    "a": [
                        "Reading books brings us a lot of useful knowledge.",
                        "Reading books provides us with much useful knowledge."
                    ],
                    "hint": "read (đọc), bring (mang lại), useful (bổ ích), knowledge (kiến thức)."
                },
                {
                    "q": "Chính phủ đang tìm kiếm các giải pháp hiệu quả cho vấn đề giao thông.",
                    "a": [
                        "The government is looking for effective solutions to traffic problems.",
                        "The government is searching for effective solutions to traffic issues."
                    ],
                    "hint": "government (chính phủ), look for (tìm kiếm), effective (hiệu quả), solution (giải pháp), traffic problem (vấn đề giao thông)."
                },
                {
                    "q": "Các trang mạng xã hội mang lại cả lợi ích và tác hại.",
                    "a": [
                        "Social networking sites bring both benefits and drawbacks.",
                        "Social media platforms bring both advantages and disadvantages."
                    ],
                    "hint": "social media / social networking site (mạng xã hội), benefit / advantage (lợi ích), drawback / disadvantage (tác hại)."
                },
                {
                    "q": "Sự tự tin là chìa khóa dẫn đến thành công trong công việc.",
                    "a": [
                        "Confidence is the key to success at work.",
                        "Self-confidence is the key to success in work."
                    ],
                    "hint": "confidence / self-confidence (sự tự tin), key (chìa khóa), success (thành công), at work (trong công việc)."
                }
            ]
        }
    ],
    "pronouns": [
        {
            "title": "Bài 1: Đại từ nhân xưng & Tân ngữ",
            "type": "mcq",
            "desc": "Chọn đại từ đúng để điền vào chỗ trống.",
            "questions": [
                {
                    "q": "The manager invited my colleagues and _____ to the annual conference.",
                    "options": [
                        "I",
                        "me",
                        "myself",
                        "mine"
                    ],
                    "a": 1,
                    "exp": "Đứng sau ngoại động từ 'invited' làm tân ngữ nên dùng 'me'."
                },
                {
                    "q": "_____ who work hard will achieve great results.",
                    "options": [
                        "Them",
                        "They",
                        "Those",
                        "Their"
                    ],
                    "a": 2,
                    "exp": "'Those who' là cấu trúc chỉ những người mà..."
                },
                {
                    "q": "My parents bought a new laptop and gave _____ to my younger sister.",
                    "options": [
                        "it",
                        "them",
                        "its",
                        "her"
                    ],
                    "a": 0,
                    "exp": "'it' thay thế cho danh từ số ít 'a new laptop'."
                },
                {
                    "q": "Between you and _____, this project requires much more effort.",
                    "options": [
                        "I",
                        "me",
                        "my",
                        "mine"
                    ],
                    "a": 1,
                    "exp": "Sau giới từ 'Between' dùng đại từ tân ngữ 'me'."
                },
                {
                    "q": "The teacher praised John and _____ for our excellent presentation.",
                    "options": [
                        "me",
                        "I",
                        "we",
                        "us"
                    ],
                    "a": 0,
                    "exp": "Đứng sau động từ 'praised' làm tân ngữ dùng 'me'."
                }
            ]
        },
        {
            "title": "Bài 2: Tính từ sở hữu và Đại từ sở hữu",
            "type": "mcq",
            "desc": "Phân biệt Tính từ sở hữu (my, your, their...) và Đại từ sở hữu (mine, yours, theirs...).",
            "questions": [
                {
                    "q": "This essay is well-written, but _____ has more creative ideas.",
                    "options": [
                        "your",
                        "yours",
                        "you",
                        "yourself"
                    ],
                    "a": 1,
                    "exp": "'yours' = your essay (đại từ sở hữu làm chủ ngữ)."
                },
                {
                    "q": "Their school is very large, while _____ is quite small.",
                    "options": [
                        "our",
                        "ours",
                        "we",
                        "us"
                    ],
                    "a": 1,
                    "exp": "'ours' = our school (đại từ sở hữu thay thế)."
                },
                {
                    "q": "She forgot _____ notebook at home this morning.",
                    "options": [
                        "her",
                        "hers",
                        "herself",
                        "she"
                    ],
                    "a": 0,
                    "exp": "Đứng trước danh từ 'notebook' dùng tính từ sở hữu 'her'."
                },
                {
                    "q": "Is this car _____ or does it belong to Mr. David?",
                    "options": [
                        "your",
                        "yours",
                        "you",
                        "yourself"
                    ],
                    "a": 1,
                    "exp": "Dùng đại từ sở hữu 'yours' đứng một mình làm bổ ngữ."
                },
                {
                    "q": "The company has updated _____ privacy policy recently.",
                    "options": [
                        "it's",
                        "its",
                        "their",
                        "theirs"
                    ],
                    "a": 1,
                    "exp": "'its' là tính từ sở hữu của 'The company' (danh từ số ít)."
                }
            ]
        },
        {
            "title": "Bài 3: Đại từ phản thân (Reflexive Pronouns)",
            "type": "mcq",
            "desc": "Chọn đại từ phản thân phù hợp.",
            "questions": [
                {
                    "q": "Students should learn how to solve difficult problems by _____.",
                    "options": [
                        "them",
                        "their",
                        "themselves",
                        "theirs"
                    ],
                    "a": 2,
                    "exp": "'by themselves' = tự mình làm."
                },
                {
                    "q": "She prepared the presentation all by _____.",
                    "options": [
                        "her",
                        "herself",
                        "hers",
                        "she"
                    ],
                    "a": 1,
                    "exp": "'by herself' = tự bản thân cô ấy làm."
                },
                {
                    "q": "We should protect _____ from the cold weather.",
                    "options": [
                        "us",
                        "our",
                        "ourselves",
                        "ours"
                    ],
                    "a": 2,
                    "exp": "Chủ ngữ là 'We', tân ngữ cùng đối tượng nên dùng 'ourselves'."
                },
                {
                    "q": "He looked at _____ in the mirror and smiled.",
                    "options": [
                        "him",
                        "himself",
                        "his",
                        "he"
                    ],
                    "a": 1,
                    "exp": "'himself' phản chiếu chủ ngữ 'He'."
                },
                {
                    "q": "The machine will shut _____ down if it gets too hot.",
                    "options": [
                        "it",
                        "itself",
                        "its",
                        "himself"
                    ],
                    "a": 1,
                    "exp": "'The machine' tương ứng với đại từ phản thân 'itself'."
                }
            ]
        },
        {
            "title": "Bài 4: Đại từ bất định (Indefinite Pronouns)",
            "type": "mcq",
            "desc": "Lựa chọn đại từ bất định đúng ngữ pháp.",
            "questions": [
                {
                    "q": "_____ in the classroom was listening attentively to the teacher.",
                    "options": [
                        "Everyone",
                        "All students",
                        "Many",
                        "Both"
                    ],
                    "a": 0,
                    "exp": "'Everyone' đi với động từ số ít 'was'."
                },
                {
                    "q": "Does _____ know the answer to this question?",
                    "options": [
                        "anyone",
                        "someone",
                        "no one",
                        "everyone"
                    ],
                    "a": 0,
                    "exp": "Trong câu hỏi thường dùng 'anyone'."
                },
                {
                    "q": "There is _____ wrong with my computer; it works perfectly.",
                    "options": [
                        "nothing",
                        "something",
                        "anything",
                        "everything"
                    ],
                    "a": 0,
                    "exp": "'nothing wrong' = không có gì trục trặc cả."
                },
                {
                    "q": "_____ of the two answers is correct.",
                    "options": [
                        "Neither",
                        "None",
                        "Both",
                        "All"
                    ],
                    "a": 0,
                    "exp": "Chỉ 1 trong 2 đối tượng không đúng dùng 'Neither of'."
                },
                {
                    "q": "Would you like _____ to drink?",
                    "options": [
                        "something",
                        "anything",
                        "nothing",
                        "everything"
                    ],
                    "a": 0,
                    "exp": "Trong lời mời lịch sự dùng 'something'."
                }
            ]
        },
        {
            "title": "Bài 5: Dịch câu sử dụng Đại từ linh hoạt",
            "type": "trans",
            "desc": "Dịch câu sang tiếng Anh, chú ý cách dùng đại từ.",
            "questions": [
                {
                    "q": "Mỗi người nên tự chịu trách nhiệm về hành động của mình.",
                    "a": [
                        "Everyone should take responsibility for their own actions.",
                        "Each person should be responsible for their own actions."
                    ],
                    "hint": "take responsibility for (chịu trách nhiệm về), action (hành động) — chú ý đại từ bất định và tính từ sở hữu."
                },
                {
                    "q": "Họ tự nấu bữa tối cho chính mình mỗi ngày.",
                    "a": [
                        "They cook dinner for themselves every day."
                    ],
                    "hint": "cook dinner (nấu bữa tối), every day (mỗi ngày) — chú ý đại từ phản thân."
                },
                {
                    "q": "Ý kiến của bạn rất hay, nhưng ý kiến của chúng tôi thực tế hơn.",
                    "a": [
                        "Your idea is great, but ours is more practical.",
                        "Your opinion is very good, but ours is more practical."
                    ],
                    "hint": "idea (ý kiến), great (hay), practical (thực tế) — dùng đại từ sở hữu để tránh lặp từ."
                },
                {
                    "q": "Không có ai ở trong phòng họp vào lúc này.",
                    "a": [
                        "There is no one in the meeting room right now.",
                        "Nobody is in the meeting room right now."
                    ],
                    "hint": "meeting room (phòng họp), right now / at the moment (lúc này) — chú ý đại từ bất định phủ định."
                },
                {
                    "q": "Cô ấy tự hào về bản thân mình sau khi vượt qua kỳ thi.",
                    "a": [
                        "She is proud of herself after passing the exam.",
                        "She was proud of herself after passing the exam."
                    ],
                    "hint": "proud of (tự hào về), pass the exam (vượt qua kỳ thi) — chú ý đại từ phản thân."
                }
            ]
        }
    ],
    "verbs": [
        {
            "title": "Bài 1: Chia thì Hiện tại đơn và Hiện tại hoàn thành",
            "type": "mcq",
            "desc": "Chọn dạng đúng của động từ.",
            "questions": [
                {
                    "q": "The company _____ innovative software solutions since 2020.",
                    "options": [
                        "develops",
                        "developed",
                        "has developed",
                        "is developing"
                    ],
                    "a": 2,
                    "exp": "Dấu hiệu 'since 2020' chia thì Hiện tại hoàn thành (has developed)."
                },
                {
                    "q": "She usually _____ to work by bus every morning.",
                    "options": [
                        "go",
                        "goes",
                        "has gone",
                        "went"
                    ],
                    "a": 1,
                    "exp": "Thói quen hàng ngày với chủ ngữ 'She' chia Hiện tại đơn thêm -es (goes)."
                },
                {
                    "q": "We _____ in this city for more than ten years.",
                    "options": [
                        "live",
                        "lived",
                        "have lived",
                        "are living"
                    ],
                    "a": 2,
                    "exp": "Dấu hiệu 'for more than ten years' chia Hiện tại hoàn thành (have lived)."
                },
                {
                    "q": "The sun _____ in the east and sets in the west.",
                    "options": [
                        "rise",
                        "rises",
                        "has risen",
                        "rose"
                    ],
                    "a": 1,
                    "exp": "Sự thật hiển nhiên chia Hiện tại đơn số ít (rises)."
                },
                {
                    "q": "They _____ their final report yet.",
                    "options": [
                        "did not finish",
                        "have not finished",
                        "do not finish",
                        "had not finished"
                    ],
                    "a": 1,
                    "exp": "Dấu hiệu 'yet' trong câu phủ định chia Hiện tại hoàn thành (have not finished)."
                }
            ]
        },
        {
            "title": "Bài 2: Sự hòa hợp Chủ - Vị (Subject-Verb Agreement)",
            "type": "mcq",
            "desc": "Chọn dạng động từ phù hợp với Chủ ngữ.",
            "questions": [
                {
                    "q": "Neither the teacher nor the students _____ satisfied with the exam results.",
                    "options": [
                        "is",
                        "was",
                        "were",
                        "are being"
                    ],
                    "a": 2,
                    "exp": "Quy tắc 'Neither... nor...' chia theo chủ ngữ gần nhất 'the students' (số nhiều quá khứ -> were)."
                },
                {
                    "q": "The number of students who study abroad _____ significantly each year.",
                    "options": [
                        "increase",
                        "increases",
                        "are increasing",
                        "have increased"
                    ],
                    "a": 1,
                    "exp": "'The number of + N số nhiều' luôn đi với động từ số ít (increases)."
                },
                {
                    "q": "Every member of the team _____ a specific task.",
                    "options": [
                        "have",
                        "has",
                        "are having",
                        "having"
                    ],
                    "a": 1,
                    "exp": "'Every + N số ít' đi với động từ số ít (has)."
                },
                {
                    "q": "Bread and butter _____ his favorite breakfast.",
                    "options": [
                        "is",
                        "are",
                        "were",
                        "being"
                    ],
                    "a": 0,
                    "exp": "'Bread and butter' là một món ăn đơn lẻ (số ít) nên dùng 'is'."
                },
                {
                    "q": "Physics _____ one of the most challenging subjects.",
                    "options": [
                        "are",
                        "is",
                        "were",
                        "have been"
                    ],
                    "a": 1,
                    "exp": "Tên môn học tận cùng bằng 's' vẫn là danh từ số ít, dùng 'is'."
                }
            ]
        },
        {
            "title": "Bài 3: Động từ khiếm khuyết (Modal Verbs)",
            "type": "mcq",
            "desc": "Chọn động từ khiếm khuyết phù hợp ngữ cảnh.",
            "questions": [
                {
                    "q": "Candidates _____ bring mobile phones into the exam room under any circumstances.",
                    "options": [
                        "do not have to",
                        "must not",
                        "might not",
                        "should not"
                    ],
                    "a": 1,
                    "exp": "'must not' diễn tả quy định cấm đoán nghiêm ngặt trong phòng thi."
                },
                {
                    "q": "You _____ carry an umbrella because it is likely to rain this afternoon.",
                    "options": [
                        "should",
                        "must not",
                        "cannot",
                        "might not"
                    ],
                    "a": 0,
                    "exp": "'should' dùng để đưa ra lời khuyên hợp lý."
                },
                {
                    "q": "Students _____ wear uniforms on Mondays according to school regulations.",
                    "options": [
                        "have to",
                        "may",
                        "might",
                        "can"
                    ],
                    "a": 0,
                    "exp": "'have to' diễn tả sự bắt buộc do nội quy quy định."
                },
                {
                    "q": "She _____ speak three foreign languages fluently.",
                    "options": [
                        "can",
                        "may",
                        "must",
                        "should"
                    ],
                    "a": 0,
                    "exp": "'can' diễn tả khả năng, năng lực của bản thân."
                },
                {
                    "q": "You _____ submit the document today; tomorrow is also acceptable.",
                    "options": [
                        "must not",
                        "do not have to",
                        "cannot",
                        "should not"
                    ],
                    "a": 1,
                    "exp": "'do not have to' diễn tả sự không cần thiết (nộp hay không tùy ý)."
                }
            ]
        },
        {
            "title": "Bài 4: Sửa lỗi sai về Động từ trong câu",
            "type": "mcq",
            "desc": "Tìm lỗi sai trong câu.",
            "questions": [
                {
                    "q": "She <u>can speaks</u> three languages <u>fluently</u> and <u>works</u> as an <u>interpreter</u>.",
                    "options": [
                        "can speaks",
                        "fluently",
                        "works",
                        "interpreter"
                    ],
                    "a": 0,
                    "exp": "Sau động từ khiếm khuyết 'can' dùng động từ nguyên mẫu 'speak' không chia 'speaks'."
                },
                {
                    "q": "The committee <u>have</u> <u>decided</u> to <u>postpone</u> the annual <u>conference</u>.",
                    "options": [
                        "have",
                        "decided",
                        "postpone",
                        "conference"
                    ],
                    "a": 0,
                    "exp": "'The committee' đóng vai trò một tập thể đơn lẻ chia động từ số ít 'has'."
                },
                {
                    "q": "He <u>did not went</u> to <u>school</u> yesterday <u>because</u> he was <u>sick</u>.",
                    "options": [
                        "did not went",
                        "school",
                        "because",
                        "sick"
                    ],
                    "a": 0,
                    "exp": "Sau trợ động từ 'did not' dùng động từ nguyên mẫu 'go' thay vì 'went'."
                },
                {
                    "q": "Swimming in the ocean <u>help</u> <u>improve</u> physical <u>strength</u> and <u>endurance</u>.",
                    "options": [
                        "help",
                        "improve",
                        "strength",
                        "endurance"
                    ],
                    "a": 0,
                    "exp": "Chủ ngữ là V-ing 'Swimming' là số ít nên động từ phải chia 'helps'."
                },
                {
                    "q": "They <u>must to finish</u> the <u>project</u> <u>before</u> the <u>deadline</u>.",
                    "options": [
                        "must to finish",
                        "project",
                        "before",
                        "deadline"
                    ],
                    "a": 0,
                    "exp": "Sau động từ khiếm khuyết 'must' là Vo không có 'to' (must finish)."
                }
            ]
        },
        {
            "title": "Bài 5: Dịch câu Động từ & Thì chuẩn VSTEP",
            "type": "trans",
            "desc": "Dịch câu sang tiếng Anh.",
            "questions": [
                {
                    "q": "Chúng tôi đã nghiên cứu vấn đề này trong nhiều năm.",
                    "a": [
                        "We have researched this problem for many years.",
                        "We have studied this issue for many years."
                    ],
                    "hint": "research / study (nghiên cứu), problem / issue (vấn đề), many years (nhiều năm) — chú ý chia thì phù hợp."
                },
                {
                    "q": "Chính phủ phải ban hành các điều luật nghiêm ngặt hơn.",
                    "a": [
                        "The government must introduce stricter laws.",
                        "The government must enact stricter regulations."
                    ],
                    "hint": "government (chính phủ), introduce / enact (ban hành), strict (nghiêm ngặt), law (điều luật) — chú ý động từ khiếm khuyết."
                },
                {
                    "q": "Cô ấy luôn hoàn thành mọi nhiệm vụ trước thời hạn.",
                    "a": [
                        "She always finishes all tasks before the deadline.",
                        "She always completes all assignments before the deadline."
                    ],
                    "hint": "finish / complete (hoàn thành), task / assignment (nhiệm vụ), before the deadline (trước thời hạn) — chú ý chia động từ."
                },
                {
                    "q": "Học sinh không được phép gian lận trong các kỳ thi.",
                    "a": [
                        "Students must not cheat in exams.",
                        "Students are not allowed to cheat in examinations."
                    ],
                    "hint": "cheat (gian lận), exam (kỳ thi) — chú ý động từ khiếm khuyết diễn tả sự cấm đoán."
                },
                {
                    "q": "Nhiều công ty đã áp dụng công nghệ mới để tăng năng suất.",
                    "a": [
                        "Many companies have applied new technology to increase productivity.",
                        "Many companies have adopted new technology to improve productivity."
                    ],
                    "hint": "company (công ty), apply / adopt (áp dụng), new technology (công nghệ mới), increase / improve (tăng), productivity (năng suất)."
                }
            ]
        }
    ],
    "adjectives": [
        {
            "title": "Bài 1: Hậu tố tạo Tính từ",
            "type": "mcq",
            "desc": "Chọn từ là Tính từ.",
            "questions": [
                {
                    "q": "Từ nào dưới đây là Tính từ?",
                    "options": [
                        "create",
                        "creation",
                        "creative",
                        "creatively"
                    ],
                    "a": 2,
                    "exp": "Đuôi -ive là hậu tố tạo tính từ (creative = có tính sáng tạo)."
                },
                {
                    "q": "Từ nào dưới đây là Tính từ?",
                    "options": [
                        "success",
                        "succeed",
                        "successful",
                        "successfully"
                    ],
                    "a": 2,
                    "exp": "Đuôi -ful tạo tính từ (successful = thành công)."
                },
                {
                    "q": "Từ nào dưới đây là Tính từ?",
                    "options": [
                        "economic",
                        "economy",
                        "economize",
                        "economically"
                    ],
                    "a": 0,
                    "exp": "Đuôi -ic tạo tính từ (economic = thuộc về kinh tế)."
                },
                {
                    "q": "Từ nào dưới đây là Tính từ?",
                    "options": [
                        "rely",
                        "reliable",
                        "reliance",
                        "reliably"
                    ],
                    "a": 1,
                    "exp": "Đuôi -able tạo tính từ (reliable = đáng tin cậy)."
                },
                {
                    "q": "Từ nào dưới đây là Tính từ?",
                    "options": [
                        "differ",
                        "difference",
                        "different",
                        "differently"
                    ],
                    "a": 2,
                    "exp": "Đuôi -ent tạo tính từ (different = khác biệt)."
                }
            ]
        },
        {
            "title": "Bài 2: Trật tự Tính từ (OSASCOMP)",
            "type": "mcq",
            "desc": "Chọn trật tự tính từ đúng trước danh từ.",
            "questions": [
                {
                    "q": "She bought a _____ bag yesterday.",
                    "options": [
                        "leather beautiful black",
                        "beautiful black leather",
                        "black beautiful leather",
                        "beautiful leather black"
                    ],
                    "a": 1,
                    "exp": "Trật tự OSASCOMP: Opinion (beautiful) -> Color (black) -> Material (leather)."
                },
                {
                    "q": "He lives in a _____ house.",
                    "options": [
                        "modern big wooden",
                        "big modern wooden",
                        "wooden big modern",
                        "big wooden modern"
                    ],
                    "a": 1,
                    "exp": "Size (big) -> Age (modern) -> Material (wooden)."
                },
                {
                    "q": "They adopted a _____ puppy.",
                    "options": [
                        "cute little brown",
                        "brown cute little",
                        "little cute brown",
                        "cute brown little"
                    ],
                    "a": 0,
                    "exp": "Opinion (cute) -> Size (little) -> Color (brown)."
                },
                {
                    "q": "She wore an _____ dress to the party.",
                    "options": [
                        "Italian expensive silk",
                        "expensive Italian silk",
                        "silk expensive Italian",
                        "expensive silk Italian"
                    ],
                    "a": 1,
                    "exp": "Opinion (expensive) -> Origin (Italian) -> Material (silk)."
                },
                {
                    "q": "He gave her a _____ box.",
                    "options": [
                        "small round wooden",
                        "round small wooden",
                        "wooden small round",
                        "small wooden round"
                    ],
                    "a": 0,
                    "exp": "Size (small) -> Shape (round) -> Material (wooden)."
                }
            ]
        },
        {
            "title": "Bài 3: Phân biệt Tính từ đuôi -ING và -ED",
            "type": "mcq",
            "desc": "Chọn tính từ phù hợp chỉ cảm xúc (-ed) hoặc bản chất (-ing).",
            "questions": [
                {
                    "q": "The lecture was so _____ that many students felt _____.",
                    "options": [
                        "boring / bored",
                        "bored / boring",
                        "boring / boring",
                        "bored / bored"
                    ],
                    "a": 0,
                    "exp": "Bài giảng có bản chất gây chán (boring), sinh viên cảm thấy bị chán (bored)."
                },
                {
                    "q": "I was very _____ when I heard the _____ news.",
                    "options": [
                        "surprised / surprising",
                        "surprising / surprised",
                        "surprised / surprised",
                        "surprising / surprising"
                    ],
                    "a": 0,
                    "exp": "Tôi cảm thấy ngạc nhiên (surprised), tin tức mang bản chất gây ngạc nhiên (surprising)."
                },
                {
                    "q": "Traveling around the world is an _____ experience.",
                    "options": [
                        "excited",
                        "exciting",
                        "excitement",
                        "excitedly"
                    ],
                    "a": 1,
                    "exp": "Trải nghiệm mang bản chất hào hứng, thú vị dùng 'exciting'."
                },
                {
                    "q": "She was totally _____ after working for 10 hours continuously.",
                    "options": [
                        "exhausting",
                        "exhausted",
                        "exhaust",
                        "exhaustion"
                    ],
                    "a": 1,
                    "exp": "Chỉ trạng thái kiệt sức của con người dùng 'exhausted'."
                },
                {
                    "q": "The movie was really _____; we were all deeply moved.",
                    "options": [
                        "touching",
                        "touched",
                        "touch",
                        "touches"
                    ],
                    "a": 0,
                    "exp": "Bộ phim gây xúc động dùng 'touching'."
                }
            ]
        },
        {
            "title": "Bài 4: Vị trí của Tính từ trong câu",
            "type": "mcq",
            "desc": "Chọn câu có vị trí tính từ chính xác.",
            "questions": [
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "Online learning is an effective method.",
                        "Online learning is an method effective.",
                        "Online learning is effectively method.",
                        "Online learning is effect method."
                    ],
                    "a": 0,
                    "exp": "Tính từ 'effective' đứng trước danh từ 'method' để bổ nghĩa."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "The students are ready for the examination.",
                        "The students are readily for the examination.",
                        "The students are readiness for the examination.",
                        "The ready students for the examination."
                    ],
                    "a": 0,
                    "exp": "Sau động từ to-be 'are' dùng tính từ 'ready'."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "He seems tired after a busy day.",
                        "He seems tiredly after a busy day.",
                        "He seems tiredness after a busy day.",
                        "He seems tiringly after a busy day."
                    ],
                    "a": 0,
                    "exp": "Sau động từ liên kết 'seems' dùng tính từ 'tired'."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "We need to find a suitable solution.",
                        "We need to find a solution suitable.",
                        "We need to find a suitably solution.",
                        "We need to find suitably a solution."
                    ],
                    "a": 0,
                    "exp": "Tính từ 'suitable' đứng trước danh từ 'solution'."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "The fresh air makes me feel energetic.",
                        "The air fresh makes me feel energetic.",
                        "The freshly air makes me feel energetic.",
                        "The fresh air makes me feel energetically."
                    ],
                    "a": 0,
                    "exp": "'fresh air' (Adj + N) và 'feel energetic' (Linking verb + Adj)."
                }
            ]
        },
        {
            "title": "Bài 5: Dịch câu áp dụng Tính từ miêu tả",
            "type": "trans",
            "desc": "Dịch câu sang tiếng Anh.",
            "questions": [
                {
                    "q": "Đây là một giải pháp hữu ích và tiết kiệm chi phí.",
                    "a": [
                        "This is a useful and cost-effective solution.",
                        "This is a helpful and cost-effective solution."
                    ],
                    "hint": "solution (giải pháp), useful / helpful (hữu ích), cost-effective (tiết kiệm chi phí)."
                },
                {
                    "q": "Thức ăn nhanh rất tiện lợi nhưng không lành mạnh.",
                    "a": [
                        "Fast food is very convenient but unhealthy.",
                        "Fast food is very convenient but not healthy."
                    ],
                    "hint": "fast food (thức ăn nhanh), convenient (tiện lợi), healthy (lành mạnh — dùng dạng phủ định)."
                },
                {
                    "q": "Cô ấy là một nhân viên chăm chỉ và đáng tin cậy.",
                    "a": [
                        "She is a hard-working and reliable employee.",
                        "She is a diligent and reliable employee."
                    ],
                    "hint": "employee (nhân viên), hard-working / diligent (chăm chỉ), reliable (đáng tin cậy)."
                },
                {
                    "q": "Phương pháp giảng dạy mới rất sáng tạo và thu hút.",
                    "a": [
                        "The new teaching method is very creative and engaging.",
                        "The new teaching method is very innovative and attractive."
                    ],
                    "hint": "teaching method (phương pháp giảng dạy), creative / innovative (sáng tạo), engaging / attractive (thu hút)."
                },
                {
                    "q": "Việc học ngoại ngữ mở ra nhiều cơ hội tuyệt vời.",
                    "a": [
                        "Learning foreign languages opens up many wonderful opportunities.",
                        "Learning foreign languages opens many great opportunities."
                    ],
                    "hint": "foreign language (ngoại ngữ), open up (mở ra), opportunity (cơ hội), wonderful / great (tuyệt vời)."
                }
            ]
        }
    ],
    "adverbs": [
        {
            "title": "Bài 1: Phân loại Trạng từ",
            "type": "mcq",
            "desc": "Xác định loại trạng từ trong câu.",
            "questions": [
                {
                    "q": "Trong câu 'He spoke <b>fluently</b>', từ in đậm là trạng từ gì?",
                    "options": [
                        "Chỉ thời gian",
                        "Chỉ nơi chốn",
                        "Chỉ cách thức (Manner)",
                        "Chỉ tần suất"
                    ],
                    "a": 2,
                    "exp": "'fluently' bổ nghĩa cho động từ 'spoke', chỉ cách thức nói trôi chảy."
                },
                {
                    "q": "Trong câu 'She <b>rarely</b> eats fast food', từ in đậm là trạng từ gì?",
                    "options": [
                        "Chỉ tần suất (Frequency)",
                        "Chỉ mức độ",
                        "Chỉ cách thức",
                        "Chỉ nơi chốn"
                    ],
                    "a": 0,
                    "exp": "'rarely' (hiếm khi) là trạng từ chỉ tần suất."
                },
                {
                    "q": "Trong câu 'The weather is <b>extremely</b> hot', từ in đậm là trạng từ gì?",
                    "options": [
                        "Chỉ mức độ (Degree)",
                        "Chỉ cách thức",
                        "Chỉ thời gian",
                        "Chỉ tần suất"
                    ],
                    "a": 0,
                    "exp": "'extremely' (vô cùng) là trạng từ chỉ mức độ bổ nghĩa cho tính từ 'hot'."
                },
                {
                    "q": "Trong câu 'They will travel <b>abroad</b> next month', từ in đậm là trạng từ gì?",
                    "options": [
                        "Chỉ nơi chốn (Place)",
                        "Chỉ thời gian",
                        "Chỉ cách thức",
                        "Chỉ mức độ"
                    ],
                    "a": 0,
                    "exp": "'abroad' (ở nước ngoài) là trạng từ chỉ nơi chốn."
                },
                {
                    "q": "Trong câu 'We finished the project <b>yesterday</b>', từ in đậm là trạng từ gì?",
                    "options": [
                        "Chỉ thời gian (Time)",
                        "Chỉ tần suất",
                        "Chỉ mức độ",
                        "Chỉ cách thức"
                    ],
                    "a": 0,
                    "exp": "'yesterday' (hôm qua) là trạng từ chỉ thời gian."
                }
            ]
        },
        {
            "title": "Bài 2: Vị trí của Trạng từ tần suất",
            "type": "mcq",
            "desc": "Chọn vị trí đúng của trạng từ tần suất (usually, always, rarely...).",
            "questions": [
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "She finishes always her work on time.",
                        "She always finishes her work on time.",
                        "She finishes her work always on time.",
                        "Always she finishes her work on time."
                    ],
                    "a": 1,
                    "exp": "Trạng từ tần suất đứng trước động từ thường (always finishes)."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "He is usually punctual for meetings.",
                        "He usually is punctual for meetings.",
                        "He is punctual usually for meetings.",
                        "Usually is he punctual for meetings."
                    ],
                    "a": 0,
                    "exp": "Trạng từ tần suất đứng sau động từ to-be (is usually)."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "They have never visited London.",
                        "They never have visited London.",
                        "They have visited never London.",
                        "Never they have visited London."
                    ],
                    "a": 0,
                    "exp": "Trạng từ tần suất đứng giữa trợ động từ và động từ chính (have never visited)."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "I sometimes read books in the evening.",
                        "I read sometimes books in the evening.",
                        "I read books sometimes in the evening.",
                        "Sometimes I read books in the evening."
                    ],
                    "a": 0,
                    "exp": "Vị trí chuẩn: đứng trước động từ thường 'sometimes read'."
                },
                {
                    "q": "Chọn câu đúng:",
                    "options": [
                        "We seldom go out on weekdays.",
                        "We go seldom out on weekdays.",
                        "We go out seldom on weekdays.",
                        "Seldom we go out on weekdays."
                    ],
                    "a": 0,
                    "exp": "'seldom' đứng trước động từ thường 'go'."
                }
            ]
        },
        {
            "title": "Bài 3: Trạng từ bổ nghĩa cho Tính từ và Động từ",
            "type": "mcq",
            "desc": "Chọn trạng từ chỉ mức độ phù hợp.",
            "questions": [
                {
                    "q": "The results of the experiment were _____ successful.",
                    "options": [
                        "extreme",
                        "extremely",
                        "extremeness",
                        "extremity"
                    ],
                    "a": 1,
                    "exp": "Dùng trạng từ 'extremely' để bổ nghĩa cho tính từ 'successful'."
                },
                {
                    "q": "The presentation was _____ well prepared.",
                    "options": [
                        "remarkable",
                        "remarkably",
                        "remark",
                        "remarked"
                    ],
                    "a": 1,
                    "exp": "'remarkably' bổ nghĩa cho tính từ ghép 'well prepared'."
                },
                {
                    "q": "He drove _____ along the narrow mountain road.",
                    "options": [
                        "careful",
                        "carefully",
                        "care",
                        "carefulness"
                    ],
                    "a": 1,
                    "exp": "Bổ nghĩa cho động từ 'drove' dùng trạng từ 'carefully'."
                },
                {
                    "q": "The price of houses in the city is _____ high.",
                    "options": [
                        "unreasonable",
                        "unreasonably",
                        "unreason",
                        "unreasoning"
                    ],
                    "a": 1,
                    "exp": "'unreasonably' bổ nghĩa cho tính từ 'high'."
                },
                {
                    "q": "She answered all the interviewer's questions _____.",
                    "options": [
                        "confident",
                        "confidently",
                        "confidence",
                        "confidential"
                    ],
                    "a": 1,
                    "exp": "Bổ nghĩa cho động từ 'answered' dùng trạng từ 'confidently'."
                }
            ]
        },
        {
            "title": "Bài 4: Sửa lỗi sai Trạng từ / Tính từ",
            "type": "mcq",
            "desc": "Tìm từ bị dùng sai.",
            "questions": [
                {
                    "q": "The students <u>performed</u> <u>good</u> in the final <u>exam</u> because they prepared <u>thoroughly</u>.",
                    "options": [
                        "performed",
                        "good",
                        "exam",
                        "thoroughly"
                    ],
                    "a": 1,
                    "exp": "Bổ nghĩa cho động từ 'performed' phải dùng trạng từ 'well' thay vì tính từ 'good'."
                },
                {
                    "q": "She <u>speaks</u> English very <u>fluent</u> and <u>communicates</u> with foreigners <u>easily</u>.",
                    "options": [
                        "speaks",
                        "fluent",
                        "communicates",
                        "easily"
                    ],
                    "a": 1,
                    "exp": "Bổ nghĩa cho động từ 'speaks' phải dùng trạng từ 'fluently'."
                },
                {
                    "q": "The new <u>policy</u> was <u>quick</u> <u>implemented</u> by the <u>management</u> team.",
                    "options": [
                        "policy",
                        "quick",
                        "implemented",
                        "management"
                    ],
                    "a": 1,
                    "exp": "Bổ nghĩa cho động từ bị động 'implemented' phải dùng trạng từ 'quickly'."
                },
                {
                    "q": "He was <u>extreme</u> <u>tired</u> after <u>running</u> the <u>marathon</u>.",
                    "options": [
                        "extreme",
                        "tired",
                        "running",
                        "marathon"
                    ],
                    "a": 0,
                    "exp": "Bổ nghĩa cho tính từ 'tired' phải dùng trạng từ 'extremely'."
                },
                {
                    "q": "The train <u>arrived</u> <u>lately</u> due to <u>heavy</u> snow in the <u>region</u>.",
                    "options": [
                        "arrived",
                        "lately",
                        "heavy",
                        "region"
                    ],
                    "a": 1,
                    "exp": "'late' vừa là tính từ vừa là trạng từ chỉ trễ giờ; 'lately' có nghĩa là dạo gần đây. Phải sửa 'lately' thành 'late'."
                }
            ]
        },
        {
            "title": "Bài 5: Dịch câu sử dụng Trạng từ học thuật",
            "type": "trans",
            "desc": "Dịch câu sang tiếng Anh.",
            "questions": [
                {
                    "q": "Công nghệ mới đã cải thiện đáng kể năng suất làm việc.",
                    "a": [
                        "New technology has significantly improved work productivity.",
                        "New technology has remarkably improved work productivity."
                    ],
                    "hint": "new technology (công nghệ mới), improve (cải thiện), significant (đáng kể — chuyển sang trạng từ), work productivity (năng suất làm việc)."
                },
                {
                    "q": "Học sinh nên đọc kỹ đề thi trước khi làm bài.",
                    "a": [
                        "Students should read the exam questions carefully before doing the test.",
                        "Students should read the exam questions thoroughly before doing the test."
                    ],
                    "hint": "read (đọc), careful / thorough (kỹ lưỡng — chuyển sang trạng từ), exam question (đề thi), do the test (làm bài)."
                },
                {
                    "q": "Anh ấy giải thích vấn đề một cách rõ ràng và dễ hiểu.",
                    "a": [
                        "He explained the problem clearly and easily.",
                        "He explained the issue clearly and understandably."
                    ],
                    "hint": "explain (giải thích), problem (vấn đề), clear (rõ ràng), easy / understandable (dễ hiểu) — chuyển sang trạng từ."
                },
                {
                    "q": "Tỷ lệ thất nghiệp đã giảm mạnh trong những năm gần đây.",
                    "a": [
                        "The unemployment rate has decreased sharply in recent years.",
                        "The unemployment rate has dropped significantly in recent years."
                    ],
                    "hint": "unemployment rate (tỷ lệ thất nghiệp), decrease / drop (giảm), sharp / significant (mạnh — chuyển sang trạng từ), recent years (những năm gần đây)."
                },
                {
                    "q": "Họ đã làm việc chăm chỉ để đạt được mục tiêu của mình.",
                    "a": [
                        "They worked hard to achieve their goals.",
                        "They worked diligently to accomplish their objectives."
                    ],
                    "hint": "work (làm việc), achieve (đạt được), goal (mục tiêu) — chú ý trạng từ của 'chăm chỉ'."
                }
            ]
        }
    ],
    "prepositions": [
        {
            "title": "Bài 1: Giới từ chỉ thời gian (In, On, At)",
            "type": "mcq",
            "desc": "Chọn giới từ thời gian đúng.",
            "questions": [
                {
                    "q": "The conference will take place _____ Monday morning, _____ 8:30 AM.",
                    "options": [
                        "in / at",
                        "on / at",
                        "at / in",
                        "on / in"
                    ],
                    "a": 1,
                    "exp": "Đi với buổi của một ngày cụ thể dùng 'on' (on Monday morning), đi với giờ cụ thể dùng 'at' (at 8:30 AM)."
                },
                {
                    "q": "Many festivals are celebrated _____ spring.",
                    "options": [
                        "in",
                        "on",
                        "at",
                        "during"
                    ],
                    "a": 0,
                    "exp": "Đi với mùa trong năm dùng giới từ 'in'."
                },
                {
                    "q": "The university was founded _____ the 19th century.",
                    "options": [
                        "in",
                        "on",
                        "at",
                        "for"
                    ],
                    "a": 0,
                    "exp": "Đi với thế kỷ dùng 'in' (in the 19th century)."
                },
                {
                    "q": "We usually have a family gathering _____ Christmas Eve.",
                    "options": [
                        "on",
                        "in",
                        "at",
                        "by"
                    ],
                    "a": 0,
                    "exp": "Đi với ngày/đêm lễ cụ thể 'Christmas Eve' dùng 'on'."
                },
                {
                    "q": "The flight will depart _____ midnight.",
                    "options": [
                        "at",
                        "in",
                        "on",
                        "to"
                    ],
                    "a": 0,
                    "exp": "Đi với 'midnight / noon / night' dùng 'at'."
                }
            ]
        },
        {
            "title": "Bài 2: Giới từ chỉ nơi chốn",
            "type": "mcq",
            "desc": "Chọn giới từ nơi chốn phù hợp.",
            "questions": [
                {
                    "q": "Many international students study _____ universities in Australia.",
                    "options": [
                        "at",
                        "on",
                        "to",
                        "with"
                    ],
                    "a": 0,
                    "exp": "'at universities' chỉ địa điểm học tập."
                },
                {
                    "q": "She lives _____ a small apartment _____ Hanoi.",
                    "options": [
                        "in / in",
                        "on / in",
                        "at / in",
                        "in / at"
                    ],
                    "a": 0,
                    "exp": "Căn hộ và thành phố lớn đều dùng giới từ 'in'."
                },
                {
                    "q": "There is a beautiful painting _____ the wall.",
                    "options": [
                        "on",
                        "in",
                        "at",
                        "over"
                    ],
                    "a": 0,
                    "exp": "Treo trên bề mặt tường dùng 'on the wall'."
                },
                {
                    "q": "We met each other _____ the bus stop yesterday.",
                    "options": [
                        "at",
                        "in",
                        "on",
                        "to"
                    ],
                    "a": 0,
                    "exp": "Điểm dừng xe buýt dùng 'at the bus stop'."
                },
                {
                    "q": "He works _____ a large multinational company.",
                    "options": [
                        "at",
                        "for",
                        "in",
                        "both at and for are correct"
                    ],
                    "a": 3,
                    "exp": "Làm việc tại/cho công ty có thể dùng 'at' hoặc 'for'."
                }
            ]
        },
        {
            "title": "Bài 3: Cụm giới từ cố định (Prepositional Phrases)",
            "type": "mcq",
            "desc": "Chọn giới từ đi kèm tính từ/động từ cố định.",
            "questions": [
                {
                    "q": "Regular exercise is beneficial _____ mental health.",
                    "options": [
                        "for",
                        "to",
                        "with",
                        "about"
                    ],
                    "a": 1,
                    "exp": "Cấu trúc 'beneficial to' = có lợi cho."
                },
                {
                    "q": "She is famous _____ her beautiful voice.",
                    "options": [
                        "for",
                        "with",
                        "about",
                        "at"
                    ],
                    "a": 0,
                    "exp": "Cấu trúc 'famous for' = nổi tiếng vì cái gì."
                },
                {
                    "q": "Parents are responsible _____ raising their children.",
                    "options": [
                        "for",
                        "with",
                        "to",
                        "about"
                    ],
                    "a": 0,
                    "exp": "Cấu trúc 'responsible for' = chịu trách nhiệm về."
                },
                {
                    "q": "The city is crowded _____ tourists during the holiday.",
                    "options": [
                        "with",
                        "of",
                        "about",
                        "for"
                    ],
                    "a": 0,
                    "exp": "Cấu trúc 'crowded with' = đông đúc khách."
                },
                {
                    "q": "He is very interested _____ learning new foreign languages.",
                    "options": [
                        "in",
                        "on",
                        "at",
                        "about"
                    ],
                    "a": 0,
                    "exp": "Cấu trúc 'interested in' = hào hứng/thích thú với."
                }
            ]
        },
        {
            "title": "Bài 4: Sửa lỗi sai về Giới từ",
            "type": "mcq",
            "desc": "Tìm giới từ bị dùng sai.",
            "questions": [
                {
                    "q": "The government should <u>invest</u> <u>on</u> public transport to <u>reduce</u> traffic congestion <u>in</u> cities.",
                    "options": [
                        "invest",
                        "on",
                        "reduce",
                        "in"
                    ],
                    "a": 1,
                    "exp": "Cấu trúc chuẩn là 'invest in something' (đầu tư vào cái gì), sửa 'on' thành 'in'."
                },
                {
                    "q": "She <u>graduated</u> <u>at</u> Harvard University <u>with</u> high honors <u>in</u> 2022.",
                    "options": [
                        "graduated",
                        "at",
                        "with",
                        "in"
                    ],
                    "a": 1,
                    "exp": "Cấu trúc chuẩn là 'graduate from' (tốt nghiệp từ trường nào), sửa 'at' thành 'from'."
                },
                {
                    "q": "He was <u>absent</u> <u>from</u> the meeting <u>because</u> he was suffering <u>with</u> a headache.",
                    "options": [
                        "absent",
                        "from",
                        "because",
                        "with"
                    ],
                    "a": 3,
                    "exp": "Cấu trúc chuẩn là 'suffer from something' (chịu đựng căn bệnh gì), sửa 'with' thành 'from'."
                },
                {
                    "q": "This <u>important</u> decision <u>depends</u> <u>of</u> the final results <u>of</u> the examination.",
                    "options": [
                        "important",
                        "depends",
                        "of (sau depends)",
                        "of (sau results)"
                    ],
                    "a": 2,
                    "exp": "Cấu trúc chuẩn là 'depend on' (phụ thuộc vào), sửa 'of' thành 'on'."
                },
                {
                    "q": "They <u>arrived</u> <u>to</u> London <u>safely</u> <u>on</u> Monday morning.",
                    "options": [
                        "arrived",
                        "to",
                        "safely",
                        "on"
                    ],
                    "a": 1,
                    "exp": "Đến một thành phố/quốc gia dùng 'arrive in London', sửa 'to' thành 'in'."
                }
            ]
        },
        {
            "title": "Bài 5: Dịch câu có Cụm giới từ chỉ thời gian & nơi chốn",
            "type": "trans",
            "desc": "Dịch câu hoàn chỉnh sang tiếng Anh.",
            "questions": [
                {
                    "q": "Vào mùa hè, nhiều gia đình đi du lịch ở các thành phố biển.",
                    "a": [
                        "In the summer, many families travel to coastal cities.",
                        "In summer, many families travel to coastal cities."
                    ],
                    "hint": "summer (mùa hè), family (gia đình), travel (đi du lịch), coastal city (thành phố biển) — chú ý giới từ chỉ mùa và hướng đến."
                },
                {
                    "q": "Cuộc họp sẽ bắt đầu lúc 9 giờ sáng vào thứ Hai.",
                    "a": [
                        "The meeting will start at 9:00 AM on Monday.",
                        "The meeting will begin at 9 AM on Monday."
                    ],
                    "hint": "meeting (cuộc họp), start / begin (bắt đầu), 9:00 AM (9 giờ sáng), Monday (thứ Hai) — chú ý giới từ chỉ giờ và thứ."
                },
                {
                    "q": "Nhiều sinh viên học tập tại thư viện trường vào cuối tuần.",
                    "a": [
                        "Many students study at the school library on the weekend.",
                        "Many students study at the university library on weekends."
                    ],
                    "hint": "student (sinh viên), study (học tập), school library (thư viện trường), weekend (cuối tuần) — chú ý giới từ nơi chốn và thời gian."
                },
                {
                    "q": "Họ đã sống ở thành phố này từ năm 2015.",
                    "a": [
                        "They have lived in this city since 2015."
                    ],
                    "hint": "live (sống), this city (thành phố này), 2015 (năm 2015) — chú ý giới từ nơi chốn và mốc thời gian."
                },
                {
                    "q": "Chính phủ nên đầu tư nhiều hơn vào năng lượng tái tạo.",
                    "a": [
                        "The government should invest more in renewable energy."
                    ],
                    "hint": "government (chính phủ), invest (đầu tư), renewable energy (năng lượng tái tạo) — chú ý giới từ đi với 'invest'."
                }
            ]
        }
    ],
    "conjunctions": [
        {
            "title": "Bài 1: Liên từ kết hợp (FANBOYS)",
            "type": "mcq",
            "desc": "Chọn liên từ kết hợp đúng trong câu ghép.",
            "questions": [
                {
                    "q": "The weather was cold and rainy, _____ we still enjoyed our trip.",
                    "options": [
                        "so",
                        "yet",
                        "for",
                        "or"
                    ],
                    "a": 1,
                    "exp": "'yet' mang nghĩa nhưng / tuy nhiên chỉ sự đối lập trong câu ghép."
                },
                {
                    "q": "He wanted to buy the book, _____ he did not have enough money.",
                    "options": [
                        "so",
                        "but",
                        "and",
                        "or"
                    ],
                    "a": 1,
                    "exp": "Chỉ sự tương phản giữa mong muốn và thực tế dùng 'but'."
                },
                {
                    "q": "You can travel by coach, _____ you can take a plane.",
                    "options": [
                        "or",
                        "and",
                        "so",
                        "for"
                    ],
                    "a": 0,
                    "exp": "Lựa chọn 1 trong 2 phương án dùng 'or'."
                },
                {
                    "q": "She studied very hard, _____ she passed the exam with high scores.",
                    "options": [
                        "so",
                        "but",
                        "yet",
                        "for"
                    ],
                    "a": 0,
                    "exp": "Vế sau là kết quả tất yếu của vế trước dùng 'so'."
                },
                {
                    "q": "I did not eat breakfast, _____ I am very hungry now.",
                    "options": [
                        "so",
                        "but",
                        "for",
                        "yet"
                    ],
                    "a": 0,
                    "exp": "Vế sau là kết quả của việc không ăn sáng dùng 'so'."
                }
            ]
        },
        {
            "title": "Bài 2: Liên từ phụ thuộc (Because, Although, Since...)",
            "type": "mcq",
            "desc": "Chọn liên từ phụ thuộc mở đầu mệnh đề.",
            "questions": [
                {
                    "q": "_____ the company faced financial difficulties, it continued to support its employees.",
                    "options": [
                        "Because",
                        "Although",
                        "However",
                        "Therefore"
                    ],
                    "a": 1,
                    "exp": "'Although' mở đầu mệnh đề chỉ sự nhượng bộ đứng đầu câu."
                },
                {
                    "q": "We could not go camping _____ the weather was extremely bad.",
                    "options": [
                        "because",
                        "although",
                        "so",
                        "but"
                    ],
                    "a": 0,
                    "exp": "Chỉ nguyên nhân lý do đứng sau mệnh đề chính dùng 'because'."
                },
                {
                    "q": "_____ you work hard, you will certainly achieve your goals.",
                    "options": [
                        "If",
                        "Unless",
                        "Although",
                        "Because"
                    ],
                    "a": 0,
                    "exp": "Mệnh đề điều kiện chỉ kết quả tích cực dùng 'If'."
                },
                {
                    "q": "She has worked for this organization _____ she graduated from university.",
                    "options": [
                        "since",
                        "for",
                        "when",
                        "while"
                    ],
                    "a": 0,
                    "exp": "Mốc thời gian trong quá khứ đi với thì Hiện tại hoàn thành dùng 'since'."
                },
                {
                    "q": "You should check your essay carefully _____ you submit it.",
                    "options": [
                        "before",
                        "after",
                        "while",
                        "since"
                    ],
                    "a": 0,
                    "exp": "Hành động kiểm tra bài trước khi nộp dùng 'before'."
                }
            ]
        },
        {
            "title": "Bài 3: Từ liên kết chuyển đoạn (However, In addition...)",
            "type": "mcq",
            "desc": "Chọn từ liên kết đứng đầu câu có dấu phẩy.",
            "questions": [
                {
                    "q": "Online shopping is fast and convenient. _____, it may lead to impulsive buying.",
                    "options": [
                        "Therefore,",
                        "However,",
                        "Moreover,",
                        "For example,"
                    ],
                    "a": 1,
                    "exp": "Vế sau chỉ mặt trái đối lập với sự tiện lợi nên dùng 'However,'."
                },
                {
                    "q": "Regular exercise helps reduce stress. _____, it improves overall physical health.",
                    "options": [
                        "In addition,",
                        "However,",
                        "Therefore,",
                        "In contrast,"
                    ],
                    "a": 0,
                    "exp": "Bổ sung thêm một lợi ích sức khỏe mới nên dùng 'In addition,'."
                },
                {
                    "q": "He prepared thoroughly for the interview. _____, he was offered the job immediately.",
                    "options": [
                        "As a result,",
                        "However,",
                        "On the other hand,",
                        "Besides,"
                    ],
                    "a": 0,
                    "exp": "Chỉ kết quả tất yếu của sự chuẩn bị kỹ càng dùng 'As a result,'."
                },
                {
                    "q": "Many animals are in danger of extinction. _____, tigers and elephants are illegally hunted.",
                    "options": [
                        "For instance,",
                        "Therefore,",
                        "In conclusion,",
                        "However,"
                    ],
                    "a": 0,
                    "exp": "Đưa ra ví dụ minh họa cho các loài nguy cấp dùng 'For instance,'."
                },
                {
                    "q": "_____ regular physical activity is essential for a healthy lifestyle.",
                    "options": [
                        "In conclusion,",
                        "However,",
                        "For example,",
                        "Furthermore,"
                    ],
                    "a": 0,
                    "exp": "Tổng kết kết luận bài viết dùng 'In conclusion,'."
                }
            ]
        },
        {
            "title": "Bài 4: Liên từ tương quan (Both...and, Not only...but also)",
            "type": "mcq",
            "desc": "Chọn cặp liên từ tương quan phù hợp.",
            "questions": [
                {
                    "q": "The course provides _____ theoretical knowledge _____ practical experience.",
                    "options": [
                        "both / and",
                        "either / nor",
                        "neither / or",
                        "not / but"
                    ],
                    "a": 0,
                    "exp": "Cặp liên từ 'both ... and ...' nối 2 danh từ tương đương."
                },
                {
                    "q": "She is _____ intelligent _____ very diligent.",
                    "options": [
                        "not only / but also",
                        "either / and",
                        "neither / but",
                        "both / or"
                    ],
                    "a": 0,
                    "exp": "Cặp liên từ 'not only ... but also ...' (không những ... mà còn ...)."
                },
                {
                    "q": "You can _____ pay by credit card _____ pay in cash.",
                    "options": [
                        "either / or",
                        "neither / or",
                        "both / nor",
                        "not only / and"
                    ],
                    "a": 0,
                    "exp": "Lựa chọn 1 trong 2 phương thức thanh toán dùng 'either ... or ...'."
                },
                {
                    "q": "He likes _____ coffee _____ tea; he only drinks pure water.",
                    "options": [
                        "neither / nor",
                        "either / or",
                        "both / and",
                        "not only / but also"
                    ],
                    "a": 0,
                    "exp": "Phủ định cả 2 thức uống dùng 'neither ... nor ...'."
                },
                {
                    "q": "_____ the teacher _____ the students were present at the ceremony.",
                    "options": [
                        "Both / and",
                        "Either / and",
                        "Neither / or",
                        "Not only / and"
                    ],
                    "a": 0,
                    "exp": "'Both ... and ...' đi với động từ số nhiều 'were'."
                }
            ]
        },
        {
            "title": "Bài 5: Dịch câu ghép và câu phức với Từ nối",
            "type": "trans",
            "desc": "Dịch câu sang tiếng Anh.",
            "questions": [
                {
                    "q": "Mặc dù chi phí sinh hoạt ở thành phố cao, nhiều người vẫn chọn sống ở đó.",
                    "a": [
                        "Although the cost of living in the city is high, many people still choose to live there.",
                        "Even though the cost of living in the city is high, many people still choose to live there."
                    ],
                    "hint": "cost of living (chi phí sinh hoạt), city (thành phố), choose to live (chọn sống) — chú ý liên từ nhượng bộ."
                },
                {
                    "q": "Học sinh nên ngủ đủ giấc để có thể tập trung tốt hơn trong lớp học.",
                    "a": [
                        "Students should get enough sleep so that they can concentrate better in class.",
                        "Students should sleep enough in order to focus better in class."
                    ],
                    "hint": "get enough sleep (ngủ đủ giấc), concentrate / focus (tập trung), in class (trong lớp học) — chú ý liên từ chỉ mục đích."
                },
                {
                    "q": "Phương tiện công cộng rất tiện lợi. Hơn nữa, nó giúp giảm thiểu ô nhiễm môi trường.",
                    "a": [
                        "Public transport is very convenient. Moreover, it helps reduce environmental pollution.",
                        "Public transportation is very convenient. Furthermore, it helps reduce environmental pollution."
                    ],
                    "hint": "public transport (phương tiện công cộng), convenient (tiện lợi), reduce (giảm thiểu), environmental pollution (ô nhiễm môi trường) — chú ý từ liên kết bổ sung ý."
                },
                {
                    "q": "Nếu bạn muốn cải thiện kỹ năng viết, bạn cần luyện tập hàng ngày.",
                    "a": [
                        "If you want to improve your writing skills, you need to practice every day."
                    ],
                    "hint": "improve (cải thiện), writing skills (kỹ năng viết), practice (luyện tập), every day (hàng ngày) — chú ý liên từ điều kiện."
                },
                {
                    "q": "Tóm lại, việc bảo vệ môi trường là trách nhiệm của tất cả chúng ta.",
                    "a": [
                        "In conclusion, protecting the environment is the responsibility of all of us.",
                        "To sum up, protecting the environment is our shared responsibility."
                    ],
                    "hint": "protect the environment (bảo vệ môi trường), responsibility (trách nhiệm) — chú ý từ liên kết kết luận."
                }
            ]
        }
    ]
};

// ==================== RENDER GIAO DIỆN TỰ LUYỆN TẬP ====================
let currentSelfTopicId = 'components';
let currentSelfExerciseIdx = 0;
let selfPracticeUserAnswers = {}; // key: `${topicId}_${exIdx}_${qIdx}`
let selfPracticeSubmitted = {}; // key: `${topicId}_${exIdx}` -> true when graded in current session

const SP_COMPLETED_KEY = 'vstep_sp_completed_v1';
function loadSpCompleted() {
    try {
        const raw = localStorage.getItem(SP_COMPLETED_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (_) {
        return {};
    }
}
function saveSpCompleted(map) {
    try { localStorage.setItem(SP_COMPLETED_KEY, JSON.stringify(map)); } catch (_) {}
}
let selfPracticeCompleted = loadSpCompleted(); // key: `${topicId}_${exIdx}` -> { score, total }

function escapeSpAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function stripSpExPrefix(title) {
    return String(title || '').replace(/^Bài\s*\d+\s*:\s*/i, '').trim();
}

function formatSpInlineMarks(html) {
    return String(html || '')
        .replace(/<b>([\s\S]*?)<\/b>/gi, '<mark class="sp-mark">$1</mark>')
        .replace(/<u>([\s\S]*?)<\/u>/gi, '<u class="sp-u">$1</u>')
        .replace(/_{3,}/g, '<span class="sp-blank" aria-label="chỗ trống">&nbsp;</span>');
}

function formatSelfQuestionHtml(rawQ, exType) {
    const s = String(rawQ || '').trim();
    if (exType === 'trans') {
        return `<div class="sp-q-prompt sp-q-prompt-trans">${s}</div>`;
    }

    // Pattern 1: "Xác định ... trong câu sau: "Sentence."" or "Thành phần ...? "Sentence.""
    const mTrail = s.match(/^([^"]+?[:?])\s*"(.+)"$/s);
    if (mTrail) {
        return `
            <div class="sp-q-directive">${mTrail[1].trim()}</div>
            <blockquote class="sp-q-quote">${formatSpInlineMarks(mTrail[2].trim())}</blockquote>
        `;
    }

    // Pattern 2: Trong câu "...", <question>  or  Trong câu '...', <question>
    const mLead = s.match(/^Trong câu\s+(?:"([^"]+)"|'([^']+)')\s*,\s*(.+)$/is);
    if (mLead) {
        const quoted = mLead[1] || mLead[2];
        const rest = mLead[3].trim();
        const capRest = rest.charAt(0).toUpperCase() + rest.slice(1);
        return `
            <blockquote class="sp-q-quote">${formatSpInlineMarks(quoted)}</blockquote>
            <div class="sp-q-directive sp-q-directive-after">${formatSpInlineMarks(capRest)}</div>
        `;
    }

    // Pattern 3: Pure English sentence with underlined segments (error identification)
    if (/<u>/i.test(s)) {
        return `<blockquote class="sp-q-quote">${formatSpInlineMarks(s)}</blockquote>`;
    }

    // Pattern 4: Fill-in-the-blank or standard prompt
    return `<div class="sp-q-prompt">${formatSpInlineMarks(s)}</div>`;
}

function isSelfSentenceExercise(ex) {
    const title = String((ex && ex.title) || '');
    return /dịch câu/i.test(title) || !/cụm|phrase/i.test(title);
}

function updateSelfCompletionBadges(exKey, score, total) {
    const statusEl = document.querySelector(`.sp-ex-card.active .sp-ex-status`);
    if (statusEl) {
        statusEl.className = 'sp-ex-status done';
        statusEl.textContent = `✓ ${score}/${total}`;
    }
    const cardEl = document.querySelector('.sp-ex-card.active');
    if (cardEl) cardEl.classList.add('completed');
    const heroNum = document.querySelector('.sp-hero-stat-num');
    if (heroNum) {
        const totalEx = selfPracticeTopics.reduce((s, t) => s + ((selfPracticeData[t.id] || []).length), 0);
        const doneEx = Object.keys(selfPracticeCompleted).filter(k => {
            const [tid, idxStr] = k.split('_');
            return selfPracticeData[tid] && selfPracticeData[tid][Number(idxStr)];
        }).length;
        heroNum.textContent = `${doneEx} / ${totalEx}`;
    }
}

function countSelfAnswered(topicId, exIdx, curEx) {
    if (!curEx || !curEx.questions) return 0;
    return curEx.questions.reduce((acc, _, qIdx) => {
        const val = selfPracticeUserAnswers[`${topicId}_${exIdx}_${qIdx}`];
        if (curEx.type === 'mcq') return acc + (val !== null && val !== undefined ? 1 : 0);
        return acc + (String(val || '').trim().length > 0 ? 1 : 0);
    }, 0);
}

function updateSelfProgressUI(topicId, exIdx) {
    const curEx = (selfPracticeData[topicId] || [])[exIdx];
    if (!curEx) return;
    const total = curEx.questions.length;
    const done = countSelfAnswered(topicId, exIdx, curEx);
    const lbl = document.getElementById('sp-progress-label');
    const bar = document.getElementById('sp-progress-fill');
    if (lbl) lbl.textContent = `Đã làm ${done}/${total} câu`;
    if (bar) bar.style.width = `${Math.round((done / Math.max(total, 1)) * 100)}%`;
}

window.getTopicStatus = function(topicId) {
    const sName = (localStorage.getItem('studentName') || document.getElementById('student-name')?.value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').trim();
    const sClass = (localStorage.getItem('studentClass') || document.getElementById('student-class')?.value || '').toLowerCase().replace(/^(lop|lớp)\s*/i, '').replace(/\s+/g, '').trim();

    if (typeof window.isGiaTueUser === 'function' && window.isGiaTueUser(sName, sClass)) {
        return 'unlocked';
    }
    if (typeof window._getCachedBwUnlockTopics === 'function') {
        const remoteTopics = window._getCachedBwUnlockTopics(sClass.toUpperCase());
        if (Array.isArray(remoteTopics)) return remoteTopics.includes(topicId) ? 'unlocked' : 'locked';
    }
    const masterPasses = ['gv', 'ptmn', 'teacher', 'admin', 'cb206', 'cb211', 'cb210', 'missnguyet2026', 'cb212', 'cb213', 'cb219', 'onb103', 'b212'];
    if (masterPasses.includes(sClass)) {
        return 'unlocked';
    }
    if (sClass === 'cb220') {
        return ['components', 'structures', 'nouns', 'pronouns', 'verbs', 'prepositions', 'adjectives', 'adverbs'].includes(topicId) ? 'unlocked' : 'locked';
    }
    if (typeof topicsData !== 'undefined') {
        const t1 = topicsData.find(t => t.id === topicId);
        if (t1) return t1.status;
    }
    if (typeof chapter2TopicsData !== 'undefined') {
        const t2 = chapter2TopicsData.find(t => t.id === topicId);
        if (t2) return t2.status;
    }
    return 'locked';
};

window.renderSelfPracticeView = function() {
    if (typeof window.applyClassPermissions === 'function') {
        window.applyClassPermissions();
    }
    let currentStatus = window.getTopicStatus ? window.getTopicStatus(currentSelfTopicId) : 'locked';
    if (currentStatus === 'locked') {
        const firstUnlocked = selfPracticeTopics.find(t => (window.getTopicStatus ? window.getTopicStatus(t.id) : 'locked') === 'unlocked');
        if (firstUnlocked) {
            currentSelfTopicId = firstUnlocked.id;
            currentStatus = 'unlocked';
        }
    }

    const totalExercisesAll = selfPracticeTopics.reduce((sum, t) => sum + ((selfPracticeData[t.id] || []).length), 0);
    const totalCompletedAll = Object.keys(selfPracticeCompleted).filter(k => {
        const [tid, idxStr] = k.split('_');
        return selfPracticeData[tid] && selfPracticeData[tid][Number(idxStr)];
    }).length;

    const renderChapterGroup = (chapterLabel, list) => `
        <div class="sp-topic-group">
            <span class="sp-topic-group-lbl">${chapterLabel}</span>
            <div class="sp-topic-pills">
                ${list.map(t => {
                    const status = window.getTopicStatus ? window.getTopicStatus(t.id) : 'locked';
                    const isLocked = (status === 'locked');
                    const isActive = (currentSelfTopicId === t.id);
                    const exList = selfPracticeData[t.id] || [];
                    const doneCnt = exList.reduce((acc, _, i) => acc + (selfPracticeCompleted[`${t.id}_${i}`] ? 1 : 0), 0);
                    const shortTitle = t.title.replace(/^\d+\.\s*/, '').replace(/\s*\([^)]+\)\s*$/, '').trim();
                    return `
                        <button type="button" onclick="window.switchSelfTopic('${t.id}')" class="sp-topic-pill ${isActive ? 'active' : ''} ${isLocked ? 'locked' : ''}">
                            <span class="sp-topic-ico">${t.icon}</span>
                            <span class="sp-topic-name">${shortTitle}</span>
                            ${isLocked
                                ? '<span class="sp-topic-badge lock">🔒</span>'
                                : (doneCnt > 0 ? `<span class="sp-topic-badge ${doneCnt === exList.length ? 'full' : 'part'}">${doneCnt}/${exList.length}</span>` : '')}
                        </button>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    const ch1Topics = selfPracticeTopics.filter(t => t.chapter === 'Chương 1');
    const ch2Topics = selfPracticeTopics.filter(t => t.chapter !== 'Chương 1');

    const curTopic = selfPracticeTopics.find(t => t.id === currentSelfTopicId) || selfPracticeTopics[0];
    const exercises = selfPracticeData[currentSelfTopicId] || [];
    if (currentSelfExerciseIdx >= exercises.length) currentSelfExerciseIdx = 0;
    const curEx = exercises[currentSelfExerciseIdx] || exercises[0];
    const curTopicDone = exercises.reduce((acc, _, i) => acc + (selfPracticeCompleted[`${currentSelfTopicId}_${i}`] ? 1 : 0), 0);
    const curExKey = `${currentSelfTopicId}_${currentSelfExerciseIdx}`;
    const isSubmittedSession = !!selfPracticeSubmitted[curExKey];

    const exTabsHtml = exercises.map((ex, idx) => {
        const comp = selfPracticeCompleted[`${currentSelfTopicId}_${idx}`];
        const isActive = currentSelfExerciseIdx === idx;
        const typeLbl = ex.type === 'trans' ? 'Dịch câu' : 'Trắc nghiệm';
        const shortName = stripSpExPrefix(ex.title);
        return `
            <button type="button" onclick="window.switchSelfExercise(${idx})" class="sp-ex-card ${isActive ? 'active' : ''} ${comp ? 'completed' : ''}">
                <div class="sp-ex-card-top">
                    <span class="sp-ex-num">Bài ${idx + 1}</span>
                    ${comp
                        ? `<span class="sp-ex-status done">✓ ${comp.score}/${comp.total}</span>`
                        : `<span class="sp-ex-status ${ex.type}">${typeLbl}</span>`}
                </div>
                <div class="sp-ex-card-title">${shortName}</div>
            </button>
        `;
    }).join('');

    const answeredCount = countSelfAnswered(currentSelfTopicId, currentSelfExerciseIdx, curEx);
    const totalQ = curEx ? curEx.questions.length : 0;
    const progressPct = Math.round((answeredCount / Math.max(totalQ, 1)) * 100);
    const requireSentenceForm = curEx ? isSelfSentenceExercise(curEx) : true;

    let questionsHtml = '';
    if (curEx && curEx.type === 'mcq') {
        questionsHtml = curEx.questions.map((q, qIdx) => {
            const ansKey = `${currentSelfTopicId}_${currentSelfExerciseIdx}_${qIdx}`;
            const userChoice = selfPracticeUserAnswers[ansKey];
            const hasAns = userChoice !== null && userChoice !== undefined;
            const isSingleCol = q.options.some(opt => String(opt).length > 52);
            let cardState = hasAns ? 'answered' : '';
            if (isSubmittedSession && hasAns) {
                cardState = userChoice === q.a ? 'state-correct' : 'state-wrong';
            }
            return `
                <div class="quiz-item sp-q-card ${cardState}" id="self_qcard_${qIdx}">
                    <div class="sp-q-head">
                        <span class="sp-q-num">Câu ${qIdx + 1}</span>
                        <div class="sp-q-body">${formatSelfQuestionHtml(q.q, 'mcq')}</div>
                    </div>
                    <div class="sp-opt-grid ${isSingleCol ? 'single-col' : ''}">
                        ${q.options.map((opt, optIdx) => {
                            let cls = '';
                            if (isSubmittedSession && hasAns) {
                                if (optIdx === q.a) cls = 'opt-correct';
                                else if (optIdx === userChoice) cls = 'opt-wrong';
                            } else if (userChoice === optIdx) {
                                cls = 'selected';
                            }
                            return `
                                <button type="button" id="self_opt_${qIdx}_${optIdx}" class="sp-opt-btn ${cls}" onclick="window.selectSelfOption('${currentSelfTopicId}', ${currentSelfExerciseIdx}, ${qIdx}, ${optIdx})">
                                    <span class="sp-opt-key">${String.fromCharCode(65 + optIdx)}</span>
                                    <span class="sp-opt-text">${opt}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                    <div id="self_exp_${qIdx}" class="sp-exp-box" style="display: none;"></div>
                </div>
            `;
        }).join('');
    } else if (curEx && curEx.type === 'trans') {
        const placeholderText = requireSentenceForm
            ? 'Nhập bản dịch tiếng Anh đầy đủ (viết hoa đầu câu, không viết tắt, có dấu chấm cuối câu)...'
            : 'Nhập cụm danh từ tiếng Anh hoàn chỉnh (không viết tắt)...';
        questionsHtml = curEx.questions.map((q, qIdx) => {
            const ansKey = `${currentSelfTopicId}_${currentSelfExerciseIdx}_${qIdx}`;
            const userVal = selfPracticeUserAnswers[ansKey] || '';
            const hasAns = String(userVal).trim().length > 0;
            return `
                <div class="quiz-item sp-q-card ${hasAns ? 'answered' : ''}" id="self_qcard_${qIdx}">
                    <div class="sp-q-head">
                        <span class="sp-q-num">Câu ${qIdx + 1}</span>
                        <div class="sp-q-body">${formatSelfQuestionHtml(q.q, 'trans')}</div>
                    </div>
                    <div class="sp-trans-wrap">
                        <textarea rows="2" id="self_trans_input_${qIdx}" class="sp-textarea" placeholder="${placeholderText}" oninput="window.saveSelfTransInput('${currentSelfTopicId}', ${currentSelfExerciseIdx}, ${qIdx}, this.value)">${escapeSpAttr(userVal)}</textarea>
                        ${q.hint ? `
                            <div class="sp-q-tools">
                                <button type="button" class="sp-hint-toggle" onclick="const h = document.getElementById('self_hint_${qIdx}'); const open = h.style.display === 'none'; h.style.display = open ? 'block' : 'none'; this.innerHTML = open ? '🙈 Ẩn gợi ý từ vựng' : '💡 Xem gợi ý từ vựng';">
                                    💡 Xem gợi ý từ vựng
                                </button>
                            </div>
                            <div id="self_hint_${qIdx}" class="sp-hint-box" style="display: none;">
                                <span class="sp-hint-lbl">Từ vựng gợi ý:</span> ${q.hint}
                            </div>
                        ` : ''}
                    </div>
                    <div id="self_exp_${qIdx}" class="sp-exp-box" style="display: none;"></div>
                </div>
            `;
        }).join('');
    }

    contentWrapper.innerHTML = `
        <div class="content-fade-in sp-shell">
            <!-- HERO BANNER -->
            <div class="sp-hero">
                <div>
                    <div class="sp-hero-eyebrow"><i class="fa-solid fa-layer-group"></i> NGÂN HÀNG BÀI TẬP CHUẨN VSTEP</div>
                    <h1 class="sp-hero-title">Tự luyện tập tổng hợp</h1>
                    <p class="sp-hero-sub">9 chủ điểm trọng tâm (Chương 1 &amp; Chương 2) • ${totalExercisesAll} bài luyện tập ngắn (5 câu/bài) củng cố kiến thức viết câu học thuật.</p>
                </div>
                <div class="sp-hero-stat">
                    <div class="sp-hero-stat-num">${totalCompletedAll} / ${totalExercisesAll}</div>
                    <div class="sp-hero-stat-lbl">Bài đã hoàn thành</div>
                </div>
            </div>

            <!-- MENU CHỌN CHỦ ĐIỂM THEO CHƯƠNG -->
            <div class="sp-topic-nav">
                ${renderChapterGroup('Chương 1', ch1Topics)}
                ${renderChapterGroup('Chương 2', ch2Topics)}
            </div>

            <!-- PANEL CHỦ ĐIỂM & 5 BÀI TẬP -->
            <div class="sp-topic-panel">
                <div class="sp-topic-head">
                    <div>
                        <span class="sp-chapter-pill">${curTopic.chapter}</span>
                        <h2 class="sp-topic-title">${curTopic.title}</h2>
                        <p class="sp-topic-desc">${curTopic.desc}</p>
                    </div>
                    <div class="sp-topic-progress-chip">
                        <span>Hoàn thành</span>
                        <strong>${curTopicDone}/${exercises.length} bài</strong>
                    </div>
                </div>
                <div class="sp-ex-grid">
                    ${exTabsHtml}
                </div>
            </div>

            <!-- TRA CỨU NHANH MODAL VERBS (CHỈ HIỆN Ở VERBS BÀI 3) -->
            ${(currentSelfTopicId === 'verbs' && currentSelfExerciseIdx === 2 && currentStatus !== 'locked') ? `
                <div class="sp-ref-banner">
                    <div class="sp-ref-head">
                        <span>📖 Tra cứu nhanh: 14 Động từ khiếm khuyết (B1 Level)</span>
                        <button type="button" class="sp-ref-btn" onclick="const box = document.getElementById('self-quick-modal-ref'); const open = box.style.display === 'none'; box.style.display = open ? 'block' : 'none'; this.textContent = open ? '🔼 Thu gọn bảng tra cứu' : '💡 Xem bảng tra cứu';">
                            💡 Xem bảng tra cứu
                        </button>
                    </div>
                    <div id="self-quick-modal-ref" class="sp-ref-body" style="display: none;">
                        <a href="modal_verbs_b1.jpg" target="_blank" title="Nhấp để xem ảnh lớn">
                            <img src="modal_verbs_b1.jpg?v=20261125" alt="Bảng Động từ khiếm khuyết">
                        </a>
                        <div class="sp-ref-caption">🔍 Nhấp vào ảnh để xem kích thước lớn</div>
                    </div>
                </div>
            ` : ''}

            <!-- KHU VỰC LÀM BÀI -->
            ${currentStatus === 'locked' ? `
                <div class="sp-locked-card">
                    <div class="sp-locked-ico">🔒</div>
                    <h3>Chủ điểm này chưa được mở khóa</h3>
                    <p>Bạn cần mở khóa bài học lý thuyết hoặc nhập mã lớp tương ứng để làm bài tự luyện tập của chủ điểm này.</p>
                    <button type="button" class="fr-btn-primary" onclick="window.switchSelfTopic('${currentSelfTopicId}')">
                        🔑 Nhập Mã Lớp Để Mở Khóa
                    </button>
                </div>
            ` : `
                <div class="sp-work-wrap">
                    <div class="sp-work-toolbar">
                        <div class="sp-work-meta">
                            <div class="sp-work-title-row">
                                <span class="sp-work-type-pill ${curEx.type}">${curEx.type === 'trans' ? '✍️ Dịch câu' : '☑️ Trắc nghiệm'}</span>
                                <h3 class="sp-work-title">${curEx ? curEx.title : ''}</h3>
                            </div>
                            <p class="sp-work-desc">${curEx ? curEx.desc : ''}</p>
                        </div>
                        <div class="sp-work-controls">
                            <div class="sp-prog-box">
                                <span id="sp-progress-label">Đã làm ${answeredCount}/${totalQ} câu</span>
                                <div class="sp-prog-track"><div id="sp-progress-fill" class="sp-prog-fill" style="width: ${progressPct}%;"></div></div>
                            </div>
                            <button type="button" class="fr-btn-ghost sp-reset-btn" onclick="window.resetCurrentSelfExercise()" title="Xóa câu trả lời hiện tại để làm lại">
                                <i class="fa-solid fa-rotate-right"></i> Làm lại
                            </button>
                        </div>
                    </div>

                    <div class="sp-q-list">
                        ${questionsHtml}
                    </div>

                    <div class="sp-footer-bar">
                        <button type="button" class="fr-btn-ghost" ${currentSelfExerciseIdx <= 0 ? 'disabled' : ''} onclick="window.switchSelfExercise(${currentSelfExerciseIdx - 1})">
                            ← Bài trước
                        </button>
                        <button type="button" class="fr-btn-primary" onclick="window.submitCurrentSelfExercise()">
                            <i class="fa-solid fa-paper-plane"></i> NỘP BÀI ${currentSelfExerciseIdx + 1}
                        </button>
                        <button type="button" class="fr-btn-ghost" ${currentSelfExerciseIdx >= exercises.length - 1 ? 'disabled' : ''} onclick="window.switchSelfExercise(${currentSelfExerciseIdx + 1})">
                            Bài tiếp theo →
                        </button>
                    </div>
                </div>
            `}
        </div>
    `;
};

window.resetCurrentSelfExercise = function() {
    const curEx = (selfPracticeData[currentSelfTopicId] || [])[currentSelfExerciseIdx];
    if (!curEx) return;
    curEx.questions.forEach((_, qIdx) => {
        delete selfPracticeUserAnswers[`${currentSelfTopicId}_${currentSelfExerciseIdx}_${qIdx}`];
    });
    delete selfPracticeSubmitted[`${currentSelfTopicId}_${currentSelfExerciseIdx}`];
    renderSelfPracticeView();
};

window.switchSelfTopic = function(topicId) {
    if (typeof window.applyClassPermissions === 'function') {
        window.applyClassPermissions();
    }
    const status = window.getTopicStatus ? window.getTopicStatus(topicId) : 'locked';
    if (status === 'locked') {
        const pass = prompt('Chủ điểm này đang bị khóa. Vui lòng nhập mã lớp để mở khóa:');
        if (pass === null) return; // User cancelled
        
        const allPasses = ['missnguyet2026', 'cb206', 'cb210', 'cb211', 'cb213', 'cb219', 'onb103', 'b212', 'cb212'];
        const fullPasses = ['missnguyet2026', 'cb206', 'cb210', 'cb211', 'cb212', 'cb213', 'cb219', 'onb103', 'b212'];
        const topicPasswords = {
            'components': [...allPasses, 'cb220'],
            'structures': [...allPasses, 'cb220'],
            'nouns': [...fullPasses, 'cb220'],
            'pronouns': [...fullPasses, 'cb220'],
            'verbs': [...fullPasses, 'cb220'],
            'adjectives': [...fullPasses, 'cb220'],
            'adverbs': [...fullPasses, 'cb220'],
            'prepositions': [...fullPasses, 'cb220'],
            'conjunctions': fullPasses
        };
        const enteredPass = pass.trim().toLowerCase().replace(/^(lop|lớp)\s*/i, '').replace(/\s+/g, '');
        const validPasses = topicPasswords[topicId] || fullPasses;
        const masterPasses = ['gv', 'ptmn', 'teacher', 'admin', 'cb206', 'cb211', 'cb210', 'missnguyet2026', 'cb212', 'cb213', 'cb219', 'onb103', 'b212'];
        
        if (enteredPass && (validPasses.includes(enteredPass) || masterPasses.includes(enteredPass))) {
            if (typeof topicsData !== 'undefined') {
                topicsData.forEach(t => {
                    const passes = topicPasswords[t.id] || fullPasses;
                    if (passes.includes(enteredPass) || masterPasses.includes(enteredPass)) {
                        t.status = 'unlocked';
                    }
                });
            }
            if (typeof chapter2TopicsData !== 'undefined') {
                chapter2TopicsData.forEach(t => {
                    const passes = topicPasswords[t.id] || fullPasses;
                    if (passes.includes(enteredPass) || masterPasses.includes(enteredPass)) {
                        t.status = 'unlocked';
                    }
                });
            }
            if (typeof window.saveProgress === 'function') window.saveProgress(true);
            alert('🎉 Mở khóa thành công!');
            currentSelfTopicId = topicId;
            currentSelfExerciseIdx = 0;
            renderSelfPracticeView();
        } else {
            if (enteredPass === 'cb220') {
                alert('❌ Lớp CB220 chưa được mở bài tập Từ nối. Các chủ điểm còn lại đã được mở khóa!');
            } else {
                alert('❌ Mật khẩu không đúng!');
            }
        }
        return;
    }
    
    currentSelfTopicId = topicId;
    currentSelfExerciseIdx = 0;
    renderSelfPracticeView();
};

window.switchSelfExercise = function(exIdx) {
    const exercises = selfPracticeData[currentSelfTopicId] || [];
    if (exIdx < 0 || exIdx >= exercises.length) return;
    currentSelfExerciseIdx = exIdx;
    renderSelfPracticeView();
    const panel = document.querySelector('.sp-work-wrap');
    if (panel && typeof panel.scrollIntoView === 'function') {
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

window.selectSelfOption = function(topicId, exIdx, qIdx, optIdx) {
    const ansKey = `${topicId}_${exIdx}_${qIdx}`;
    selfPracticeUserAnswers[ansKey] = optIdx;
    delete selfPracticeSubmitted[`${topicId}_${exIdx}`];

    const curEx = selfPracticeData[topicId][exIdx];
    for (let i = 0; i < curEx.questions[qIdx].options.length; i++) {
        const btn = document.getElementById(`self_opt_${qIdx}_${i}`);
        if (btn) {
            btn.classList.remove('selected', 'opt-correct', 'opt-wrong');
            if (i === optIdx) btn.classList.add('selected');
        }
    }
    const card = document.getElementById(`self_qcard_${qIdx}`);
    if (card) {
        card.classList.remove('state-correct', 'state-wrong');
        card.classList.add('answered');
    }
    const expDiv = document.getElementById(`self_exp_${qIdx}`);
    if (expDiv) expDiv.style.display = 'none';
    updateSelfProgressUI(topicId, exIdx);
};

window.saveSelfTransInput = function(topicId, exIdx, qIdx, val) {
    const ansKey = `${topicId}_${exIdx}_${qIdx}`;
    selfPracticeUserAnswers[ansKey] = val;
    const card = document.getElementById(`self_qcard_${qIdx}`);
    if (card) {
        card.classList.remove('state-correct', 'state-wrong', 'state-near');
        card.classList.toggle('answered', String(val || '').trim().length > 0);
    }
    const expDiv = document.getElementById(`self_exp_${qIdx}`);
    if (expDiv) expDiv.style.display = 'none';
    updateSelfProgressUI(topicId, exIdx);
};

window.checkSelfTransSingle = async function(qIdx) {
    const curEx = selfPracticeData[currentSelfTopicId][currentSelfExerciseIdx];
    const q = curEx.questions[qIdx];
    const ansKey = `${currentSelfTopicId}_${currentSelfExerciseIdx}_${qIdx}`;
    const expDiv = document.getElementById(`self_exp_${qIdx}`);
    const requireSentenceForm = isSelfSentenceExercise(curEx);

    return window.VstepSmartGrader.gradeAndRenderSingle({
        expEl: expDiv,
        item: {
            userRaw: selfPracticeUserAnswers[ansKey] || '',
            prompt: q.q || '',
            validAnswers: q.a,
            requireSentenceForm,
            topicHint: curEx.title || currentSelfTopicId
        },
        validAnswers: q.a,
        okMessage: requireSentenceForm
            ? '✅ <b>Chính xác!</b> Bạn dịch câu rất chuẩn xác.'
            : '✅ <b>Chính xác!</b> Cụm từ chuẩn xác.'
    });
};

window.submitCurrentSelfExercise = async function() {
    const curEx = selfPracticeData[currentSelfTopicId][currentSelfExerciseIdx];
    const exKey = `${currentSelfTopicId}_${currentSelfExerciseIdx}`;
    let correctCount = 0;

    if (curEx.type === 'mcq') {
        const missing = curEx.questions.some((_, qIdx) => {
            const val = selfPracticeUserAnswers[`${exKey}_${qIdx}`];
            return val === null || val === undefined;
        });
        if (missing) {
            alert("Vui lòng hoàn thành tất cả các câu trước khi nộp bài!");
            return;
        }

        curEx.questions.forEach((q, qIdx) => {
            const userChoice = selfPracticeUserAnswers[`${exKey}_${qIdx}`];
            const expDiv = document.getElementById(`self_exp_${qIdx}`);
            const card = document.getElementById(`self_qcard_${qIdx}`);
            const isCorrect = userChoice === q.a;
            if (isCorrect) correctCount++;

            q.options.forEach((_, optIdx) => {
                const btn = document.getElementById(`self_opt_${qIdx}_${optIdx}`);
                if (!btn) return;
                btn.classList.remove('selected', 'opt-correct', 'opt-wrong');
                if (optIdx === q.a) btn.classList.add('opt-correct');
                else if (optIdx === userChoice) btn.classList.add('opt-wrong');
            });

            if (card) {
                card.classList.remove('answered', 'state-correct', 'state-wrong');
                card.classList.add(isCorrect ? 'state-correct' : 'state-wrong');
            }
            if (expDiv) {
                expDiv.style.display = 'block';
                expDiv.className = `sp-exp-box ${isCorrect ? 'ok' : 'bad'}`;
                expDiv.innerHTML = isCorrect
                    ? `✅ <b>Chính xác!</b> ${q.exp}`
                    : `❌ <b>Chưa chính xác!</b> Đáp án đúng là <b>${String.fromCharCode(65 + q.a)}. ${q.options[q.a]}</b>.<br>${q.exp}`;
            }
        });

        selfPracticeSubmitted[exKey] = true;
        selfPracticeCompleted[exKey] = { score: correctCount, total: curEx.questions.length };
        saveSpCompleted(selfPracticeCompleted);
        updateSelfCompletionBadges(exKey, correctCount, curEx.questions.length);
        window.showExerciseResult(correctCount, curEx.questions.length, `KẾT QUẢ: ${curEx.title.toUpperCase()}`);
    } else if (curEx.type === 'trans') {
        const requireSentenceForm = isSelfSentenceExercise(curEx);
        const out = await window.VstepSmartGrader.gradeAndSubmitBatch({
            items: curEx.questions.map((q, qIdx) => ({
                userRaw: selfPracticeUserAnswers[`${exKey}_${qIdx}`] || '',
                prompt: q.q || '',
                validAnswers: q.a,
                requireSentenceForm,
                topicHint: curEx.title || currentSelfTopicId
            })),
            getExpEl: qIdx => document.getElementById(`self_exp_${qIdx}`),
            getInputEl: qIdx => document.getElementById(`self_trans_input_${qIdx}`),
            getOpts: () => ({
                okMessage: requireSentenceForm
                    ? '✅ <b>Chính xác!</b> Bạn dịch câu rất chuẩn xác.'
                    : '✅ <b>Chính xác!</b> Cụm từ chuẩn xác.'
            }),
            incompleteMsg: "Vui lòng hoàn thành tất cả các câu trước khi nộp bài!",
            title: `KẾT QUẢ: ${curEx.title.toUpperCase()}`
        });
        if (out && typeof out.correctCount === 'number') {
            (out.results || []).forEach((res, qIdx) => {
                const card = document.getElementById(`self_qcard_${qIdx}`);
                if (!card || !res) return;
                card.classList.remove('answered', 'state-correct', 'state-near', 'state-wrong');
                card.classList.add(res.isFullyValid ? 'state-correct' : (res.isContentCorrect ? 'state-near' : 'state-wrong'));
            });
            selfPracticeSubmitted[exKey] = true;
            selfPracticeCompleted[exKey] = { score: out.correctCount, total: out.total };
            saveSpCompleted(selfPracticeCompleted);
            updateSelfCompletionBadges(exKey, out.correctCount, out.total);
        }
    }
};
