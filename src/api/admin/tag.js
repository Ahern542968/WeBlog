import axios from "@/axios"

export function addTags(data) {
    return axios.post("/admin/tags", data)
}

export function getTagPageList(data) {
    return axios.get("/admin/tags/list", { params: data })
}

export function deleteTag(tagId) {
    return axios.delete("/admin/tags", { data: { id: tagId } })
}

export function selectTags(key) {
    return axios.get("/admin/tags/list", { params: { name: key } })
}

export function getTagSelect() {
    return axios.get("/admin/tags")
}


