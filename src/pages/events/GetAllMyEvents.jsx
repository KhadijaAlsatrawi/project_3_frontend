import { useState, useEffect } from "react"
import { getAllMyEvents } from '../../services/eventService'
import { Link } from "react-router"
import Spinner from "../../components/Spinner"

function GetAllMyEvents() {
  const [events, setEvents] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  async function loadEvents() {
    try {
      setLoading(true)
      const response = await getAllMyEvents()
      setEvents(response)
      setError(false)
    } catch (err) {
      setError(err.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEvents()
  }, [])

  if (loading) {
    return (<Spinner />)
  }

  if (error) {
    return (<p>{error}</p>)
  }

  return (
    <div>
      <h1>My Events</h1>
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

export default GetAllMyEvents
