import api from "./api"

async function getDashboardStats(){
    const response = await api.get("/admin/stats")
    return response.data
}

export{
    getDashboardStats
}