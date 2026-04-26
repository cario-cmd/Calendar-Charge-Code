// components/DateDetail.tsx
// components/DateDetail.tsx
import { format } from 'date-fns';        // เพิ่มบรรทัดนี้
import { th } from 'date-fns/locale';    // เพิ่มบรรทัดนี้เพื่อแสดงภาษาไทย

export default function DateDetail({ selectedDate, dayData, role, onAdd, onDelete }: any) {
       // ใน DateDetail.tsx ส่วนปุ่มลงชื่อ
const isFull = dayData?.names?.length >= dayData?.limit;
const isClosed = dayData?.status === 'closed';

  return (
    <div className="mt-6 p-4 border-t">
      <h2 className="text-lg font-bold mb-4 text-blue-800">
        รายละเอียดวันที่ {selectedDate && format(selectedDate, 'd MMMM yyyy', { locale: th })}
      </h2>
      
      <table className="w-full text-left border-collapse mb-4 text-black">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">ลำดับ</th>
            <th className="p-2 border">รายชื่อ</th>
            <th className="p-2 border text-center">จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {dayData?.names?.map((name: string, i: number) => (
            <tr key={i}>
              <td className="p-2 border text-center">{i + 1}</td>
              <td className="p-2 border">{name}</td>
              <td className="p-2 border text-center">
                <button 
                  onClick={() => onDelete(name)}
                  className="text-red-500 text-xs font-bold"
                >
                  ลบ
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {role === 'admin' ? (
        <div className="flex gap-2">
          <button className="bg-orange-500 text-white p-2 rounded flex-1">ตั้งค่าจำกัดคน</button>
          <button className="bg-red-600 text-white p-2 rounded flex-1">ปิดรับสมัคร</button>
        </div>
      ) : (

<button 
  disabled={isFull || isClosed}
  onClick={() => onAdd()}
  className={`w-full p-3 rounded-xl font-bold text-white 
    ${(isFull || isClosed) ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600'}`}
>
  {isClosed ? 'ปิดรับสมัคร' : isFull ? 'เต็มแล้ว' : '+ ลงชื่อวันนี้'}
</button>
      )}
    </div>
  );
}