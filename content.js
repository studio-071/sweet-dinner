/* ============================================================
   여기만 고치면 됩니다. (따옴표 "" 는 지우지 마세요)
   - 그림 파일은 images 폴더에 work01.jpg ~ work20.jpg 이름으로 올리면 자동 연결돼요.
   - 줄바꿈은 \n 으로 씁니다.
   ============================================================ */
const SITE = {
  "logo1": "SWEET",
  "logo2": "DINNER",
  "hint": "로고를 눌러 입장하세요",
  "line1": "今日も一日お疲れ様!\nご飯、お風呂、それとも…",
  "line2": "오늘도 수고했어!\n밥, 목욕, 아니면…",
  "footer": [
    "SWEET DINNER",
    "저녁식사 테마",
    "글/그림 이름"
  ],
  "mainImage": "images/cake.webp",
  "menuTitle": "TODAY’S MENU",
  "menuSub": "먹고 싶은 메뉴를 골라주세요"
};

const SAMPLE = "여기에 300자 정도의 글이 들어갑니다. 그림에 대한 이야기, 만든 계기, 좋아하는 부분을 편하게 적어주세요.";

/* ------------------------------------------------------------
   제출된 작품 목록 (제출한 사람 것만 적으세요. 순서는 상관없어요 → 번호순으로 자동 정렬)
   no     = 고유번호. 작품 주소(#art-번호)와 그림 파일명(work번호.png)이 이 번호로 정해져요.
   title  = 그림 이름
   text   = 글 (300자 내외)
   author = 제출자 이름 (선택, 비워 두면 안 보여요)
   img    = (선택) 파일명을 따로 쓸 때만. 예: img:"images/내그림.png"
   ※ 빠진 번호(6, 7, 11 등)는 그냥 적지 않으면 돼요. 나중에 제출되면 한 줄만 추가하세요.
   ------------------------------------------------------------ */
const WORKS = [
  {no:1, title:"작품 01", text:SAMPLE, author:""},
  {no:2, title:"작품 02", text:SAMPLE, author:""},
  {no:3, title:"작품 03", text:SAMPLE, author:""},
  {no:4, title:"작품 04", text:SAMPLE, author:""},
  {no:5, title:"작품 05", text:SAMPLE, author:""},
  {no:8, title:"작품 08", text:SAMPLE, author:""},
  {no:9, title:"작품 09", text:SAMPLE, author:""},
  {no:10, title:"작품 10", text:SAMPLE, author:""},
  {no:12, title:"작품 12", text:SAMPLE, author:""},
  {no:13, title:"작품 13", text:SAMPLE, author:""}
];

/* 메뉴판 구분: [시작번호, 끝번호(포함), 이름]
   범위 안에 작품이 하나도 없으면 그 구분은 자동으로 숨겨져요. */
const COURSES = [[1,4,"애피타이저"],[5,10,"메인"],[11,99,"디저트"]];
