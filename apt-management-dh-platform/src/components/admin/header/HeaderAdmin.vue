<template>
  <header class="header">
    <!-- 왼쪽: 로고와 타이틀 -->
    <div class="header-left">
      <h1 class="logo">디퍼아 에너지플랫폼 - 관리자</h1>
    </div>

    <!-- 가운데: nav 메뉴 -->
    <nav class="header-center">
      <!-- <a href="#" class="nav-link">모듈 1</a> -->
       <div class="dropdown">
        <button class="dropdown-btn">공용부 에너지 & 시설 운영 현황</button>
        <div class="dropdown-content">
          <a id="top" href="#">시설 중심 데이터 구성</a>
          <a id="middle" href="#">에너지원별/시설별 사용량 대시보드</a>
          <a id="bottom" href="#">서브메뉴 3</a>
        </div>
      </div>
      <!-- <a href="#" class="nav-link">모듈 2</a> -->
       <div class="dropdown">
        <button class="dropdown-btn">운영 최적화 시뮬레이터</button>
        <div class="dropdown-content">
          <a id="top" href="#">수익 개선 시뮬레이터</a>
          <a id="middle" href="#">손익 배분 시뮬레이터</a>
          <a id="bottom" href="#">서브메뉴 3</a>
        </div>
      </div>
      <!-- <a href="#" class="nav-link">모듈 3</a> -->
       <div class="dropdown">
        <button class="dropdown-btn">전력 인프라 & 신재생에너지 관제</button>
        <div class="dropdown-content">
          <a id="top" href="#">전력 인프라 관제탐</a>
          <a id="middle" href="#">연에너지 인프라 관제탑</a>
          <a id="bottom" href="#">물에너지 인프라 관제탑</a>
        </div>
      </div>
    </nav>

    <!-- 오른쪽: 계정, 로그아웃, 알림 -->
    <div class="header-right">
      <a href="#" class="nav-link account-link">
      <!-- 아이콘 -->
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8.60124 1.25086C8.60124 1.75459 8.26278 2.17927 7.80087 2.30989C10.1459 2.4647 12 4.41582 12 6.79999V10.25C12 11.0563 12.0329 11.7074 12.7236 12.0528C12.931 12.1565 13.0399 12.3892 12.9866 12.6149C12.9333 12.8406 12.7319 13 12.5 13H8.16144C8.36904 13.1832 8.49997 13.4513 8.49997 13.75C8.49997 14.3023 8.05226 14.75 7.49997 14.75C6.94769 14.75 6.49997 14.3023 6.49997 13.75C6.49997 13.4513 6.63091 13.1832 6.83851 13H2.49999C2.2681 13 2.06664 12.8406 2.01336 12.6149C1.96009 12.3892 2.06897 12.1565 2.27638 12.0528C2.96708 11.7074 2.99999 11.0563 2.99999 10.25V6.79999C2.99999 4.41537 4.85481 2.46396 7.20042 2.3098C6.73867 2.17908 6.40036 1.75448 6.40036 1.25086C6.40036 0.643104 6.89304 0.150421 7.5008 0.150421C8.10855 0.150421 8.60124 0.643104 8.60124 1.25086ZM7.49999 3.29999C5.56699 3.29999 3.99999 4.86699 3.99999 6.79999V10.25L4.00002 10.3009C4.0005 10.7463 4.00121 11.4084 3.69929 12H11.3007C10.9988 11.4084 10.9995 10.7463 11 10.3009L11 10.25V6.79999C11 4.86699 9.43299 3.29999 7.49999 3.29999Z" 
          fill="currentColor" 
          fill-rule="evenodd" 
          clip-rule="evenodd">
          </path>
        </svg>
      <!-- 텍스트 -->
        <span>알림</span>
      </a>
      <a href="#" class="nav-link account-link">
      <!-- 아이콘 -->
        <svg class="icon" width="18" height="18" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M7.5 0.875C5.49797 0.875 3.875 2.49797 3.875 4.5C3.875 6.15288 4.98124 7.54738 6.49373 7.98351C5.2997 8.12901 4.27557 8.55134 3.50407 9.31167C2.52216 10.2794 2.02502 11.72 2.02502 13.5999C2.02502 13.8623 2.23769 14.0749 2.50002 14.0749C2.76236 14.0749 2.97502 13.8623 2.97502 13.5999C2.97502 11.8799 3.42786 10.7206 4.17091 9.9883C4.91536 9.25463 6.02674 8.87499 7.49995 8.87499C8.97317 8.87499 10.0846 9.25463 10.8291 9.98831C11.5721 10.7206 12.025 11.8799 12.025 13.5999C12.025 13.8623 12.2376 14.0749 12.5 14.0749C12.7623 14.075 12.975 13.8623 12.975 13.6C12.975 11.72 12.4778 10.2794 11.4959 9.31166C10.7244 8.55135 9.70025 8.12903 8.50625 7.98352C10.0187 7.5474 11.125 6.15289 11.125 4.5C11.125 2.49797 9.50203 0.875 7.5 0.875ZM4.825 4.5C4.825 3.02264 6.02264 1.825 7.5 1.825C8.97736 1.825 10.175 3.02264 10.175 4.5C10.175 5.97736 8.97736 7.175 7.5 7.175C6.02264 7.175 4.825 5.97736 4.825 4.5Z" 
            fill="currentColor"
            fill-rule="evenodd" 
            clip-rule="evenodd"
          />
        </svg>
      <!-- 텍스트 -->
        <span>계정</span>
      </a>
      <a href="/" class="nav-link account-link">
      <!-- 아이콘 -->
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 1C2.44771 1 2 1.44772 2 2V13C2 13.5523 2.44772 14 3 14H10.5C10.7761 14 11 13.7761 11 13.5C11 13.2239 10.7761 13 10.5 13H3V2L10.5 2C10.7761 2 11 1.77614 11 1.5C11 1.22386 10.7761 1 10.5 1H3ZM12.6036 4.89645C12.4083 4.70118 12.0917 4.70118 11.8964 4.89645C11.7012 5.09171 11.7012 5.40829 11.8964 5.60355L13.2929 7H6.5C6.22386 7 6 7.22386 6 7.5C6 7.77614 6.22386 8 6.5 8H13.2929L11.8964 9.39645C11.7012 9.59171 11.7012 9.90829 11.8964 10.1036C12.0917 10.2988 12.4083 10.2988 12.6036 10.1036L14.8536 7.85355C15.0488 7.65829 15.0488 7.34171 14.8536 7.14645L12.6036 4.89645Z" 
            fill="currentColor" 
            fill-rule="evenodd" 
            clip-rule="evenodd">
          </path>
        </svg>
      <!-- 텍스트 -->
        <span>로그 아웃</span>
      </a>
    </div>
  </header>
