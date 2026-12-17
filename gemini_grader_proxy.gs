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

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
