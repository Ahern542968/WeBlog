import router from '@/router/index'
import {getToken, removeToken} from '@/composables/auth'
import {showMessage} from '@/composables/util'
import store from '@/store'
import {showPageLoading, hidePageLoading} from '@/composables/util'


// 全局前置守卫
router.beforeEach(async (to, from, next) => {
    console.log('全局前置守卫 >>>>')
    showPageLoading()
    // if (to.name !== 'Login' && !isAuthenticated) next({ name: 'Login' })
    // else next()

    const token = getToken()

    // 后台请求逻辑处理
    // 未登录，强制跳转登录页
    if (!token && to.path.startsWith('/admin')) {
        showMessage('请先登录', 'warning')
        next({path: '/login'})
        return
    }

    console.log('to.path:', to.path, 'to.hash:', to.hash)
    console.log("xx")
    console.log(token)
    if (!token && to.path === '/login') {
        // 没 token 访问登录页，放行

        next()
        return
    }

    // 如果用户已登录，则自动获取用户信息，并使用全局状态管理
    if (token) {
        console.log('获取登录用户信息。。。。')
        try {
            await store.dispatch('getAdminInfo')
        } catch (error) {
            // token 无效或获取身份失败，跳登录页
            showMessage('身份验证失败，请重新登录', 'warning')
            removeToken() // 清除无效 token
            next({path: '/login'})
            return
        }

        // 防止重复登录
        if (to.path == '/login') {
            next({path: '/admin'})
        }
    }
    next()
})

router.afterEach((to, from) => {
    // 设置页面标题
    let title = (to.meta.title ? to.meta.title : '') + ' - WeBlog'
    document.title = title

    hidePageLoading()
})
