import { useEffect, useState } from "react";
import { getCreatorRequests, acceptCreatorRequest, rejectCreatorRequest } from "../../services/creatorRequestService";

function CreatorRequests() {
    const [requests, setRequests] = useState([])
    const [error, setError] = useState("")

    async function loadRequests(){
        try{
            const response = await getCreatorRequests()
            setRequests(response)
        } catch(err){
            setError("Failed to load requests")
        }
    }

    useEffect(()=>{
        loadRequests()
    },[])

    async function handleAccept(userId){
        try{
            await acceptCreatorRequest(userId)
            loadRequests()
        } catch(err){
            setError("Failed to accept request")
        }
    }

    async function handleReject(userId){
        try{
            await rejectCreatorRequest(userId)
            loadRequests()
        } catch(err){
            setError("Failed to reject request")
        }
    }
    
  return (
    <div>
      <h2>Creator Requests ({requests.length})</h2>
      {error ? <p>{error}</p> : null}

      {requests.length > 0 ? (
        <div>
            {requests.map(oneRequest => (
                <div key={oneRequest._id}>
                    <h3>{oneRequest.fullName}</h3>
                    <p>Email: {oneRequest.email}</p>
                    <p>Status: {oneRequest.creatorRequest}</p>
                    <button onClick={()=>{
                        handleAccept(oneRequest._id)
                    }}>Accept</button>

                    <button onClick={()=>{
                        handleReject(oneRequest._id)
                    }}>Reject</button>
                </div>
            ))}
        </div>
      ):(<p>No Pending Requests</p>)}
    </div>
  )
}

export default CreatorRequests
