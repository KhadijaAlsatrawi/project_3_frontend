import api from "./api"

async function requestCreator(){
    const response = await api.post("/creator-requests")
    return response.data
}

async function getCreatorRequests(){
    const response = await api.get("/creator-requests")
    return response.data
}

async function acceptCreatorRequest(userId){
    const response = await api.patch(`/creator-requests/${userId}/accept`)
    return response.data
}   

async function rejectCreatorRequest(userId){
    const response = await api.put(`/creator-requests/${userId}/reject`)
    return response.data
}

export{
    requestCreator,
    getCreatorRequests,
    acceptCreatorRequest,
    rejectCreatorRequest
}