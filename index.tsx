import React, { useState, useMemo, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { GoogleGenAI } from "@google/genai";

// --- Types ---
interface WishItem {
  id: number;
  name: string;
  wish: string;
  timestamp: string;
}

// --- Data Management (Simulated Backend via LocalStorage) ---
const STORAGE_KEY = "christmas_wishes_db";

const saveWishToStorage = (name: string, wish: string) => {
  const existingData = localStorage.getItem(STORAGE_KEY);
  const wishes: WishItem[] = existingData ? JSON.parse(existingData) : [];
  
  const newWish: WishItem = {
    id: Date.now(),
    name,
    wish,
    timestamp: new Date().toLocaleString(),
  };
  
  wishes.push(newWish);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
};

const getWishesFromStorage = (): WishItem[] => {
  const existingData = localStorage.getItem(STORAGE_KEY);
  return existingData ? JSON.parse(existingData) : [];
};

const clearAllWishes = () => {
  localStorage.removeItem(STORAGE_KEY);
};

// --- Snowfall Animation Component ---
const Snowfall = () => {
  const snowflakes = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + "%",
      animationDelay: Math.random() * 5 + "s",
      animationDuration: Math.random() * 3 + 2 + "s",
      opacity: Math.random(),
      size: Math.random() * 5 + 2 + "px",
    }));
  }, []);

  return (
    <div className="snow-container">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDelay: flake.animationDelay,
            animationDuration: flake.animationDuration,
            opacity: flake.opacity,
            width: flake.size,
            height: flake.size,
          }}
        />
      ))}
      <style>{`
        .snow-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 5;
          overflow: hidden;
        }
        .snowflake {
          position: absolute;
          top: -10px;
          background: white;
          border-radius: 50%;
          filter: blur(1px);
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        @keyframes fall {
          0% {
            transform: translateY(-10vh) translateX(0px);
          }
          100% {
            transform: translateY(110vh) translateX(20px);
          }
        }
      `}</style>
    </div>
  );
};

// --- Background Image Component ---
const ChristmasBackground = () => {
  return (
    <div className="christmas-bg">
      <div className="bg-overlay"></div>
      <style>{`
        .christmas-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          /* 
             REPLACED: Updated to a "Cozy Fireplace & Stockings" scene.
             Image: Warm fireplace, red stockings, Christmas tree lights. Very atmospheric and colorful (Warm/Gold/Red).
          */
          background-image: url('https://images.unsplash.com/photo-1544253109-72ee27db57bb?q=80&w=2069&auto=format&fit=crop'); 
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }
        .bg-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          /* Slightly stronger overlay for this image as the fire can be bright */
          background: rgba(0, 0, 0, 0.45); 
        }
      `}</style>
    </div>
  );
};

// --- Festive Characters Component ---
const FestiveCharacters = () => {
  return (
    <>
      {/* Snowman sitting on top right */}
      <div className="character snowman">⛄</div>
      {/* Reindeer peeking from bottom left */}
      <div className="character reindeer">🦌</div>
      {/* Santa peeking from bottom right */}
      <div className="character santa">🎅</div>
      
      <style>{`
        .character {
          position: absolute;
          font-size: 3.5rem;
          z-index: 12;
          pointer-events: none;
          filter: drop-shadow(2px 4px 6px rgba(0,0,0,0.4));
          user-select: none;
        }

        .snowman {
          top: -45px;
          right: 20px;
          animation: bounce 3s infinite ease-in-out;
          z-index: 12;
        }

        .reindeer {
          bottom: 40px;
          left: -40px;
          transform-origin: bottom right;
          animation: peek 5s infinite ease-in-out;
          z-index: 12;
        }

        .santa {
          bottom: -25px;
          right: -15px;
          font-size: 3rem;
          animation: sway 4s infinite ease-in-out;
          z-index: 12;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes peek {
          0%, 100% { transform: rotate(-10deg) translateX(0); }
          50% { transform: rotate(0deg) translateX(10px); }
        }
        
        @keyframes sway {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }

        @media (max-width: 600px) {
           .reindeer { left: -10px; font-size: 2.5rem; bottom: 20px; }
           .santa { right: -5px; font-size: 2.5rem; bottom: -20px; }
           .snowman { top: -35px; font-size: 2.5rem; }
        }
      `}</style>
    </>
  );
};

