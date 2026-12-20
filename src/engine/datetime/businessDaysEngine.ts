export interface BusinessDaysInput {
  startDate: string;
  endDate: string;
  weekendConfig?: 'sat_sun' | 'sun_only' | 'fri_sat';
  customHolidays?: string[];
}

export function calculateBusinessDays(input: BusinessDaysInput) {
  const start = new Date(input.startDate);
  const end = new Date(input.endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return { businessDaysCount: 0, totalDays: 0, weekendDaysCount: 0, holidayDaysCount: 0 };
  }

  const isReversed = start > end;
  const d1 = isReversed ? new Date(end) : new Date(start);
  const d2 = isReversed ? new Date(start) : new Date(end);

  const holidays = new Set(input.customHolidays || []);
  let businessDays = 0;
  let weekendDays = 0;
  let holidayDays = 0;
  let totalDays = 0;

  const current = new Date(d1);
  while (current <= d2) {
    totalDays++;
    const dayOfWeek = current.getDay(); // 0 is Sun, 6 is Sat
    const dateStr = current.toISOString().split('T')[0];

    let isWeekend = false;
    if (input.weekendConfig === 'sun_only') {
      isWeekend = dayOfWeek === 0;
    } else if (input.weekendConfig === 'fri_sat') {
      isWeekend = dayOfWeek === 5 || dayOfWeek === 6;
    } else {
      isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    }

    if (isWeekend) {
      weekendDays++;
    } else if (holidays.has(dateStr)) {
      holidayDays++;
    } else {
      businessDays++;
    }

    current.setDate(current.getDate() + 1);
  }

  return {
    businessDaysCount: businessDays,
    totalDays,
    weekendDaysCount: weekendDays,
    holidayDaysCount: holidayDays,
  };
}

export function addSubtractBusinessDays(startDateStr: string, daysToAdd: number, weekendConfig: 'sat_sun' | 'sun_only' = 'sat_sun') {
  const d = new Date(startDateStr);
  if (isNaN(d.getTime())) return { resultingDate: startDateStr };

  let added = 0;
  const current = new Date(d);
  const step = daysToAdd >= 0 ? 1 : -1;
  const target = Math.abs(daysToAdd);

  while (added < target) {
    current.setDate(current.getDate() + step);
    const day = current.getDay();
    const isWeekend = weekendConfig === 'sun_only' ? day === 0 : (day === 0 || day === 6);
    if (!isWeekend) {
      added++;
    }
  }

  return {
    resultingDate: current.toISOString().split('T')[0],
    dayOfWeek: current.toLocaleDateString('en-US', { weekday: 'long' }),
  };
}
