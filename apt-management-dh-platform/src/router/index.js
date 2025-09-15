// src/router/index.js
//pages 라우팅
import { createRouter, createWebHistory } from "vue-router";
import LoginForm1 from "@/pages/Login/LoginForm1.vue";
import MainAdmin from "@/pages/main/MainAdmin.vue";

const routes = [
  { path: "/", name: "Login", component: LoginForm1 },
  { path: "/main-admin", name: "MainAdmin", component: MainAdmin },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
