const STORES = [
  {
    id: 1,
    code: "BDG-CH 44 Nguyen Dinh Chieu P.PC",
    address: "44 Nguyễn Đình Chiểu, Khu phố 5 TP. Hồ Chí Minh",
    phone: "(028) 7100 1968 (Ext.20028)",
    hours: "07:00 - 22:30",
    status: "Mở cửa",
  },
  {
    id: 2,
    code: "CTO-CH Vincom Hung Vuong Số 2 HV",
    address: "L1-05-06 và L1-06A-06B, Tầng L1 TTTM Vincom Plaza Hùng Vương Số 2 Hùng Vương TP. Cần Thơ",
    phone: "(029) 2384 4444",
    hours: "07:30 - 22:00",
    status: "Mở cửa",
  },
  {
    id: 3,
    code: "CTO-CH 314 Đường 30.4 P.HL Q.Ninh",
    address: "Số 310/4 và 314, đường 30 tháng 4 TP. Cần Thơ",
    phone: "(029) 2378 2555",
    hours: "07:00 - 22:30",
    status: "Mở cửa",
  },
];

export function getStores() {
  return Promise.resolve(STORES);
}
