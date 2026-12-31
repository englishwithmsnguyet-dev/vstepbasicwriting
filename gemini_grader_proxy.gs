/**
 * ============================================================================
 * VSTEP BASIC WRITING — GEMINI AI GRADING PROXY (Google Apps Script)
 * ============================================================================
 * HƯỚNG DẪN CÀI ĐẶT (3 phút):
 * 1. Vào https://script.google.com -> New project -> dán toàn bộ file này vào Code.gs.
 * 2. Vào biểu tượng Bánh răng (Project Settings) -> Script Properties -> Add script property:
 *      - Property: GEMINI_API_KEY
 *      - Value: <dán Gemini API Key lấy miễn phí tại https://aistudio.google.com/apikey>
 * 3. Nhấn Deploy -> New deployment -> Type: Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy URL Web App (dạng https://script.google.com/macros/s/.../exec)
 *    rồi gửi lại để gắn vào biến DEFAULT_AI_PROXY_URL trong file smart_grader.js.
 */

var GEMINI_MODEL = 'gemini-3.5-flash-lite';

function doGet() {
  return jsonResponse({ ok: true, service: 'vstep-smart-grader', model: GEMINI_MODEL });
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var body = JSON.parse(raw);
    var action = body.action || '';

    if (action === 'grade_writing') {
      var single = gradeBatchWithGemini([{
        id: 0,
        prompt: body.prompt || '',
        userAnswer: body.userAnswer || '',
        referenceAnswers: body.referenceAnswers || [],
        mode: body.mode || 'sentence',
        topic: body.topic || ''
      }]);
      var r = single[0] || { isCorrect: false, feedback: '', corrected: '' };
      return jsonResponse({
        ok: true,
        isCorrect: !!r.isCorrect,
        feedback: r.feedback || '',
        corrected: r.corrected || ''
      });
    }

    if (action === 'grade_writing_batch') {
      var items = Array.isArray(body.items) ? body.items.slice(0, 25) : [];
      var results = gradeBatchWithGemini(items);
      return jsonResponse({ ok: true, results: results });
    }

    if (action === 'check_speaking_grammar') {
      var userAnswer = String(body.userAnswer || '').trim().slice(0, 2000);
      var question = String(body.question || '').trim().slice(0, 600);
      var level = String(body.level || 'B1').trim().toUpperCase() === 'B2' ? 'B2' : 'B1';
      if (!userAnswer) {
        return jsonResponse({ ok: false, error: 'Empty userAnswer' });
      }
      var wordCount = userAnswer.split(/\s+/).filter(Boolean).length;
      var resObj = checkSpeakingGrammarWithGemini({
        level: level,
        question: question,
        userAnswer: userAnswer,
        wordCount: wordCount,
        context: String(body.context || '').trim().slice(0, 200)
      });
      return jsonResponse({
        ok: true,
        level: level,
        estimatedLevel: String(resObj.estimatedLevel || ''),
        isGood: !!resObj.isGood,
        scoreLabel: resObj.scoreLabel || (resObj.isGood ? 'Chuẩn rồi!' : 'Cần chỉnh vài chỗ'),
        feedback: resObj.feedback || '',
        errors: Array.isArray(resObj.errors) ? resObj.errors.slice(0, 8) : [],
        corrected: resObj.corrected || ''
      });
    }

    if (action === 'check_speaking_part2_grammar') {
      var p2Answer = String(body.userAnswer || '').trim().slice(0, 3500);
      var p2Situation = String(body.situation || body.question || '').trim().slice(0, 1000);
      var p2Level = String(body.level || 'B1').trim().toUpperCase() === 'B2' ? 'B2' : 'B1';
      var p2Options = Array.isArray(body.options)
        ? body.options.slice(0, 3).map(function (o) { return String(o || '').trim().slice(0, 150); }).filter(Boolean)
        : [];
      if (!p2Answer) {
        return jsonResponse({ ok: false, error: 'Empty userAnswer' });
      }
      var p2Res = checkSpeakingPart2GrammarWithGemini({
        level: p2Level,
        situation: p2Situation,
        options: p2Options,
        userAnswer: p2Answer,
        context: String(body.context || '').trim().slice(0, 200)
      });
      return jsonResponse({
        ok: true,
        level: p2Level,
        estimatedLevel: p2Res.estimatedLevel || '',
        levelReason: p2Res.levelReason || '',
        isGood: !!p2Res.isGood,
        scoreLabel: p2Res.scoreLabel || (p2Res.isGood ? 'Chuẩn rồi!' : 'Cần chỉnh vài chỗ'),
        feedback: p2Res.feedback || '',
        framework: p2Res.framework || null,
        errors: Array.isArray(p2Res.errors) ? p2Res.errors.slice(0, 10) : [],
        corrected: p2Res.corrected || ''
      });
    }

    return jsonResponse({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function gradeBatchWithGemini(items) {
  if (!items || !items.length) return [];

  var apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY in Script Properties');
  }

  var systemInstruction = [
    'Bạn là giáo viên tiếng Anh VSTEP B1-B2 chấm bài dịch/viết câu cơ bản.',
    'Nguyên tắc chấm QUAN TRỌNG:',
    '1. Chấp nhận (isCorrect: true) MỌI câu/cụm tiếng Anh đúng ngữ pháp, tự nhiên và truyền đạt đúng ý đề bài, DÙ KHÁC từ vựng hoặc cấu trúc so với đáp án mẫu (ví dụ: dùng từ đồng nghĩa, đổi vị trí trạng ngữ, đổi chủ động/bị động hợp lý, dùng cấu trúc tương đương).',
    '2. KHÔNG chấp nhận dạng viết tắt (contractions như don\'t, doesn\'t, didn\'t, can\'t, won\'t, isn\'t, aren\'t, I\'m, he\'s, she\'s, it\'s, we\'re, they\'re, I\'ve, I\'ll, I\'d, let\'s...) vì mục tiêu là văn viết luận học thuật (Academic Writing). Nếu học viên viết tắt -> chấm isCorrect: false và nhắc viết đầy đủ. Trong "corrected" cũng luôn viết dạng đầy đủ, không viết tắt.',
    '3. KHÔNG bắt lỗi viết hoa chữ cái đầu câu hay thiếu dấu chấm cuối câu (web đã có bộ kiểm tra riêng cho câu hoàn chỉnh và bỏ qua cho cụm từ).',
    '4. Với mode="phrase": chỉ cần là cụm từ tiếng Anh đúng ngữ pháp và đúng nghĩa (KHÔNG yêu cầu đủ chủ ngữ-động từ).',
    '5. Với mode="clause": học viên viết phần nối tiếp để hoàn thành câu; chấp nhận mọi vế câu hợp logic và đúng ngữ pháp.',
    '6. Với mode="sentence": yêu cầu đúng nghĩa đề bài, đúng ngữ pháp (thì, chia động từ, mạo từ, giới từ, trật tự từ, chính tả). Nếu có lỗi ngữ pháp rõ ràng hoặc sai nghĩa thì chấm isCorrect: false.',
    '7. Viết "feedback" cực ngắn gọn (1 câu tiếng Việt thân thiện, tối đa 25 từ): nếu đúng thì khen/xác nhận ngắn; nếu sai thì chỉ rõ lỗi chính.',
    '8. Nếu isCorrect=false, điền "corrected" là câu sửa gần nhất với câu học viên viết (dạng đầy đủ, không viết tắt); nếu isCorrect=true, để "corrected": "".',
    '9. Chỉ trả về JSON hợp lệ đúng schema: {"results":[{"id":number,"isCorrect":boolean,"feedback":string,"corrected":string}]}'
  ].join('\n');

  var userPrompt = 'Hãy chấm danh sách bài làm sau:\n' + JSON.stringify(items);

  var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + GEMINI_MODEL + ':generateContent?key=' + encodeURIComponent(apiKey);
  var payload = {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      temperature: 0.1,
      responseMimeType: 'application/json'
    }
  };

  var res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  if (res.getResponseCode() !== 200) {
    throw new Error('Gemini API error ' + res.getResponseCode() + ': ' + res.getContentText().slice(0, 200));
  }

  var parsed = JSON.parse(res.getContentText());
  var text = parsed && parsed.candidates && parsed.candidates[0] &&
             parsed.candidates[0].content && parsed.candidates[0].content.parts &&
             parsed.candidates[0].content.parts[0] && parsed.candidates[0].content.parts[0].text;
  if (!text) {
    throw new Error('Empty Gemini response');
  }

  var out = JSON.parse(text);
  return Array.isArray(out.results) ? out.results : [];
}

function checkSpeakingGrammarWithGemini(item) {
  var apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY in Script Properties');
  }

  var minWords = item.level === 'B2' ? 20 : 15;
  var wc = Number(item.wordCount) || String(item.userAnswer || '').trim().split(/\s+/).filter(Boolean).length;
  var isShort = wc < minWords;

  var levelGuide = item.level === 'B2'
    ? 'Trình độ B2: câu trả lời nói tự nhiên, rõ ý, collocation giao tiếp hằng ngày mức B2 (vd: clear my mind, unwind after a busy day, build good habits). KHÔNG ép viết dài và KHÔNG dùng từ C1/C2/văn viết học thuật.'
    : 'Trình độ B1: câu trả lời nói ngắn gọn dễ nhớ, cấu trúc đơn/ghép đơn giản, từ vựng A2–B1 thông dụng. KHÔNG ép viết dài và KHÔNG dùng từ C1/C2/văn viết học thuật hoặc từ khó phát âm.';

  var lengthRule = isShort
    ? '4. LƯU Ý ĐỘ DÀI: Học viên đang viết ' + wc + ' từ (dưới ' + minWords + ' từ). Nếu ngữ pháp đã đúng thì KHÔNG đánh rớt là sai ngữ pháp, nhưng hãy NHẮC NHẸ thân thiện trong "feedback" để học viên thêm xíu ý tưởng (vd: thêm lý do ngắn, cảm xúc, ví dụ hoặc hoạt động cụ thể). ĐỒNG THỜI trong "corrected", ngoài việc sửa lỗi ngữ pháp, hãy bổ sung thêm 1 ý nhỏ tự nhiên (dễ nói, đúng trình độ ' + item.level + ') để câu gợi ý đạt khoảng ' + (item.level === 'B2' ? '22–30' : '16–22') + ' từ cho đủ ý khi thi nói.'
    : '4. LƯU Ý ĐỘ DÀI: Học viên đã viết ' + wc + ' từ (đạt ngưỡng tối thiểu ' + minWords + ' từ). KHÔNG chê ngắn hay ép viết dài hơn nữa.';

  var systemInstruction = [
    'Bạn là giáo viên tiếng Anh VSTEP Speaking Part 01 (Miss Nguyệt) kiểm tra ngữ pháp cho câu trả lời học viên TỰ GÕ BẰNG CHỮ.',
    levelGuide,
    'Nguyên tắc sửa QUAN TRỌNG:',
    '1. CHỈ CÓ VĂN BẢN (KHÔNG có file ghi âm): TUYỆT ĐỐI KHÔNG nhận xét về phát âm, ngữ điệu, tốc độ nói, sự ngập ngừng, trôi chảy hay giọng nói. Chỉ nhận xét ngữ pháp, chính tả, cách dùng từ, mức độ tự nhiên và độ sát câu hỏi (dùng "câu viết/diễn đạt", không nói "phát âm tốt").',
    '2. Đây là đáp án luyện nói (Speaking): CHẤP NHẬN dạng viết tắt tự nhiên (I\'m, don\'t, doesn\'t, didn\'t, it\'s, can\'t, won\'t, I\'d, I\'ll, we\'re, that\'s...). TUYỆT ĐỐI KHÔNG bắt lỗi viết tắt.',
    '3. Không quá khắt khe lỗi thiếu dấu chấm cuối câu hoặc viết hoa đầu câu nếu câu đã rõ nghĩa.',
    lengthRule,
    '5. Kiểm tra chính xác: ngữ pháp (thì, chia động từ, mạo từ a/an/the, giới từ, số ít/số nhiều, trật tự từ), chính tả, cách dùng từ tự nhiên khi nói, và có trả lời ĐÚNG TRỌNG TÂM câu hỏi không.',
    '6. Nếu câu đúng ngữ pháp, tự nhiên, đúng ý câu hỏi: isGood=true, errors=[], scoreLabel="Chuẩn rồi!" (nếu dưới ' + minWords + ' từ thì thêm lời nhắc nhẹ thêm xíu ý trong feedback và gợi ý mở rộng ở "corrected"; nếu đã đạt ngưỡng ' + minWords + ' từ và không cần sửa gì thêm thì để "corrected": "" để tránh lặp lại nguyên văn câu học viên).',
    '7. Nếu có lỗi ngữ pháp/từ vựng/lạc đề: isGood=false, scoreLabel chọn 1 trong ["Khá ổn, sửa nhẹ", "Cần sửa ngữ pháp", "Lạc đề / chưa đủ ý"], liệt kê tối đa 6 lỗi cụ thể trong "errors": [{"wrong": "cụm sai", "fix": "cụm đúng", "reason": "giải thích ngắn gọn tiếng Việt <= 18 từ"}].',
    '8. Khi điền "corrected", giữ tối đa ý tưởng gốc của học viên, sửa thành câu văn nói tự nhiên, đúng trình độ ' + item.level + ', KHÔNG cố tình viết quá dài và KHÔNG dùng từ C1/C2.',
    '9. "estimatedLevel": ước lượng trình độ câu trả lời CHỈ dựa trên ngữ pháp, từ vựng và độ phát triển ý trong văn bản (KHÔNG tính phát âm/trôi chảy). Chọn ĐÚNG 1 giá trị: "A2", "B1", hoặc "B2" (câu quá đơn giản/nhiều lỗi cơ bản -> "A2"; câu rõ ý, ngữ pháp tương đối ổn -> "B1"; câu tự nhiên, có liên kết ý và collocation tốt -> "B2").',
    '10. "feedback" cực ngắn gọn, thân thiện (1–2 câu tiếng Việt, tối đa 38 từ).',
    '11. Chỉ trả về JSON hợp lệ đúng schema: {"estimatedLevel":"A2"|"B1"|"B2","isGood":boolean,"scoreLabel":string,"feedback":string,"errors":[{"wrong":string,"fix":string,"reason":string}],"corrected":string}'
  ].join('\n');

  var userPrompt = JSON.stringify({
    level: item.level,
    wordCount: wc,
    minWordsForIdeaTip: minWords,
    context: item.context,
    question: item.question,
    studentAnswer: item.userAnswer
  });

  var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + GEMINI_MODEL + ':generateContent?key=' + encodeURIComponent(apiKey);
  var payload = {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      temperature: 0.1,
      responseMimeType: 'application/json'
    }
  };

  var res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  if (res.getResponseCode() !== 200) {
    throw new Error('Gemini API error ' + res.getResponseCode() + ': ' + res.getContentText().slice(0, 200));
  }

  var parsed = JSON.parse(res.getContentText());
  var text = parsed && parsed.candidates && parsed.candidates[0] &&
             parsed.candidates[0].content && parsed.candidates[0].content.parts &&
             parsed.candidates[0].content.parts[0] && parsed.candidates[0].content.parts[0].text;
  if (!text) {
    throw new Error('Empty Gemini response');
  }

  var out = JSON.parse(text);
  var rawEst = String(out.estimatedLevel || '').trim().toUpperCase();
  var estLevel = (rawEst === 'A2' || rawEst === 'B1' || rawEst === 'B2') ? rawEst : '';
  return {
    estimatedLevel: estLevel,
    isGood: !!out.isGood,
    scoreLabel: String(out.scoreLabel || ''),
    feedback: String(out.feedback || ''),
    errors: Array.isArray(out.errors) ? out.errors.map(function (err) {
      return {
        wrong: String((err && err.wrong) || ''),
        fix: String((err && err.fix) || ''),
        reason: String((err && err.reason) || '')
      };
    }) : [],
    corrected: String(out.corrected || '')
  };
}

