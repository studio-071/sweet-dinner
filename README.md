# SWEET DINNER

GitHub Pages로 공개하는 방법 (설치·코딩 필요 없음)

## 1. 저장소 만들기
1. https://github.com 에 가입하고 로그인합니다.
2. 오른쪽 위 **+ → New repository**를 누릅니다.
3. Repository name에 `sweet-dinner`처럼 영어로 이름을 적고, **Public**을 선택한 뒤 **Create repository**를 누릅니다.

## 2. 파일 올리기
1. 이 폴더의 **내용물 전체**(index.html, style.css, app.js, content.js, images 폴더)를 준비합니다. 폴더째가 아니라 안에 든 파일을 올려야 `index.html`이 저장소 맨 위에 놓입니다.
2. 새 저장소 화면에서 **uploading an existing file**을 누르고, 파일과 `images` 폴더를 한꺼번에 끌어다 놓습니다.
3. 업로드가 끝나면 아래 **Commit changes**를 누릅니다.

## 3. 공개 켜기
1. 저장소 위쪽 **Settings → Pages**로 갑니다.
2. **Source**를 `Deploy from a branch`로, **Branch**를 `main` / `(root)`로 고르고 **Save**를 누릅니다.
3. 1~2분 뒤 `https://내아이디.github.io/sweet-dinner/` 주소로 열립니다. 이 주소를 공유하면 됩니다.

## 그림 넣기 (고유번호 방식)
- 작품마다 **고유번호**가 있고, 제출하지 않은 번호는 그냥 비워 둡니다. 번호가 밀리지 않아요.
- 그림 파일은 `images` 폴더에 **번호 두 자리**로 올립니다. 예: `work04.png`, `work10.jpg` (png, jpg, jpeg, webp 모두 자동 인식)
- 파일 이름은 **영어 소문자**로 쓰세요. `Work04.PNG`처럼 대문자가 섞이면 GitHub에서 못 찾아요.
- 그림이 없는 작품은 분홍 배경만 보입니다.
- `images` 폴더 올리기가 어려우면 그림 파일을 저장소 맨 위(`index.html` 옆)에 바로 올려도 인식해요.
- 권장 크기: 긴 변 약 2000px, 1MB 이하

## 글·이름 고치기, 제출자 추가
1. 저장소에서 `content.js`를 열고 오른쪽 위 **연필 아이콘(Edit)**을 누릅니다.
2. `WORKS`에서 번호에 맞는 줄을 찾아 `title`(그림 이름), `text`(글), `author`(제출자 이름)를 고칩니다. 큰따옴표와 쉼표는 지우지 마세요.
3. 나중에 제출한 사람이 생기면 줄을 하나 복사해서 `no:`의 번호만 바꾸고 붙여 넣으세요. 순서는 상관없고, 사이트가 번호순으로 정렬합니다.
4. **Commit changes**를 누르면 1~2분 뒤 반영됩니다.

## 나만의 주소(선택)
Settings → Pages의 **Custom domain**에 구입한 도메인을 입력하면 됩니다.

## 안 열릴 때
- 404가 뜨면 `index.html`이 저장소 맨 위에 있는지 확인하세요.
- 화면이 비어 있으면 content.js의 따옴표나 쉼표가 빠지지 않았는지 확인하세요.
- 수정했는데 그대로면 1~2분 기다린 뒤 Ctrl+F5(모바일은 새로고침)를 해보세요.

## 기본 이미지(케이크, 리본, 분홍 배경)
`images` 폴더의 `cake.webp`, `ribbon-red.webp`, `bow-dark.webp`, `frame-bg.webp`가 쓰여요. 폴더가 올라가지 않았어도 `assets.js`에 같은 이미지가 들어 있어서 기본 화면은 그대로 보입니다.

## 그림 페이지 배경
그림 뒤에 깔리는 분홍 배경은 `images/frame-bg.webp` 파일이에요. 같은 이름으로 바꿔 올리면 교체됩니다.
