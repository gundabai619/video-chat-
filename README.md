# Chatly - Omegle Clone

A full-stack web application that provides anonymous 1-on-1 video and text chat functionality, similar to Omegle.

## 🚀 Features

- ✅ **Anonymous 1-on-1 Video Chat** - WebRTC-based peer-to-peer video communication
- ✅ **Text Chat** - Real-time messaging alongside video
- ✅ **Auto-Matching** - Random user pairing without login
- ✅ **WebRTC Support** - Direct peer-to-peer connections
- ✅ **Socket.IO** - Real-time communication
- ✅ **Responsive Design** - Works on desktop and mobile
- ✅ **Media Controls** - Mute/unmute, video on/off
- ✅ **Next/Disconnect** - Easy partner switching

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express
- **Socket.IO** for real-time communication
- **WebRTC** for peer-to-peer video

### Frontend
- **HTML5/CSS3/JavaScript**
- **WebRTC APIs**
- **Responsive design**

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Modern web browser with WebRTC support

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/chatly-omegle-clone.git
cd chatly-omegle-clone
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the server**
```bash
npm start
# or
npm run dev
```

4. **Open your browser**
```
http://localhost:3001
```

## 🚀 Deployment

### Deploy to Render (Backend)

1. **Create a Render account** at [render.com](https://render.com)

2. **Create a new Web Service**
   - Connect your GitHub repository
   - Use the following settings:
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `node server/server.js`
     - **Port**: 3001 (or auto-detect)

3. **Environment Variables**
   ```
   NODE_ENV=production
   ```

4. **Deploy** - Render will automatically deploy on push

### Deploy to Vercel (Frontend)

1. **Create a Vercel account** at [vercel.com](https://vercel.com)

2. **Install Vercel CLI**
```bash
npm i -g vercel
```

3. **Deploy**
```bash
vercel --prod
```

4. **Update API URL**
   - In `client/js/socket.js`, update the socket connection URL to your Render backend

### Deploy to Netlify

1. **Install Netlify CLI**
```bash
npm i -g netlify-cli
```

2. **Deploy**
```bash
netlify deploy --prod --dir client
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3001
NODE_ENV=production
```

### WebRTC Configuration

The app uses Google's STUN servers by default. For production, consider adding TURN servers:

```javascript
// In client/js/webrtc.js
const configuration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    // Add your TURN servers here
    {
      urls: 'turn:your-turn-server.com:3478',
      username: 'username',
      credential: 'password'
    }
  ]
};
```

## 📱 Usage

1. **Start Chat**: Click "Start Chat" to find a random partner
2. **Video/Audio**: Use the controls to mute/unmute or turn video on/off
3. **Text Chat**: Type messages in the chat box
4. **Next Partner**: Click "Next" to find a new partner
5. **Disconnect**: Click "Disconnect" to end the chat

## 🧪 Testing

### Local Testing
1. Open two browser windows/tabs
2. Click "Start Chat" in both
3. You should be matched automatically

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## 🐛 Troubleshooting

### Camera/Microphone Issues
1. Check browser permissions
2. Ensure no other apps are using the camera
3. Try refreshing the page

### Connection Issues
1. Check internet connection
2. Try a different browser
3. Check firewall settings

### WebRTC Issues
1. Ensure HTTPS is used (required for WebRTC)
2. Check browser console for errors
3. Verify STUN/TURN server configuration

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- WebRTC team for the amazing technology
- Socket.IO team for real-time communication
- All contributors and testers

## 📞 Support

For support, email [your-email@example.com] or create an issue in the GitHub repository.
