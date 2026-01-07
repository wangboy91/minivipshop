import { createRouter, createWebHistory } from 'vue-router';
import MainLayout from '../layouts/MainLayout.vue';
import Dashboard from '../views/Dashboard.vue';
import Products from '../views/Products.vue';
import Translations from '../views/Translations.vue';
import Users from '../views/Users.vue';
import Orders from '../views/Orders.vue';
import Contents from '../views/Contents.vue';

const routes = [
    { 
        path: '/', 
        component: MainLayout,
        children: [
            { path: '', name: 'dashboard', component: Dashboard },
            { path: 'users', name: 'users', component: Users },
            { path: 'products', name: 'products', component: Products },
            { path: 'orders', name: 'orders', component: Orders },
            { path: 'translations', name: 'translations', component: Translations },
            { path: 'contents', name: 'contents', component: Contents },
        ]
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