</template>

<script>
export default {
  name: "BaseHeader"
}
</script>


<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between; /* 좌/우 배치 */
  background-color: #373737;
  color: #ffffff;
  padding: 0 20px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  z-index: 1000;
  box-sizing: border-box;
  
  gap: 60px; /* 로고와 메뉴 영역 사이 여백 */
}

/* 왼쪽 */
.logo {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
}

/* 가운데 메뉴 */
.header-center {
  flex: 1;                /* 남은 공간을 차지 */
  text-align: left;     /* 중앙 정렬 */
}

.header-center .nav-link {
  margin: 0 20px;
}

.account-link {
  display: inline-flex;   /* 아이콘 + 텍스트 가로 정렬 */
  align-items: center;    /* 수직 가운데 정렬 */
  gap: 5px;               /* 아이콘과 텍스트 간격 */
  color: #ffffff;
  text-decoration: none;
  font-size: 14px;
}

.account-link .icon {
  display: block;
}

.account-link:hover {
  color: #1abc9c;
}

/* 드롭다운 버튼 */
.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-btn {
  background: none;         /* 배경 제거 */
  color: #ffffff;           /* 글자색 (헤더 메뉴와 통일) */
  padding: 8px 14px;
  font-size: 14px;
  font-weight: bold;
  border: none;             /* 테두리 제거 */
  border-radius: 0;         /* 둥근 모서리 제거 */
  cursor: pointer;
}

.dropdown-content {
  display: none;
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  
  /* 🔹 크기 관련 */
  min-width: 280px;     /* 기본 최소 너비 (160px → 250px) */
  max-width: 450px;     /* 필요하다면 최대 크기도 설정 */
  padding: 10px 0;      /* 위아래 여백 키우기 */

  background-color: #212121;
  border: 1px solid #444;
  border-radius: 6px;
  box-shadow: 0px 8px 16px rgba(0,0,0,0.2);
  z-index: 1000;
}

.dropdown-content a {
  color: #ddd;
  padding: 12px 16px;   /* 항목 자체의 크기 키우기 */
  font-size: 15px;      /* 글자 크기 */
  text-decoration: none;
  display: block;
  transition: 0.2s;
}

.dropdown-content a:hover {
  background-color: #1abc9c; /* hover 시 강조 */
  color: #ffffff;
}

/* hover 시 드롭다운 표시 */
.dropdown:hover .dropdown-content {
  display: block;
}

/* 오른쪽 */
.header-right {
  display: flex;
  gap: 15px;
}

.nav-link {
  color: #ffffff;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.nav-link:hover {
  color: #1abc9c;
}
</style>

<style>
body {
  margin: 0;
}
</style>
