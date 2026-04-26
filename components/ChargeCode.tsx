// components/Login.tsx
import { useState } from 'react';
interface LoginProps {
  onLogin: (role: string, code: string) => void; // แก้จาก (role: string) เป็นแบบนี้
}

export default function ChargeCode({ onLogin }: LoginProps) {
  const [code, setCode] = useState('');

  const handleLogin = () => {
    if (code === 'ADMIN-99') {
      onLogin('admin', code);
    } else if (code === 'TH-1234') {
      onLogin('user', code);
    } else {
      alert('รหัสไม่ถูกต้อง');
    }
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50 text-black">
      <h1 className="text-2xl font-bold mb-6">ลงชื่อเข้าใช้งาน</h1>
      <input 
        type="password" 
        placeholder="Charge Code"
        className="border p-3 rounded-lg w-full max-w-xs mb-4 text-center"
        onChange={(e) => setCode(e.target.value)}
      />
      <button 
        onClick={handleLogin}
        className="bg-blue-600 text-white px-8 py-3 rounded-xl w-full max-w-xs font-semibold"
      >
        เข้าสู่ระบบ
      </button>
    </div>
  );
}