export function calculateAge(birthDateStr: string, targetDateStr?: string) {
  const birth = new Date(birthDateStr);
  const target = targetDateStr ? new Date(targetDateStr) : new Date();

  if (isNaN(birth.getTime()) || isNaN(target.getTime()) || birth > target) {
    return {
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      totalWeeks: 0,
      totalHours: 0,
      bornDayOfWeek: 'Unknown',
      daysToNextBirthday: 0,
      nextBirthdayAge: 0,
    };
  }

  let years = target.getFullYear() - birth.getFullYear();
  let months = target.getMonth() - birth.getMonth();
  let days = target.getDate() - birth.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
    days += prevMonthDays;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.floor((target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalHours = totalDays * 24;

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const bornDayOfWeek = dayNames[birth.getDay()];

  // Next birthday calculation
  const currentYear = target.getFullYear();
  let nextBday = new Date(currentYear, birth.getMonth(), birth.getDate());
  if (nextBday < target) {
    nextBday = new Date(currentYear + 1, birth.getMonth(), birth.getDate());
  }
  const daysToNextBirthday = Math.ceil((nextBday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));
  const nextBirthdayAge = years + 1;

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalHours,
    bornDayOfWeek,
    daysToNextBirthday,
    nextBirthdayAge,
  };
}

export function calculateDateDifference(startDateStr: string, endDateStr: string) {
  const d1 = new Date(startDateStr);
  const d2 = new Date(endDateStr);

  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) {
    return { days: 0, weeks: 0, months: 0, years: 0 };
  }

  const diffMs = Math.abs(d2.getTime() - d1.getTime());
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return {
    days: diffDays,
    weeks: Math.floor(diffDays / 7),
    months: Math.round((diffDays / 30.4375) * 10) / 10,
    years: Math.round((diffDays / 365.25) * 10) / 10,
  };
}

export function addSubtractDate(startDateStr: string, amount: number, unit: 'days' | 'weeks' | 'months' | 'years', operation: 'add' | 'subtract') {
  const d = new Date(startDateStr);
  if (isNaN(d.getTime())) return { resultingDate: startDateStr };

  const sign = operation === 'add' ? 1 : -1;
  const copy = new Date(d);

  if (unit === 'days') copy.setDate(copy.getDate() + sign * amount);
  if (unit === 'weeks') copy.setDate(copy.getDate() + sign * amount * 7);
  if (unit === 'months') copy.setMonth(copy.getMonth() + sign * amount);
  if (unit === 'years') copy.setFullYear(copy.getFullYear() + sign * amount);

  return {
    resultingDate: copy.toISOString().split('T')[0],
    dayOfWeek: copy.toLocaleDateString('en-US', { weekday: 'long' }),
  };
}
