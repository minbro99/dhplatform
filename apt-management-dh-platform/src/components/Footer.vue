<template>
  <div class="footer">
    <p class="copyright mt-2">© 2025 NuriFlex Inc. All Rights Reserved</p>
    
    <!-- 라우터 기반 이동 -->
    <router-link 
      to="/privacy-policy" 
      class="footer-link"
    >
      개인정보처리방침
    </router-link>
  </div>
</template>

<script>
export default {
  name: "BaseFooter"
}
</script>

<style scoped>
.footer {
  position: fixed;
  bottom: 0;      /* 화면 하단 */
  left: 0;
  width: 100%;    /* 가로 전체 */
  text-align: center;
  padding: 10px;
  background-color: #373737;
  color: #ddd;
  z-index: 1000;
}


.footer-link {
  color: #ddd;
  font-weight: 600;
  margin: 8px 0;
  text-decoration: none;
}

.footer-link:hover {
  color: #1abc9c; /* hover 시 민트색 */
}
</style>
