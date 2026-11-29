import { useState, useEffect } from "react"
import { getAllGuests } from "../../services/guestService"
import { Link } from 'react-router'

function GetAllGuests() {
    const [guests, setGuests] = useState([])

    async function loadGuests() {
        const response = await getAllGuests()
        setGuests(response)
    }

    useEffect(()=>{
        loadGuests()
    }, [])

  return (
    <div>
        <h1>Guest List</h1>
        {guests ? guests.map(oneGuest => 
        <div key={oneGuest._id}>
            <h3>{oneGuest.fullName}</h3>
            <h3>{oneGuest.email}</h3>
            <Link to={`/guests/${oneGuest._id}`}>View Guest Details</Link>
        </div>
        ) : <h3>No Guests Yet</h3>}
      
    </div>
  )
}

export default GetAllGuests
