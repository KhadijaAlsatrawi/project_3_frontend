import { useState, useEffect } from "react"
import { getAllEvents } from '../../services/eventService'
import { Link } from "react-router"

function GetAllEvents() {
    const [events, setEvents] = useState([])

    async function loadEvents() {
        const response = await getAllEvents()
        setEvents(response)
    }

    useEffect(() => {
        loadEvents()
    }, [])


    return (
        <div>
            <h1>Events List</h1>
            {events.length !== 0 ? events.map(oneEvent =>
                <div key={oneEvent._id}>
                    <h2>{oneEvent.name}</h2>
                    <p><b>Location: </b>{oneEvent.location}</p>
                    <p><b>Type: </b>{oneEvent.type ? oneEvent.type.name : <>Not specified </>}</p>
                    <p><b>Category: </b>{oneEvent.category ? oneEvent.category.name : <>Not specified </>}</p>
                    <Link to={`/events/${oneEvent._id}`}>See Details</Link>
                </div>
            ) : <p>No Events Found</p>}
        </div>
    )
}

export default GetAllEvents