// --- Admin Components ---
const AdminLogin = ({ onLogin, onCancel }: { onLogin: () => void, onCancel: () => void }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin") { // Simple password for demo
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <div className="admin-login-view">
      <h2>🔐 组织者验证</h2>
      <p>请输入组织者密码查看许愿清单</p>
      <form onSubmit={handleLogin}>
        <input 
          type="password" 
          value={password} 
          onChange={(e) => { setPassword(e.target.value); setError(false); }}
          placeholder="Password"
          className="admin-input"
        />
        {error && <p className="error-text">密码错误</p>}
        <div className="button-group">
          <button type="button" onClick={onCancel} className="cancel-btn">返回</button>
          <button type="submit" className="login-btn">登录</button>
        </div>
      </form>
    </div>
  );
};

const AdminDashboard = ({ onBack }: { onBack: () => void }) => {
  const [wishes, setWishes] = useState<WishItem[]>([]);

  useEffect(() => {
    setWishes(getWishesFromStorage());
  }, []);

  const handleClear = () => {
    if (confirm("确定要删除所有愿望数据吗？此操作无法撤销。")) {
      clearAllWishes();
      setWishes([]);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h2>📋 许愿清单 ({wishes.length})</h2>
        <button onClick={handleClear} className="clear-btn">清空数据</button>
      </div>
      
      <div className="wishes-list">
        {wishes.length === 0 ? (
          <p className="empty-state">还没有人许愿哦~</p>
        ) : (
          wishes.map((item) => (
            <div key={item.id} className="wish-card-item">
              <div className="wish-card-header">
                <span className="wisher-name">{item.name}</span>
                <span className="wish-time">{item.timestamp}</span>
              </div>
              <div className="wish-content">{item.wish}</div>
            </div>
          ))
        )}
      </div>
      <button onClick={onBack} className="back-btn">退出后台</button>
    </div>
  );
};

// --- Main App Component ---
function App() {
  const [name, setName] = useState("");
  const [wish, setWish] = useState("");
  const [view, setView] = useState<"form" | "success" | "adminLogin" | "adminDashboard">("form");

  // Magic Bell Sound Effect for Success
  const playSuccessSound = () => {
    try {
      // Using a reliable CDN for a "Magic Chime / Christmas Bell" sound
      const audio = new Audio("https://assets.mixkit.co/active_storage/sfx/2601/2601-preview.mp3");
      audio.volume = 0.5;
      audio.play().catch(e => {
        console.log("Autoplay prevented or network error:", e);
      });
    } catch (e) {
      console.error("Audio error", e);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && wish.trim()) {
      saveWishToStorage(name, wish);
      playSuccessSound(); // Play sound on submit
      setView("success");
    }
  };

  const handleReset = () => {
    setName("");
    setWish("");
    setView("form");
  };

  // Render logic based on view state
  const renderContent = () => {
    switch (view) {
      case "adminLogin":
        return <AdminLogin onLogin={() => setView("adminDashboard")} onCancel={() => setView("form")} />;
      
      case "adminDashboard":
        return <AdminDashboard onBack={() => setView("form")} />;

      case "success":
        return (
          <div className="success-message">
            <div className="success-icon">✨</div>
            <h2>许愿成功!</h2>
            <p>你的愿望已经放入圣诞袜里了。</p>
            <p className="wish-summary">
              <strong>{name}</strong> 想要: <br/> "{wish}"
            </p>
            <button onClick={handleReset} className="reset-btn">
              再许一个愿?
            </button>
          </div>
        );

      case "form":
      default:
        return (
          <form onSubmit={handleSubmit} className="wish-form">
            <div className="form-group">
              <label htmlFor="name">请为自己起一个超牛逼的名字</label>
              <input
                type="text"
                id="name"
                placeholder="例如：全宇宙最帅的圣诞老人"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="wish">你的圣诞愿望 (Wish)</label>
              <textarea
                id="wish"
                rows={4}
                placeholder="我想要..."
                value={wish}
                onChange={(e) => setWish(e.target.value)}
                required
              />
              
              {/* Instructions / Tips Section */}
              <div className="wish-tips">
                <p className="budget-alert">💰 预算范围：50-100元以内</p>
                <div className="tips-content">
                  <p className="tip-item bad">
                    <span>❌ 错误示范：</span>
                    我想要一个xx鼠标
                  </p>
                  <p className="tip-item good">
                    <span>✅ 正确示范：</span>
                    我想要一个办公神器，最好是静音的，因为我打字手劲大。握感要像握着小猫/小狗/男朋友/老公/的手一样舒适
                  </p>
                  <p className="tip-item good">
                    <span>✅ 正确示范：</span>
                    冬天脚冷，如果工位下能有个发热的东西，毛绒绒的最好啦。
                  </p>
                </div>
              </div>
            </div>

            <button type="submit" className="submit-btn">
              🎅 提交心愿
            </button>
          </form>
        );
    }
  };

  return (
    <div className="app-container">
      <ChristmasBackground />
      <Snowfall />
      
      <div className="content-wrapper">
        <div className="relative-container">
          <FestiveCharacters />
          <div className="card">
            {/* Decorative Header */}
            <div className="card-header">
              <h1 className="title">🎄 你许愿，我买单 🎁</h1>
              {view === 'adminDashboard' ? (
                <p className="subtitle">组织者秘密基地</p>
              ) : (
                <p className="subtitle">写下你的心愿，等待惊喜降临</p>
              )}
            </div>

            {/* Main Content */}
            <div className="card-body">
              {renderContent()}
            </div>
          </div>
        </div>

        {/* Footer Admin Entry */}
        {view === 'form' && (
          <div className="footer-admin">
            <button onClick={() => setView("adminLogin")} className="admin-link">
              🎅 组织者入口
            </button>
          </div>
        )}
      </div>

      {/* Global Styles */}
      <style>{`
        * {
          box-sizing: border-box;
        }
        body, html {
          margin: 0;
          padding: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          height: 100%;
          width: 100%;
        }
        .app-container {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .content-wrapper {
          z-index: 10;
          width: 100%;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        /* Container to anchor the absolute festive characters relative to the card */
        .relative-container {
          position: relative;
          width: 100%;
          max-width: 550px;
        }

        .card {
          width: 100%;
          background: rgba(255, 255, 255, 0.15); /* Slightly more transparent for night theme */
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.5); /* Stronger shadow for night */
          overflow: hidden;
          color: white;
          animation: slideIn 0.8s ease-out;
          display: flex;
          flex-direction: column;
          max-height: 90vh;
        }

        @keyframes slideIn {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .card-header {
          /* CHANGED: Dark Green to contrast with the new Red background */
          background: rgba(27, 94, 32, 0.85); 
          padding: 20px;
          text-align: center;
          border-bottom: 3px solid #f8b229;
          flex-shrink: 0;
        }

        .title {
          margin: 0;
          font-size: 1.8rem;
          color: #fff;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }

        .subtitle {
          margin: 10px 0 0;
          font-size: 0.9rem;
          opacity: 0.95;
          color: #ffeb3b;
        }

        .card-body {
          padding: 30px;
          overflow-y: auto;
          flex-grow: 1;
        }

        .form-group {
          margin-bottom: 20px;
        }

        label {
          display: block;
          margin-bottom: 8px;
          font-weight: bold;
          font-size: 0.95rem;
          color: #f8b229; /* Brighter gold for night theme */
          text-shadow: 1px 1px 2px rgba(0,0,0,0.8);
        }

        input, textarea {
          width: 100%;
          padding: 12px;
          border-radius: 8px;
          border: 2px solid rgba(255,255,255,0.4);
          background: rgba(255, 255, 255, 0.9);
          font-size: 1rem;
          transition: all 0.3s ease;
          color: #333;
        }

        input:focus, textarea:focus {
          outline: none;
          border-color: #f8b229;
          box-shadow: 0 0 15px rgba(248, 178, 41, 0.6);
          background: #fff;
        }

        /* --- Wish Tips Styling --- */
        .wish-tips {
          margin-top: 12px;
          background: rgba(0, 0, 0, 0.5); /* Darker background for legibility */
          border-radius: 8px;
          padding: 12px;
          font-size: 0.85rem;
          line-height: 1.4;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .budget-alert {
          margin: 0 0 8px 0;
          color: #f8b229;
          font-weight: bold;
          font-size: 0.95rem;
          padding-bottom: 8px;
          border-bottom: 1px dashed rgba(255, 255, 255, 0.3);
        }

        .tips-content {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .tip-item {
          margin: 0;
          color: #eee;
        }
        
        .tip-item span {
          font-weight: bold;
          margin-right: 4px;
        }

        .tip-item.bad span {
          color: #ff8a80;
        }

        .tip-item.good span {
          color: #a5d6a7;
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          /* CHANGED: Green gradient button to match header and contrast red bg */
          background: linear-gradient(45deg, #2e7d32, #43a047);
          color: white;
          border: 2px solid #fff;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: bold;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.2);
          box-shadow: 0 4px 15px rgba(46, 125, 50, 0.5);
          margin-top: 10px;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(46, 125, 50, 0.7);
          background: linear-gradient(45deg, #1b5e20, #2e7d32);
        }

        .success-message {
          text-align: center;
          animation: popIn 0.5s ease-out;
        }

        @keyframes popIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .success-icon {
          font-size: 3rem;
          margin-bottom: 10px;
        }

        .wish-summary {
          background: rgba(0, 0, 0, 0.3);
          padding: 15px;
          border-radius: 8px;
          font-style: italic;
          margin: 20px 0;
          border: 1px dashed rgba(255,255,255,0.5);
        }

        .reset-btn, .back-btn {
          background: white;
          border: none;
          color: #1b5e20; /* Dark green text */
          padding: 10px 20px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: bold;
          transition: all 0.3s;
          box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }
        
        .back-btn {
           margin-top: 20px;
           width: 100%;
        }

        .reset-btn:hover, .back-btn:hover {
          background: #f8b229;
          color: #333;
        }
        
        /* --- Footer Admin --- */
        .footer-admin {
          margin-top: 20px;
          opacity: 0.6;
          transition: opacity 0.3s;
        }
        .footer-admin:hover {
          opacity: 1;
        }
        .admin-link {
          background: none;
          border: none;
          color: rgba(255,255,255,0.7);
          font-size: 0.8rem;
          cursor: pointer;
          text-decoration: underline;
        }
        
        /* --- Admin Dashboard --- */
        .admin-login-view {
          text-align: center;
        }
        .admin-input {
          margin-bottom: 10px;
          text-align: center;
        }
        .error-text {
          color: #ffccbc;
          font-size: 0.9rem;
          margin-top: -5px;
          margin-bottom: 10px;
        }
        .button-group {
          display: flex;
          gap: 10px;
          justify-content: center;
        }
        .login-btn {
          background: #f8b229;
          border: none;
          padding: 8px 20px;
          border-radius: 15px;
          cursor: pointer;
          font-weight: bold;
          color: #b71c1c;
        }
        .cancel-btn {
          background: rgba(255,255,255,0.2);
          border: 1px solid white;
          padding: 8px 20px;
          border-radius: 15px;
          cursor: pointer;
          color: white;
        }
        
        .dashboard-header {
           display: flex;
           justify-content: space-between;
           align-items: center;
           margin-bottom: 15px;
           border-bottom: 1px solid rgba(255,255,255,0.3);
           padding-bottom: 10px;
        }
        .dashboard-header h2 {
           margin: 0;
           font-size: 1.2rem;
        }
        .clear-btn {
           background: rgba(200, 0, 0, 0.6);
           border: 1px solid rgba(255,255,255,0.5);
           color: white;
           padding: 4px 8px;
           border-radius: 4px;
           font-size: 0.8rem;
           cursor: pointer;
        }
        
        .wishes-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-height: 400px;
          overflow-y: auto;
        }
        .wish-card-item {
          background: rgba(255,255,255,0.9);
          color: #333;
          padding: 12px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .wish-card-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 5px;
          border-bottom: 1px solid #eee;
          padding-bottom: 5px;
        }
        .wisher-name {
          font-weight: bold;
          color: #1b5e20; /* Changed to green to match new theme */
        }
        .wish-time {
          font-size: 0.75rem;
          color: #666;
        }
        .wish-content {
          font-size: 0.95rem;
          white-space: pre-wrap;
        }
        .empty-state {
          text-align: center;
          color: rgba(255,255,255,0.8);
          font-style: italic;
        }
      `}</style>
    </div>
  );
}

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App />);
}
