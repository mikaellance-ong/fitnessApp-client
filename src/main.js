import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import "notyf/notyf.min.css";
import './style.css';

import { createApp } from 'vue'
import { createPinia } from "pinia";
import App from './App.vue'

import HomePage from "./pages/Home.vue";
import RegisterPage from "./pages/Register.vue";
import WorkoutsPage from "./pages/Workouts.vue";
import LoginPage from "./pages/Login.vue";
import LogoutPage from "./pages/Logout.vue";

import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "Home",
            component: HomePage,
        },
        {
            path: "/workouts",
            name: "Workouts",
            component: WorkoutsPage,
        },
        {
            path: "/register",
            name: "Register",
            component: RegisterPage,
        },
        {
            path: "/login",
            name: "Login",
            component: LoginPage,
        },
        {
            path: "/logout",
            name: "Logout",
            component: LogoutPage,
        },
        /*{
            path: "/:catchAll(.*)",
            component: ErrorPage,
        }*/
    ]
});

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount("#app");