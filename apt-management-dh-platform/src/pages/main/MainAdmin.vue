<template>
  
    <!-- 상단 헤더 -->
    <Header />

    <div>
    <!-- 메인 영역 -->
    <div class="dashboard">
        <main class="dashboard-main">
      <!-- 좌측 -->
      <div class="left-panel">
        <section class="card1">
          <h3>금일 운영 현황</h3>
          <p>금일 발전량: <strong>133.00 kWh</strong></p>
          <p>금월 발전량: <strong>2,500.00 kWh</strong></p>
        </section>

        <section class="card2">
          <h3>아파트 정보</h3>
          <p>아파트명 : 디에이치퍼스티어아이파크 아파트</p>
          <p>도로명 주소 : 서울특별시 강남구 개포로 310</p>
          <p>지번 주소 : 서울특별시 강남구 개포동 660-1</p>
        </section>

        <section class="card3">
          <h3>기상 정보</h3>
          <p>일출: 06:05</p>
          <p>일몰: 18:32</p>
          <p>풍향: 남</p>
          <p>풍속: 1.9 m/s</p>
          <p>온도: 28℃</p>
          <p>습도: 72%</p>
        </section>

        <section class="card4">
          <h3>태양광 설정 정보</h3>
          <p>인버터 수량: 1 EA</p>
          <p>인버터 용량: 60 kW</p>
          <p>발전 추종율: 85%</p>
        </section>

        <section class="card5">
          <h3>ESS 설정 정보</h3>
          <p>PCS 용량: 80 kW</p>
          <p>배터리 용량: 274 kWh</p>
          <p>SOC 범위: 20 ~ 70%</p>
        </section>

        <section class="card6">
          <h3>이벤트</h3>
          <p>이벤트 정보가 없습니다.</p>
        </section>
      </div>

      <!-- 우측 -->
      <div class="right-panel">
        <section class="card large">
          <h3>실시간 전력 흐름</h3>
          <div class="flow-chart">
            <div class="box">Solar<br/>25.50 kW</div>
            <div class="box">Load</div>
            <div class="box">PCS<br/>0.00 kW</div>
            <div class="box">BMS<br/>0.00 kWh</div>
          </div>
        </section>

        <section class="card large">
          <h3>발전량 및 충방전량 차트</h3>
          <div class="chart-placeholder">
            (여기에 차트 자리)
          </div>
        </section>
      </div>
    </main>
    </div>
    </div>
  <!-- 하단 푸터 -->
   <Footer />
</template>

<script setup>
import Header from '@/components/admin/header/HeaderAdmin.vue'   // 헤더 가져오기
import Footer from '@/components/Footer.vue'   // 푸터 가져오기


</script>

<style scoped>
.main { 
  max-width: 720px; 
  margin: 10vh auto; 
}

.dashboard {
  background-color: #1f1f23;
  color: #fff;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.dashboard-main {
  flex: 1;
  display: flex;
  padding: 20px;
  gap: 20px;
}

.left-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.right-panel {
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.card {
  background: #2d2c2f;
  padding: 15px;
  border-radius: 8px;
}

.card.large {
  flex: 1;
}

.flow-chart {
  display: flex;
  justify-content: space-around;
  padding: 20px;
}

.flow-chart .box {
  border: 1px solid #888;
  padding: 10px;
  border-radius: 6px;
  width: 120px;
  text-align: center;
}

.chart-placeholder {
  height: 200px;
  background: #333;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #aaa;
}
</style>
