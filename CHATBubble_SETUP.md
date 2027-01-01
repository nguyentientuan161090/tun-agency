# Chat Bubble Setup Guide

## Configuration

### 1. Setup n8n Webhook

1. Tạo webhook trong n8n:
   - Webhook method: POST
   - Response mode: Last Node
   - Response: JSON object với field `response`

2. Ví dụ n8n webhook response:

```json
{
  "response": "Xin chào! Tôi có thể giúp gì cho bạn?"
}
```

### 2. Configure Environment Variable

Copy file `.env.example` thành `.env.local` và cập nhật webhook URL:

```bash
cp .env.example .env.local
```

Chỉnh sửa `.env.local`:

```
N8N_WEBHOOK_URL=https://your-n8n-webhook-url.com
```

### 3. Restart Development Server

Sau khi cập nhật env, restart server:

```bash
npm run dev
```

## Chat Bubble Features

- **Back to Top Button**: Xuất hiện khi cuộn > 300px, cuộn mượt về đầu trang
- **Chat Bubble**: 
  - Hiển thị ở góc phải dưới
  - Có badge thông báo (màu đỏ)
  - Gửi tin nhắn đến n8n webhook
  - Hiển thị phản hồi từ webhook
  - Responsive cho mobile

## Styling

Màu chủ đạo: `#5b61f6` (Purple)
Có thể chỉnh sửa trong file:
- `src/components/BackToTop.astro` - Nút Back to Top
- `src/components/ChatBubble.astro` - Chat bubble

## Testing

Kiểm tra:
1. Nút Back to Top có xuất hiện khi cuộn không?
2. Chat bubble mở/đóng đúng không?
3. Gửi tin nhắn có call webhook không?
4. Phản hồi từ webhook có hiển thị không?
