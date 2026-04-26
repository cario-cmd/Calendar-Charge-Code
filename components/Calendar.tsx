// components/Calendar.tsx
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';
import { th } from 'date-fns/locale';

export default function Calendar({ onSelectDate, data }: any) {
  const monthStart = startOfMonth(new Date());
  const monthEnd = endOfMonth(new Date());
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const daysOfWeek = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'];

  return (
    <div className="p-2 bg-white rounded-xl shadow-sm">
      <div className="grid grid-cols-7 mb-2 text-center text-sm font-bold text-gray-500">
        {daysOfWeek.map(d => <div key={d}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const dayData = data.find((d: any) => d.date === dateStr);
          const count = dayData?.names?.length || 0;
          const limit = dayData?.limit || 0;

          return (
            <button
              key={dateStr}
              onClick={() => onSelectDate(day)}
              className={`h-16 border rounded-lg flex flex-col items-center justify-center text-sm
                ${dayData?.status === 'closed' ? 'bg-gray-200' : 'bg-white hover:bg-blue-50'}`}
            >
              <span className="font-medium">{format(day, 'd')}</span>
              {dayData?.status !== 'closed' && (
                <span className={`text-[10px] mt-1 ${count >= limit ? 'text-red-500' : 'text-blue-500'}`}>
                  {count}/{limit}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}