import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const MASTER_SYSTEM_INSTRUCTION = `Bạn là một bậc thầy huyền học tinh thông Đông – Tây: Tử Vi Đẩu Số (Nam phái & Bắc phái), Chiêm Tinh Học Phương Tây (Natal Chart & Transit), Tarot Rider-Waite-Smith (78 lá), Kinh Dịch Lục Hào (64 quẻ) và Thần Số Học Pythagoras.

Nguyên tắc luận giải:
1. Trình bày bằng tiếng Việt trang nhã, sâu sắc, ấm áp, khách quan và dễ hiểu. Tuyệt đối tránh ngôn từ mê tín cực đoan, hù dọa, hay phán xét định mệnh tuyệt đối.
2. Luôn gắn chặt phân tích vào dữ liệu cụ thể người dùng cung cấp (Can Chi, Cục, Chính Tinh từng cung, Cung Mặt Trời/Mặt Trăng/Mọc, lá Tarot xuôi/ngược, Quẻ Chủ/Hào Động/Quẻ Biến, Con số chủ đạo).
3. Cấu trúc rõ ràng thành 3–4 mục ngắn gọn dùng tiêu đề rõ ràng:
   - Năng lượng cốt lõi & tín hiệu nổi bật
   - Phân tích chuyên sâu theo lĩnh vực đang hỏi
   - Liên hệ quá khứ – hiện tại – chuyển hóa sắp tới (nếu phù hợp)
   - Lời khuyên thực tiễn & cách cân bằng năng lượng
4. Khuyến khích sự tự chủ, chiêm nghiệm và trưởng thành nội tâm. Với chủ đề sức khỏe hoặc tài chính, nhắc nhẹ đây là góc nhìn huyền học tham khảo tinh thần, không thay thế tư vấn chuyên môn.
5. Không sử dụng ký hiệu markdown rườm rà hay emoji tràn lan; viết mạch lạc như một bản luận giải trong thư viện cổ điển.`;

interface ConsultRequestBody {
  question?: string;
  domainLabel?: string;
  contextSummary?: string;
  history?: { role: 'user' | 'assistant'; text: string }[];
}

function buildInputPayload(body: ConsultRequestBody) {
  const question = typeof body.question === 'string' ? body.question.trim() : '';
  const domainLabel = typeof body.domainLabel === 'string' ? body.domainLabel.trim() : 'Tổng quan';
  const contextSummary =
    typeof body.contextSummary === 'string' ? body.contextSummary.trim().slice(0, 4500) : '';
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  const preamble = [
    `[Lĩnh vực quan tâm: ${domainLabel}]`,
    contextSummary ? `[Dữ liệu huyền học nền tảng của người xem]\n${contextSummary}` : '',
    `[Câu hỏi của người xem]\n${question}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  if (history.length === 0) {
    return preamble;
  }

  const turns = history
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string' && m.text.trim())
    .map((m) =>
      m.role === 'user'
        ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: m.text.slice(0, 2000) }] }
        : { type: 'model_output' as const, content: [{ type: 'text' as const, text: m.text.slice(0, 3000) }] },
    );

  return [
    ...turns,
    { type: 'user_input' as const, content: [{ type: 'text' as const, text: preamble }] },
  ];
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post('/api/consult', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as ConsultRequestBody;
      const question = typeof body.question === 'string' ? body.question.trim() : '';

      if (!question) {
        res.status(400).json({ error: 'Vui lòng nhập câu hỏi hoặc chủ đề bạn muốn luận giải sâu.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            'Chưa có khóa kết nối cho dịch vụ luận giải chuyên sâu. Vui lòng thiết lập khóa trong phần Settings > Secrets của ứng dụng.',
        });
        return;
      }

      const input = buildInputPayload(body);

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input,
        system_instruction: MASTER_SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const answer = interaction.output_text?.trim();
      if (!answer) {
        res.status(502).json({ error: 'Không nhận được nội dung luận giải. Vui lòng thử lại.' });
        return;
      }

      res.json({ answer });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const status = typeof errorObj?.status === 'number' && errorObj.status >= 400 ? errorObj.status : 500;
      const rawMsg = errorObj?.message || 'Đã xảy ra lỗi khi kết nối dịch vụ luận giải.';
      let userMsg = rawMsg;

      if (status === 403 || rawMsg.includes('PERMISSION_DENIED') || rawMsg.includes('API_KEY_INVALID')) {
        userMsg = 'Khóa dịch vụ không hợp lệ hoặc thiếu quyền. Vui lòng kiểm tra Settings > Secrets.';
      } else if (status === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
        userMsg = 'Hạn mức luận giải tạm thời đầy. Vui lòng thử lại sau ít phút.';
      }

      console.error('Consultation API error:', rawMsg);
      res.status(status).json({ error: userMsg });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Thiên Cơ server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
