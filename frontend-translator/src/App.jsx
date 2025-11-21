// src/App.jsx
import { useState } from 'react';
import './App.css';

function App() {
  // 1. Khai báo các biến trạng thái (State)
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 2. Hàm gọi API khi bấm nút
  const handleTranslate = async () => {
    if (!inputText.trim()) return; // Nếu rỗng thì không làm gì

    setIsLoading(true); // Bắt đầu quay vòng vòng loading
    setTranslatedText(''); // Xóa kết quả cũ

    try {
      // Gọi sang Backend Spring Boot đang chạy ở cổng 8080
      const response = await fetch('http://localhost:8080/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      if (!response.ok) {
        throw new Error('Lỗi kết nối server!');
      }

      const data = await response.json();
      
      // Cập nhật kết quả vào ô bên phải
      setTranslatedText(data.translated); 

    } catch (error) {
      console.error("Lỗi:", error);
      setTranslatedText("⚠️ Đã xảy ra lỗi: " + error.message);
    } finally {
      setIsLoading(false); // Tắt loading dù thành công hay thất bại
    }
  };

  return (
    <div className="container">
      <h1>JP ↔️ VN AI Translator</h1>

      <div className="translator-box">
        
        {/* Cột bên trái: Tiếng Nhật */}
        <div className="input-group">
          <label>Tiếng Nhật</label>
          <textarea
            placeholder="Nhập tiếng Nhật vào đây..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </div>

        {/* Cột bên phải: Tiếng Việt */}
        <div className="input-group">
          <label>Tiếng Việt</label>
          <textarea
            readOnly // Chỉ cho đọc, không cho sửa
            placeholder="Kết quả dịch sẽ hiện ở đây..."
            value={translatedText}
            style={{ backgroundColor: '#f9f9f9' }}
          />
        </div>

      </div>

      {/* Nút bấm */}
      <button 
        className="btn-translate" 
        onClick={handleTranslate}
        disabled={isLoading}
      >
        {isLoading ? 'Đang dịch...' : 'Dịch ngay 🚀'}
      </button>

    </div>
  );
}

export default App;