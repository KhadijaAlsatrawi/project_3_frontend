import { useState, useEffect } from "react"
import { getAllGuests } from "../services/guestService"
import { getAllEvents } from "../services/eventService"
import { Link } from 'react-router'

function Homepage() {

  const [guests, setGuests] = useState([])

  const [events, setEvents] = useState([])

  async function loadEvents() {
    const response = await getAllEvents()
    setEvents(response)
  }


  async function loadGuests() {
    const response = await getAllGuests()
    setGuests(response)
  }

  useEffect(() => {
    loadGuests()
    loadEvents()
  }, [])
  return (
    <div>
      <h1>Home Page</h1>
      <h2>UpComing Events</h2>
      {events.length !== 0? events.map(oneEvent=>
                <div key={oneEvent._id}>
                    <h2>{oneEvent.name}</h2>
                    <p><b>Location: </b>{oneEvent.location}</p>
                    <p><b>Type: </b>{oneEvent.type.name}</p>
                    <p><b>Category: </b>{oneEvent.category.name}</p>
                    <Link to={`/events/${oneEvent._id}`}>See Details</Link>
                </div>
            ) :<p>No Events Found</p>}
        
      <h2>Exclusive Guests</h2>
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

export default Homepage