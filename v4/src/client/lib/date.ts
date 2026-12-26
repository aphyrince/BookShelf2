// 읽은 날짜는 UTC 자정으로 저장되므로, 시간대에 따라 하루가 밀리지 않도록 UTC 기준으로 바꿉니다.
export const toDateString = (date: Date) => date.toISOString().slice(0, 10);

// 사용자의 시간대를 기준으로 한 오늘 날짜입니다. sv-SE 로캘은 YYYY-MM-DD 형식을 씁니다.
export const getToday = () => new Date().toLocaleDateString('sv-SE');
