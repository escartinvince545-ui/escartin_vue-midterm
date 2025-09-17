import {createRouter, createWebHistory} from 'vue-router';
import HomePage from '../component/HomePage.vue';
import HomePage from '../component/AboutPage.vue';
import RegistrationForm from '../component/RegistrationForm.vue';

const routes = [
    {path: '/home', component: HomePage},
    {path: '/about', component: AboutPage},
    {path: '/registrationform', component: RegistrationForm},
]

const router =createRouter({
    history: createWebHistory(),
    routes
});

export default router;