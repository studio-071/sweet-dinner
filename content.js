/* ============================================================
   여기만 고치면 됩니다. (따옴표 "" 는 지우지 마세요)
   - 그림 파일은 images 폴더에 work01.jpg ~ work20.jpg 이름으로 올리면 자동 연결돼요.
   - 줄바꿈은 \n 으로 씁니다. (글 안에서 Enter로 줄을 바꾸면 오류가 나요!)
   - 글 안에 큰따옴표를 쓰고 싶으면 \" 로 쓰세요.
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

const SAMPLE = "오늘도 수고했어! 밥, 목욕, 아니면…";

/* ------------------------------------------------------------
   제출된 작품 목록 (제출한 사람 것만 적으세요. 순서는 상관없어요 → 번호순으로 자동 정렬)
   no     = 고유번호. 작품 주소(#art-번호)와 그림 파일명(work번호.png)이 이 번호로 정해져요.
   title  = 그림 이름
   text   = 글 (300자 내외)
   author = 제출자 이름 (선택, 비워 두면 안 보여요)
   img    = (선택) 파일명을 따로 쓸 때만. 예: img:"images/내그림.png"
   ※ 빠진 번호(6, 7 등)는 그냥 적지 않으면 돼요. 나중에 제출되면 한 줄만 추가하세요.
   ------------------------------------------------------------ */
const WORKS = [
  {no:1, title:"현결", text:SAMPLE, author:"문한결, 현태정"},
  {no:2, title:"KEYTE", text:SAMPLE, author:"시어도어 캐링턴, 키예스 C. 캐링턴"},
  {no:3, title:"MEDEN", text:SAMPLE, author:"메리블랑 뒤프레, 에덴 아리안느"},
  {no:4, title:"Jeraphim", text:SAMPLE, author:"요한나 데 에덴디아, 세라피나 아델하이드 세브리노"},
  {no:5, title:"유릴", text:SAMPLE, author:"에이프릴 로망스, 유진 블레이크"},
  {no:8, title:"WIZARD BAKERY", text:"저주인지 축복인지 아리송한 문장들이 속절없이 귓가를 스치우는 것을 듣다가, 미하엘은 다시 한번 까무룩 눈을 감았다. 이번에는 눈부신 광경도 고요한 어둠도 찾아오지 않았다. 그저 따스한 체온이 그의 곁을 내도록 지켜주었다.\n인간의 삶만큼이나 슬픔은 끝나지 않는다. 동시에 삶 이상으로 어떤 이야기는 끝을 맺지 않는다. 이것은 단지 어느 연인의 평범한 저녁 식사에 관한 이야기이므로.\n\n전문 : https://docs.google.com/document/d/1K0S-AT9xPa6aQwMT3-_zv62I4EhvbDs-hT38Ic0JXEU/edit?usp=sharing", author:"미하엘 디트리히 / 사이키 데프레카치오"},
  {no:9, title:"SUYO", text:SAMPLE, author:"차지수, 최요한"},
  {no:10, title:"Hereditary", text:SAMPLE, author:"정태윤, 반야"},
   {no:11, title:"SeSae", text:"Dinner 🍽️\n\nSeSae Restaurant 오신 것을 환영합니다!\n\n날씨가 쌀쌀한데 오는 길은 괜찮으셨나요? 따뜻한 식사가 필요한 시점이겠습니다.마침, 당신을 위한 자리가 마련되어 있습니다. 그리고 당신을 위한 맛있는 요리도요. 자, 자리로 안내해 드리겠습니다.\n\n오늘의 디너는 3단계의 코스 요리로 진행됩니다. 어떤 코스냐고요?\n아주 달콤하고, 에로한…\n\n… 식사 중 …\n\nSeSae Restaurant 의 Dinner 코스는 어떠셨나요?\n라고 물으며 식사 자리의 종료를 알려야 할 시간이지만, 아직 코스는 끝나지 않을 모양입니다.\n\n… 그러니 부디, 계속해서 즐겨주시길!\n아주 달콤하고, 에로하게…\n\n영원히.\n\nFor U 🍴\n\n전문 - https://docs.google.com/document/d/1h4dnOPCBWYidYx_g5lf545r_rY7vX9RuyqajAU0gxyg/edit?usp=sharing", author:"백세리, 단새롬"},
  {no:12, title:"딸기초코", text:"\"건강에 좋은 마 조림 한 입, 아앙~❤️\"\n\"이러면 먹기 힘들잖아, 요루.\"", author:"요루, 유마"},
  {no:13, title:"코뮹", text:SAMPLE, author:"타치바나 아야세, 카스가이 신야"}
];

/* 메뉴판 구분: [시작번호, 끝번호(포함), 이름]
   범위 안에 작품이 하나도 없으면 그 구분은 자동으로 숨겨져요. */
const COURSES = [[1,4,"애피타이저"],[5,10,"메인"],[11,99,"디저트"]];
