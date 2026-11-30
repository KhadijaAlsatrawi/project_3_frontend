import { useEffect, useState } from "react"
import { getOneEvent, addGuest, removeGuest } from "../../services/eventService"
import { getAllGuests } from "../../services/guestService"
import { Link, useParams } from "react-router"
import { useAuth } from "../../context/AuthContext"

function GetOneEvent() {
  const [event, setEvent] = useState(null)
  const [guests, setGuests] = useState([])
  const { eventId } = useParams()
  const [formattedDate, setFormattedDate] = useState(null)
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    guest: ""
  })

  async function loadEvent() {
    const response = await getOneEvent(eventId)

    const date = new Date(response.date);

    const formatted = new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeZone: "UTC",
    }).format(date);

    setEvent(response)
    setFormattedDate(formatted)
  }

  async function loadGuests() {
    const response = await getAllGuests()
    setGuests(response)
  }

  useEffect(() => {
    loadEvent()
    loadGuests
  }, [])

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    try {
      event.preventDefault()
      const response = await addGuest(eventId)
      setFormData({
        guest: ""
      })
      loadEvent
    } catch (err) {
      setError(err.response.data.message)
    }
  }

  async function handleRemoveGuest(guestId){
    await removeGuest(eventId, guestId)
    loadEvent()
  }
  return (
    <div>
      {event ? <div><h1>Event Details</h1>
        <h2>{event.name}</h2>
        <p><b>Date: </b>{formattedDate}</p>
        <p><b>Time: </b>{event.time}</p>
        <p><b>Location: </b>{event.location}</p>
        <p><b>Description: </b>{event.description}</p>
        <p><b>Number of attendees: </b>{event.numberOfAttendees}/{event.attendees.length}</p>
        <p><b>Type: </b>{event.type.name}</p>
        <p><b>Category: </b>{event.category.name}</p>
        <p><b>Guests: </b>{event.guests.length !== 0 ?
          <>
            {event.guests.map(oneGuest =>
              <>{oneGuest.fullName}  {user._id === event.creator ? <button onClick={()=>{handleRemoveGuest(oneGuest._id)}}>Remove</button>: null}</>
            )}
          </>
          : <>No Guests</>}</p>
        {user._id === event.creator ?
          <div>
            <Link to='/guests/create'>Add new guest</Link>
            <form onSubmit={handleSubmit}>
              <select required name="guest" onChange={handleChange} value={formData.guest}>
                <option value="">Select Guest</option>
                {guests.map(oneGuest =>
                  <option key={oneGuest._id} value={oneGuest._id}>
                    {oneGuest.fullName}
                  </option>
                )}
              </select>
              <button>Add</button>
            </form>
          </div>
          : <div></div>}
      </div>
        : null}
    </div>
  )
}

export default GetOneEvent