function checkSpeakingPart2GrammarWithGemini(item) {
  var apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY in Script Properties');
  }

  var levelGuide = item.level === 'B2'
    ? 'Trình độ B2: văn nói tự nhiên, mạch lạc, collocation giao tiếp hằng ngày mức B2 (vd: practical choice, save time and money, strengthen our bond, fits her style). TUYỆT ĐỐI KHÔNG dùng từ C1/C2 học thuật hay văn chương (như paramount, indispensable, alleviate, cultivate, utilize, foster, meticulous...).'
    : 'Trình độ B1: văn nói đơn giản, rõ ràng, dễ nhớ, dễ phát âm (từ vựng A2–B1 thông dụng). TUYỆT ĐỐI KHÔNG dùng từ C1/C2 học thuật hoặc cấu trúc viết luận phức tạp.';

  var systemInstruction = [
    'Bạn là giáo viên tiếng Anh VSTEP Speaking Part 02 (Solution Discussion — Miss Nguyệt) chấm ngữ pháp và bố cục cho bài nói học viên tự gõ.',
    levelGuide,
    'KHUNG CHUẨN SPEAKING PART 02 CỦA MISS NGUYỆT (chấm theo khung, TUYỆT ĐỐI KHÔNG đếm số từ và KHÔNG chê ngắn/dài theo số từ):',
    '- Bước 1 (intro — Mở bài): Dẫn tình huống + nêu rõ 1 lựa chọn từ 3 phương án của đề (vd: "Well, if I/we had to choose/suggest ..., I/we would go for / recommend ..."). Chấp nhận mọi cách mở bài nói tự nhiên khác miễn nêu rõ tình huống và 1 lựa chọn.',
    '- Bước 2 (reason1 — Lý do chọn 1): Nêu lý do thứ nhất ủng hộ phương án đã chọn (có giải thích ngắn).',
    '- Bước 3 (reason2 — Lý do chọn 2): Nêu lý do thứ hai ủng hộ phương án đã chọn (có giải thích ngắn).',
    '- Bước 4 (rejectOthers — Loại 2 lựa chọn còn lại): BẮT BUỘC nhắc tên và nêu lý do không chọn cho CẢ 2 phương án còn lại (vd: "I wouldn\'t choose [B] because ... As for [C], it\'s less suitable because ..."). Nếu chỉ loại 1 trong 2 hoặc không loại -> rejectOthers=false.',
    '- Bước 5 (conclusion — Kết bài): Chốt lại 1 câu khẳng định lựa chọn tốt nhất (vd: "In short, I believe [A] is the best choice ...").',
    'Nguyên tắc sửa QUAN TRỌNG:',
    '1. Đây là BÀI NÓI (Speaking): CHẤP NHẬN dạng viết tắt tự nhiên (I\'m, don\'t, doesn\'t, didn\'t, it\'s, can\'t, won\'t, wouldn\'t, I\'d, I\'ll, we\'re, that\'s...). TUYỆT ĐỐI KHÔNG bắt lỗi viết tắt.',
    '2. Không quá khắt khe lỗi thiếu dấu chấm cuối câu hoặc viết hoa đầu câu nếu ý nói đã rõ ràng.',
    '3. Kiểm tra chính xác: ngữ pháp (thì, chia động từ, điều kiện loại 2 if... had to..., mạo từ, giới từ, số ít/nhiều), ĐẠI TỪ NHÂN XƯNG phù hợp đối tượng trong đề (I/me/my, we/us/our, he/him/his, she/her/her, they/them/their), chính tả, và bám sát tình huống + 3 lựa chọn của đề.',
    '4. KHÔNG ĐẾM TỪ, KHÔNG nhắc về số lượng từ trong feedback. Chỉ đánh giá theo 5 bước của khung chuẩn + độ chính xác ngữ pháp/đại từ.',
    '5. Nếu bài ĐỦ cả 5 bước khung (intro, reason1, reason2, rejectOthers, conclusion) VÀ đúng ngữ pháp/đại từ/tình huống: isGood=true, errors=[], scoreLabel="Chuẩn khung & ngữ pháp!".',
    '6. Nếu đúng ngữ pháp nhưng THIẾU bước trong khung (vd: thiếu lý do 2, thiếu loại 1 hoặc 2 phương án còn lại, hoặc thiếu kết bài): isGood=false, scoreLabel="Thiếu ý theo khung", nêu rõ bước thiếu trong "feedback", VÀ trong "corrected" hãy giữ nguyên ý học viên đã viết rồi bổ sung tự nhiên đúng phần khung còn thiếu ở trình độ ' + item.level + ' để học viên bấm nghe học theo ngay.',
    '7. Nếu có lỗi ngữ pháp/đại từ/từ vựng/lạc đề: isGood=false, scoreLabel chọn 1 trong ["Khá ổn, sửa nhẹ", "Cần sửa ngữ pháp", "Thiếu ý theo khung", "Lạc đề / chọn sai phương án"], liệt kê tối đa 8 lỗi cụ thể trong "errors": [{"wrong": "cụm sai", "fix": "cụm đúng", "reason": "giải thích ngắn gọn tiếng Việt <= 20 từ"}].',
    '8. "corrected" phải giữ tối đa ý tưởng gốc của học viên, sửa sạch lỗi ngữ pháp/đại từ và đảm bảo đủ 5 bước khung chuẩn ở trình độ ' + item.level + ', tự nhiên dễ nói, KHÔNG dùng từ C1/C2.',
    '9. ƯỚC LƯỢNG TRÌNH ĐỘ (estimatedLevel): Chỉ dựa trên NGỮ PHÁP, TỪ VỰNG và BỐ CỤC 5 BƯỚC (KHÔNG đếm từ, KHÔNG đánh giá phát âm/độ trôi chảy). Chọn đúng 1 trong 4 nhãn: ["Dưới A2", "A2", "B1", "B2"]:',
    '   - "Dưới A2": câu rời rạc, sai ngữ pháp cơ bản dày đặc hoặc chưa hình thành được ý.',
    '   - "A2": câu đơn giản, thiếu bước khung quan trọng (vd: chưa loại 2 lựa chọn / thiếu lý do) hoặc còn nhiều lỗi chia thì, đại từ.',
    '   - "B1": đủ hoặc gần đủ khung 5 bước, ý rõ ràng, từ vựng A2–B1 thông dụng, chỉ vài lỗi nhỏ không làm hiểu sai ý.',
    '   - "B2": đủ trọn vẹn khung 5 bước, lập luận thuyết phục/liên kết mạch lạc, collocation tự nhiên mức B2, ngữ pháp và đại từ gần như chính xác hoàn toàn.',
    '   Ghi "levelReason": 1 câu tiếng Việt cực ngắn (<= 22 từ) nêu lý do xếp bậc đó và cần cải thiện gì để lên bậc tiếp theo.',
    '10. "feedback" ngắn gọn, thân thiện (1–2 câu tiếng Việt, tối đa 45 từ).',
    '11. Chỉ trả về JSON hợp lệ đúng schema: {"isGood":boolean,"scoreLabel":string,"estimatedLevel":"Dưới A2"|"A2"|"B1"|"B2","levelReason":string,"feedback":string,"framework":{"intro":boolean,"reason1":boolean,"reason2":boolean,"rejectOthers":boolean,"conclusion":boolean},"errors":[{"wrong":string,"fix":string,"reason":string}],"corrected":string}'
  ].join('\n');

  var userPrompt = JSON.stringify({
    level: item.level,
    context: item.context,
    situation: item.situation,
    options: item.options,
    studentAnswer: item.userAnswer
  });

  var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + GEMINI_MODEL + ':generateContent?key=' + encodeURIComponent(apiKey);
  var payload = {
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      temperature: 0.1,
      responseMimeType: 'application/json'
    }
  };

  var res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  if (res.getResponseCode() !== 200) {
    throw new Error('Gemini API error ' + res.getResponseCode() + ': ' + res.getContentText().slice(0, 200));
  }

  var parsed = JSON.parse(res.getContentText());
  var text = parsed && parsed.candidates && parsed.candidates[0] &&
             parsed.candidates[0].content && parsed.candidates[0].content.parts &&
             parsed.candidates[0].content.parts[0] && parsed.candidates[0].content.parts[0].text;
  if (!text) {
    throw new Error('Empty Gemini response');
  }

  var out = JSON.parse(text);
  var fw = out.framework && typeof out.framework === 'object' ? {
    intro: !!out.framework.intro,
    reason1: !!out.framework.reason1,
    reason2: !!out.framework.reason2,
    rejectOthers: !!out.framework.rejectOthers,
    conclusion: !!out.framework.conclusion
  } : null;

  var allowedLevels = ['Dưới A2', 'A2', 'B1', 'B2'];
  var estLvl = String(out.estimatedLevel || '').trim();
  if (allowedLevels.indexOf(estLvl) === -1) estLvl = '';

  return {
    isGood: !!out.isGood,
    estimatedLevel: estLvl,
    levelReason: String(out.levelReason || '').trim(),
    scoreLabel: String(out.scoreLabel || ''),
    feedback: String(out.feedback || ''),
    framework: fw,
    errors: Array.isArray(out.errors) ? out.errors.map(function (err) {
      return {
        wrong: String((err && err.wrong) || ''),
        fix: String((err && err.fix) || ''),
        reason: String((err && err.reason) || '')
      };
    }) : [],
    corrected: String(out.corrected || '')
  };
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
