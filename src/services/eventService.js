import api from "./api"

async function createOneEvent(eventData){
    const response = await api.post('/events', eventData)
    return response.data
}

async function getAllEvents(){
    const response = await api.get('/events')
    return response.data
}

async function getAllMyEvents(){
    const response = await api.get('/events/my-events')
    return response.data
}

async function getOneEvent(eventId){
    const response = await api.get(`/events/${eventId}`)
    return response.data
}

async function updateOneEvent(eventId, eventData){
    const response = await api.put(`/events/${eventId}`, eventData)
    return response.data
}

async function deleteOneEvent(eventId){
    const response = await api.delete(`/events/${eventId}`)
    return response.data
}

async function getAllTypes(){
    const response = await api.get('/events/types')
    return response.data
}

async function getAllCategories(){
    const response = await api.get('/events/categories')
    return response.data
}

async function createInvite(eventId, eventData){
    const response = await api.post(`/events/invites/${eventId}`, eventData)
    return response.data
}

async function deleteOneInvite(inviteId){
    const response = await api.delete(`/events/invites/${inviteId}`)
    return response.data
}

async function getOneInvite(inviteId){
    const response = await api.get(`/events/invites/${inviteId}`)
    return response.data
}

async function addGuest(eventId, guestId){
    const response = await api.post(`/events/${eventId}/add-guest`, guestId)
    return response.data
}

async function removeGuest(eventId, guestId){
    const response = await api.post(`/events/${eventId}/${guestId}`)

}

export {
    createOneEvent,
    getAllEvents,
    getAllMyEvents,
    getOneEvent,
    updateOneEvent,
    deleteOneEvent,
    getAllTypes,
    getAllCategories,
    createInvite,
    deleteOneInvite,
    getOneInvite,
    addGuest,
    removeGuest
}
