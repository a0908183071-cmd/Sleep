# Sleep Bot - Discord Voice Bot

一個功能強大的 Discord 語音頻道機器人，可以播放音樂、管理語音頻道等功能。

## 功能特性

- 🎵 播放音樂
- 🔊 音量控制
- ⏸️ 暫停/繼續播放
- ⏭️ 下一首
- 📋 播放列表管理
- 🎤 語音頻道支持
- 📊 命令反應迅速

## 安裝

### 前置要求

- Node.js 16.0 或更高版本
- Python 3.9 或更高版本（用於 FFmpeg）
- discord.py 2.0+

### 步驟

1. 複製此倉庫：
```bash
git clone https://github.com/a0908183071-cmd/Sleep.git
cd Sleep
```

2. 安裝依賴：
```bash
npm install
# 或
pip install -r requirements.txt
```

3. 配置環境變數：
```bash
cp .env.example .env
# 編輯 .env 文件，加入你的 Discord Bot Token
```

4. 運行機器人：
```bash
node index.js
# 或
python bot.py
```

## 使用方式

### 基本命令

- `/join` - 機器人加入你所在的語音頻道
- `/leave` - 機器人離開語音頻道
- `/play <歌曲>` - 播放歌曲
- `/stop` - 停止播放
- `/pause` - 暫停
- `/resume` - 繼續播放
- `/volume <0-100>` - 調整音量

## 配置

編輯 `config.json` 來自定義機器人的行為。

## 許可証

MIT

## 支援

有問題？請在 Issues 中報告。
