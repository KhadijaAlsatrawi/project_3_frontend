import api from "./api"

async function createInvite(eventId, eventData){
    const response = await api.post(`/invites/${eventId}`, eventData)
    return response.data
}

async function deleteOneInvite(inviteId){
    const response = await api.delete(`/invites/${inviteId}`)
    return response.data
}

async function getOneInvite(inviteId){
    const response = await api.get(`/invites/${inviteId}`)
    return response.data
}

async function getMyInvites() {
    const response = await api.get('/invites')
    return response.data
}

async function findMyInvite(eventId) {
    const response = await api.get(`/invites/events/${eventId}`)
    return response.data
}

export {
    createInvite,
    deleteOneInvite,
    getOneInvite,
    getMyInvites,
    findMyInvite
}
