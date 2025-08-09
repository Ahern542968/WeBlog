import {createRouter, createWebHashHistory, createWebHistory } from 'vue-router';
import AdminIndex from '@/pages/admin/index.vue';
import NotFound from '@/pages/404.vue';
import AdminLogin from '@/pages/admin/login.vue';
import Admin from '@/layouts/admin.vue'
import AdminArticleList from '@/pages/admin/article-list.vue'
import AdminTagList from '@/pages/admin/tag-list.vue'


const routes = [
    {
        path: '/login',
        component: AdminLogin,
        meta: {title: '登录页'}
    },
    {
        path: '/admin',
        component: Admin,
        children: [
            {path: '', component: AdminIndex, meta: {title: '仪表盘'}},
            {path: 'article/list', component: AdminArticleList, meta: {title: '文章管理'}},
            {path: 'tag/list', component: AdminTagList, meta: {title: '标签管理'}},
        ]
    },
    // 404 必须放最后
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound
    }
]


const router = createRouter({
    // 4. 内部提供了 history 模式的实现。为了简单起见，我们在这里使用 hash 模式。
    // history: createWebHashHistory(''),
    history: createWebHistory(''),
    routes, // `routes: routes` 的缩写
})

// ES6 模块导出语句，它用于将 router 对象导出，以便其他文件可以导入和使用这个对象
export default router