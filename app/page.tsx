"use client";
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import Login from '@/components/ChargeCode';
import Calendar from '@/components/Calendar';
import DateDetail from '@/components/DateDetail';

export default function Home() {
  const [user, setUser] = useState<{ role: string; code: string } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [sheetData, setSheetData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const url = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL;
      if (!url) return;
      const res = await fetch(url, { method: 'GET', mode: 'cors', redirect: 'follow' });
      const data = await res.json();
      setSheetData(data);
    } catch (err) {
      console.error("Fetch Error:", err);
      setSheetData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const getDayDetails = (date: Date | null) => {
    if (!date) return null;
    const dateStr = format(date, 'yyyy-MM-dd');
    const existing = sheetData.find((d: any) => d.date === dateStr);
    return existing || { date: dateStr, names: [], limit: 4, status: 'open' };
  };

  const handleUpdate = async (action: 'add' | 'delete', name?: string) => {
    if (!selectedDate) return;
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    let userName = name;
    if (action === 'add') {
      userName = prompt("กรุณาระบุชื่อของคุณ:") || "";
      if (!userName.trim()) return;
    }

    try {
      await fetch(process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL!, {
        method: 'POST',
        body: JSON.stringify({ date: dateStr, name: userName, action }),
      });
      await fetchData();
    } catch (err) {
      alert("บันทึกไม่สำเร็จ");
    }
  };

  if (!user) return <Login onLogin={(role, code) => setUser({ role, code })} />;

  const selectedDayData = getDayDetails(selectedDate);

  return (
    <main className="min-h-screen bg-slate-50 pb-10 font-sans">
      <header className="bg-linear-to-r from-blue-600 to-indigo-700 text-white p-8 shadow-xl text-center rounded-b-[3rem] mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight">ระบบจองเวรปฏิบัติงาน</h1>
        <div className="mt-2 text-sm bg-white/20 inline-block px-4 py-1 rounded-full backdrop-blur-sm">
          รหัส: {user.code} | สิทธิ์: {user.role === 'admin' ? 'ผู้ดูแล' : 'ผู้ใช้งาน'}
        </div>
      </header>

      <div className="max-w-md mx-auto px-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-500 font-medium">กำลังโหลดข้อมูล...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <Calendar data={sheetData} onSelectDate={setSelectedDate} />
            {selectedDate && (
              <DateDetail 
                selectedDate={selectedDate}
                dayData={selectedDayData}
                role={user.role}
                onAdd={() => handleUpdate('add')}
                onDelete={(n: string) => handleUpdate('delete', n)}
              />
            )}
          </div>
        )}
      </div>

      <button onClick={() => setUser(null)} className="fixed bottom-6 right-6 bg-white text-red-500 border border-red-100 px-6 py-2 rounded-full shadow-lg hover:bg-red-50 transition-colors text-sm font-bold">
        ออกจากระบบ
      </button>
    </main>
  );
}