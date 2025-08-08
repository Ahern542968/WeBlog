import axios from "@/axios"

export function login(username, password) {
    return axios.post("/users/login", {username, password})
}

export function getAdminInfo() {
    return axios.get("/users/me")
}

export function updateAdminPassword(data) {
    return axios.post("/users/password/update", data)
}