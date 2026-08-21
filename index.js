const mineflayer = require('mineflayer');
const express = require('express');

// --- CẤU HÌNH SERVER WEB ĐỂ GIỮ BOT ONLINE (UPTIME) ---
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Bot AFK Aternos đang chạy trực tuyến!');
});

app.listen(PORT, () => {
    console.log(`Server web đang lắng nghe tại cổng ${PORT}`);
});

// --- CẤU HÌNH BOT MINECRAFT ---
const botOptions = {
    host: 'k12vanilla.aternos.me:47071', // TÙY CHỈNH: Thay bằng IP Aternos của bạn
    port: 47071,                           // Cổng mặc định (giữ nguyên nếu là Java)
    username: 'nhatanhAFK',             // TÙY CHỈNH: Tên của bot trong game
    version: '1.21.4'                      // TÙY CHỈNH: Phiên bản Minecraft của server
};

function createBot() {
    console.log('Đang kết nối bot vào server...');
    const bot = mineflayer.createBot(botOptions);

    // Khi bot vào game thành công
    bot.on('spawn', () => {
        console.log('🟢 Bot đã vào server thành công!');
        
        // Nhảy nhẹ mỗi 40 giây để tránh bị hệ thống Aternos đá vì AFK
        setInterval(() => {
            if (bot.entity) {
                bot.setControlState('jump', true);
                setTimeout(() => bot.setControlState('jump', false), 500);
            }
        }, 40000);
    });

    // Tự động kết nối lại nếu server restart hoặc bot bị kích
    bot.on('end', (reason) => {
        console.log(`🔴 Bot bị mất kết nối do: ${reason}. Đang thử lại sau 30 giây...`);
        setTimeout(createBot, 30000);
    });

    // Lắng nghe lỗi để tránh crash ứng dụng
    bot.on('error', (err) => {
        console.log('⚠️ Gặp lỗi:', err.message);
    });
}

// Khởi chạy bot lần đầu tiên
createBot();
