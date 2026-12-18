/*
 * 여행 데이터 — 이 파일만 고치면 페이지 전체가 바뀝니다.
 *
 * places: 지도와 "세부 일정"에 나오는 장소
 *   id       : 영문 아이디 (schedule의 place 값과 같게)
 *   name     : 표시 이름
 *   type     : airport | stay | sight | food | move
 *   lat, lng : 좌표 (구글 지도에서 장소 우클릭 → 첫 줄 숫자 복사)
 *   mapsUrl  : 구글 지도 공유 링크 (비워 두면 이름으로 자동 검색)
 *   note     : 한 줄 메모
 *   tbd      : true면 "미정" 표시
 *
 * schedule: 타임테이블 (30분 단위, HH:MM)
 *   date, start, end, title, kind(flight | move | meal | sight | stay | free), place(선택)
 */
window.TRIP = {
  title: '교토·오사카 가족여행',
  dates: '2027. 1. 7 (목) — 1. 11 (월)',
  days: [
    { date: '2027-01-07', label: '1/7', weekday: '목', subtitle: 'Day 1 · 출국' },
    { date: '2027-01-08', label: '1/8', weekday: '금', subtitle: 'Day 2' },
    { date: '2027-01-09', label: '1/9', weekday: '토', subtitle: 'Day 3' },
    { date: '2027-01-10', label: '1/10', weekday: '일', subtitle: 'Day 4' },
    { date: '2027-01-11', label: '1/11', weekday: '월', subtitle: 'Day 5 · 귀국' }
  ],
  dayStart: '08:00',
  dayEnd: '22:00',

  places: [
    { id: 'kix', name: '간사이 국제공항 (KIX)', type: 'airport', lat: 34.4347, lng: 135.2440,
      note: '도착 1/7 오전 · 출발 1/11 오후' },
    { id: 'kyoto-station', name: '교토역', type: 'move', lat: 34.9858, lng: 135.7588,
      note: '공항에서 하루카로 약 75분' },
    { id: 'osaka-station', name: '오사카역 (우메다)', type: 'move', lat: 34.7025, lng: 135.4959,
      note: '교토역에서 JR 신쾌속으로 약 30분' },
    { id: 'stay-kyoto', name: '교토 숙소', type: 'stay', lat: 34.9875, lng: 135.7590, tbd: true,
      note: '위치 미정 · 지도에는 교토역 근처로 임시 표시' },
    { id: 'stay-osaka', name: '오사카 숙소', type: 'stay', lat: 34.7040, lng: 135.4975, tbd: true,
      note: '위치 미정 · 지도에는 오사카역 근처로 임시 표시' },
    { id: 'usj', name: '유니버설 스튜디오 재팬', type: 'sight', lat: 34.6654, lng: 135.4323,
      note: '관심 장소 · 오후 방문 고려' }
    /* 관광지·식당 예시
    ,{ id: 'kiyomizu', name: '기요미즈데라', type: 'sight', lat: 34.9949, lng: 135.7850,
      mapsUrl: 'https://maps.app.goo.gl/...', note: '아침 일찍 방문' }
    */
  ],

  schedule: [
    // 1/7 (목) 출국
    { date: '2027-01-07', start: '08:00', end: '09:00', title: '인천공항 출국 수속', kind: 'flight' },
    { date: '2027-01-07', start: '09:00', end: '11:00', title: '인천 → 간사이 (항공편 미정)', kind: 'flight', place: 'kix' },
    { date: '2027-01-07', start: '11:00', end: '12:00', title: '입국 심사 · 수하물', kind: 'flight', place: 'kix' },
    { date: '2027-01-07', start: '12:00', end: '14:00', title: '점심 (장소: 미정)', kind: 'meal' },
    { date: '2027-01-07', start: '14:00', end: '15:30', title: '공항 → 숙소 이동', kind: 'move', place: 'kyoto-station' },
    { date: '2027-01-07', start: '15:30', end: '16:00', title: '숙소 체크인', kind: 'stay', place: 'stay-kyoto' },
    { date: '2027-01-07', start: '16:00', end: '17:00', title: '주변 산책 (미정)', kind: 'free' },
    { date: '2027-01-07', start: '17:00', end: '19:00', title: '저녁 (장소: 미정)', kind: 'meal' },

    // 1/8 (금)
    { date: '2027-01-08', start: '09:00', end: '12:00', title: '오전 관광 (미정)', kind: 'sight' },
    { date: '2027-01-08', start: '12:00', end: '14:00', title: '점심 (장소: 미정)', kind: 'meal' },
    { date: '2027-01-08', start: '14:00', end: '17:00', title: '오후 관광 (미정)', kind: 'sight' },
    { date: '2027-01-08', start: '17:00', end: '19:00', title: '저녁 (장소: 미정)', kind: 'meal' },

    // 1/9 (토)
    { date: '2027-01-09', start: '09:00', end: '12:00', title: '오전 관광 (미정)', kind: 'sight' },
    { date: '2027-01-09', start: '12:00', end: '14:00', title: '점심 (장소: 미정)', kind: 'meal' },
    { date: '2027-01-09', start: '14:00', end: '17:00', title: '오후 관광 (미정)', kind: 'sight' },
    { date: '2027-01-09', start: '17:00', end: '19:00', title: '저녁 (장소: 미정)', kind: 'meal' },

    // 1/10 (일)
    { date: '2027-01-10', start: '09:00', end: '12:00', title: '오전 관광 (미정)', kind: 'sight' },
    { date: '2027-01-10', start: '12:00', end: '14:00', title: '점심 (장소: 미정)', kind: 'meal' },
    { date: '2027-01-10', start: '14:00', end: '17:00', title: '오후 관광 (미정)', kind: 'sight' },
    { date: '2027-01-10', start: '17:00', end: '19:00', title: '저녁 (장소: 미정)', kind: 'meal' },

    // 1/11 (월) 귀국
    { date: '2027-01-11', start: '09:30', end: '10:30', title: '숙소 체크아웃', kind: 'stay', place: 'stay-osaka' },
    { date: '2027-01-11', start: '10:30', end: '12:00', title: '숙소 → 간사이공항 이동', kind: 'move', place: 'kix' },
    { date: '2027-01-11', start: '12:00', end: '14:00', title: '점심 (장소: 미정)', kind: 'meal' },
    { date: '2027-01-11', start: '14:00', end: '15:00', title: '출국 수속 · 탑승', kind: 'flight', place: 'kix' },
    { date: '2027-01-11', start: '15:00', end: '17:00', title: '간사이 → 인천 (항공편 미정)', kind: 'flight', place: 'kix' }
  ]
};
