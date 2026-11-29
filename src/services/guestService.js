import api from "./api"

async function createOneGuest(guestData){
    const response = await api.get('/guests/create', guestData)
    return response.data
}

async function getAllGuests(){
    const response = await api.get('/guests')
    return response.data
}

async function getOneGuest(guestId){
    const response = await api.get(`/guests/${guestId}`)
    return response.data
}

async function updateGuest(guestId, guestData){
    const response = await api.put(`/guests/${guestId}`, guestData)
    return response.data
}

async function deleteGuest(guestId){
    const response = await api.delete(`/guests/${guestId}`)
    return response.data
}

export {
    createOneGuest,
    getAllGuests,
    getOneGuest,
    updateGuest,
    deleteGuest
}
