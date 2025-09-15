<template>
  <body>
    <div id="background">
      <div class="login-wrap">
        <img
          id="main-logo"
          src="../assets/login/main_logo_nuricolor.png"
        />
        <form class="form">
          <input
            class="account_place"
            type="search"
            name="adm_id"
            placeholder="아이디"
            autocomplete="on"
          />
          <input
            class="account_place"
            type="password"
            name="adm_pw"
            placeholder="비밀번호"
          />
          <div class="checkbox-container">
          <button 
    type="button" 
    role="checkbox" 
    aria-checked="false" 
    data-state="unchecked" 
    value="" 
    class="checkbox-button" 
    id="idSave" 
    aria-label="ID 저장"
  >
    <!-- <span data-state="unchecked" class="checkbox-icon-container"> -->
      <i class="checkbox-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0.5" y="0.5" width="23" height="23" rx="5.5" stroke="none"></rect>
          <path d="M11.7221 18L6 12.4919L7.73266 10.824L11.3225 14.2796L16.9497 6L19 7.29147L11.7221 18Z" fill="#A0A0A0"></path>
        </svg>
      </i>
    <!-- </span> -->
  </button>

  <input 
    type="checkbox" 
    id="idSave" 
    aria-hidden="true" 
    tabindex="-1" 
    class="hidden-checkbox"
  >
  
  <label 
    class="checkbox-label" 
    for="idSave"
  >
    ID 저장
  </label>
</div>
          <input class="button_place" type="submit" value="로그인" />
        </form>
        <p class="copyright">© 2025 NuriFlex Inc. All Rights Reserved</p>
      </div>
    </div>
  </body>
</template>
<style>
html, body {
    background-color: #343a40; /* 검정색 배경 */
    background-image: url("../assets/login/bg_login_pattern.svg");
    background-size: cover;
    background-repeat: no-repeat;
    margin: 0; /* body의 기본 여백 제거 */
    height: 100%; /* 페이지 전체가 채워지도록 설정 */
}
</style>

<script>
export default {
  name: 'LoginForm',  // 두 단어 이상의 이름을 사용
  props: {
    msg: String
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
body #background {
    /* background-color: #1F1E21;
    width: 100%;
    height: 100%; */

  background-size: cover; /* 배경 이미지가 화면을 꽉 채우도록 설정 */
  background-position: center; /* 배경 이미지가 중앙에 위치하도록 설정 */
  background-repeat: no-repeat; /* 배경 이미지 반복 안함 */
  height: 100vh; /* 뷰포트 높이 100% */
  display: flex;
  justify-content: center; /* 로그인 폼을 수평으로 중앙 정렬 */
  align-items: center; /* 로그인 폼을 수직으로 중앙 정렬 */
}
.login-wrap #main-logo {
    width: 300px;
    padding-right: 0;
    margin: 0 0 30px;
}

.login-wrap {
    position: absolute;
    top: 200px;
    left: 50%;
    transform: translateX(-50%);
    width: 400px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60px 40px;
    border-radius: 10px;
    background: #2D2C2F;
    border: solid 1px #e5e5e5;
    box-shadow: 3px 3px 20px 5px #00000010;
}

.login-wrap form {
    text-align: center;
}
.login-wrap .account_place {
    background-color: #ffffff;
    width: 400px;
    line-height: 50px;
    font-size: 16px;
    margin-bottom: 20px;
    border: none;
    border-radius: 10px;
    border-bottom: 2px solid #999999;
    color: #111111;
}
.login-wrap .checkbox-wrap {
  margin-top: 5px; /* 입력 필드와 체크박스 사이에 여백 추가 */
  text-align: left; /* 체크박스와 텍스트 왼쪽 정렬 */
}
.login-wrap .checkbox-label {
  font-size: 20px; /* 텍스트 크기 설정 */
  color: white; /* 텍스트 색상을 흰색으로 변경 */
  cursor: pointer; /* 텍스트를 클릭 가능하게 설정 */
}


.login-wrap .checkbox-wrap input[type="checkbox"] {
  margin-right: 5px; /* 체크박스와 텍스트 사이의 간격 설정 */
  cursor: pointer; /* 체크박스에 마우스를 올리면 포인터로 변경 */
}

.login-wrap .button_place {
    background-color: #ffffff;
    width: 400px;
    line-height: 50px;
    font-size: 16px;
    margin-bottom: 20px;
    border: none;
    color: #111111;
}
.login-wrap input:last-child {
    margin: 30px 0 0;
}

.login-wrap input:focus {
    border-bottom: 2px solid #111111;
}

.login-wrap input[type=submit] {
    background: #05b4e7;
    color: #fff;
    font-size: 18px;
    font-weight: 800;
    padding: 5px;
    border-radius: 10px;
    cursor: pointer;
    transition: 0.2s ease-in-out;
}

.login-wrap input[type=submit]:hover {
    background: #119cff;
    /*border: #999999;*/
    color: #ffffff;
}

.copyright {
    margin-top: 50px;
    color: #999999;
    font-size: 14px;
}

/* 부모 컨테이너 */
.checkbox-container {
  display: flex;
  align-items: center;
}

/* 버튼 스타일 */
.checkbox-button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 24px;
  height: 24px;
  background: transparent;
  border-radius: 6px;
  outline: none;
  cursor: pointer;
}

/* 체크박스 아이콘 컨테이너 */
.checkbox-icon-container {
  pointer-events: none; /* 아이콘에 클릭 이벤트가 전달되지 않도록 설정 */
}

/* 체크박스 아이콘 스타일 */
.checkbox-icon {
  width: 26px;
  height: 26px;
  border: 2px solid #A0A0A0;
  border-radius: 5px;
}

/* 숨겨진 실제 체크박스 */
.hidden-checkbox {
  position: absolute;
  opacity: 0;
  pointer-events: none;
  width: 24px;
  height: 24px;
  margin: 0;
  transform: translateX(-100%);
}

/* 라벨 스타일 */
.checkbox-label {
  margin-left: 10px;
  font-size: 14px;
  cursor: pointer;
  color: white;
  user-select: none; /* 텍스트 선택 방지 */
}
</style>
