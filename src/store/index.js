import { createStore } from 'vuex'
import { getAdminInfo } from '@/api/admin/user'
import { removeToken } from '@/composables/auth'

const store = createStore({
    state() {
        return {
            // 用户信息
            user: {},
            // 后台侧边栏宽度
            menuWidth: "250px"
        }
    },
    mutations: {
        // 设置全局用户信息
        SET_USERINFO(state, user) {
            state.user = user
        },
        // 展开或缩起侧边栏
        HANDLE_MENU_WIDTH(state) {
            state.menuWidth = state.menuWidth === "250px" ? "64px" : "250px"
        }
    },
    actions: {
        // 获取用户信息
        getAdminInfo({ commit }) {
            return new Promise((resolve, reject) => {
                getAdminInfo().then(res => {
                    commit('SET_USERINFO', res.data)
                    resolve(res.data)
                }).catch(err => {
                    console.log('获取用户信息失败')
                    reject(err)
                })
            })
        },
        // 退出登录
        logout({ commit }) {
            removeToken()
            commit('SET_USERINFO', {})
        }
    }
})

export default store
