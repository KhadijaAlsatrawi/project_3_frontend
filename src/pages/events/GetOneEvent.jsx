import { useEffect, useState } from "react"
import { getOneEvent, addGuest, removeGuest, deleteOneEvent } from "../../services/eventService"
import { createInvite, findMyInvite, deleteOneInvite } from "../../services/inviteService"
import { getAllGuests } from "../../services/guestService"
import { Link, useParams, useNavigate } from "react-router"
import { useAuth } from "../../context/AuthContext"
import Spinner from "../../components/Spinner"
import LocationMap from "../../components/LocationMap"
import { toast } from "react-toastify";

function GetOneEvent() {
  const [event, setEvent] = useState(null)
  const [guests, setGuests] = useState([])
  const { eventId } = useParams()
  const [formattedDate, setFormattedDate] = useState(null)
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    guestId: ""
  })
  const navigate = useNavigate()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  async function loadEvent() {
    try {
      setLoading(true)
      const response = await getOneEvent(eventId)

      const date = new Date(response.date);

      const formatted = new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeZone: "UTC",
      }).format(date);

      setEvent(response)
      setFormattedDate(formatted)
      setError(false)
    } catch (err) {
      setError(err.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  async function loadGuests() {
    if (user) {
      const response = await getAllGuests()
      setGuests(response)
    }
  }

  useEffect(() => {
    loadEvent()
    loadGuests()
  }, [])

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    try {
      event.preventDefault()
      const response = await addGuest(eventId, formData)
      setFormData({
        guestId: ""
      })
      toast.success("Guest added")
      loadEvent()
    } catch (err) {
      setError(err.response.data.message)
    }
  }

  async function handleRemoveGuest(guestId) {
    await removeGuest(eventId, guestId)
    toast.success("Guest removed")
    loadEvent()
  }

  async function handleCreateInvite() {
    try {
      const response = await createInvite(eventId)
      toast.success("Invite created")
      navigate(`/invites/${response._id}`)
    } catch (err) {
      console.log(err.response?.data)
    }
  }

  async function handleFindInvite() {
    try {
      const response = await findMyInvite(eventId)
      navigate(`/invites/${response._id}`)
    } catch (err) {
      console.log(err.response?.data)
    }
  }

  async function handleDeleteInvite() {
    try {
      const response = await findMyInvite(eventId)
      await deleteOneInvite(response._id)
      toast.success("Invite deleted")
      loadEvent()
      loadGuests()
    } catch (err) {
      console.log(err.response?.data)
    }
  }

  async function handledeleteEvent() {
    try {
      await deleteOneEvent(eventId)
      toast.success("Event deleted")
      navigate('/events/my-events')
    } catch (err) {
      console.log(err.response?.data)
    }
  }

  if (loading) {
    return (<Spinner />)
  }

  if (error) {
    return (<p>{error}</p>)
  }

  return (
    <div>
      {event ? <div><h1>Event Details</h1>
        <h2>{event.name}</h2>
      {event.eventImage ? (
          <img
              src={`${import.meta.env.VITE_BACK_END_SERVER_URL}${event.eventImage}`}
              alt={event.name}
              width="300"
          />
      ) : null}
        <p><b>Date: </b>{formattedDate}</p>
        <p><b>Time: </b>{event.time}</p>
        <p><b>Location: </b>{event.location}</p>
        {event.latitude != null && event.longitude != null ? (
            <LocationMap
                latitude={event.latitude}
                longitude={event.longitude}
            />
        ) : (
            <p>No map location available</p>
        )}
        <p><b>Description: </b>{event.description}</p>
        <p><b>Number of attendees: </b>{event.attendees.length} of {event.numberOfAttendees}</p>
        <p><b>Type: </b>{event.type.name}</p>
        <p><b>Category: </b>{event.category.name}</p>
        <div><b>Guests: </b>{event.guests.length !== 0 ?
          <>
            {event.guests.map(oneGuest =>
              <div key={oneGuest._id}>
                {oneGuest.fullName}  {user? user._id === event.creator ?
                  <button onClick={() => { handleRemoveGuest(oneGuest._id) }}>Remove</button>
                  : null : null}
              </div>
            )}
          </>
          : <>No Guests</>}</div>
        {user ?
          user.role === 'user' ?
            <div>
              {event.attendees !== 0 ?
                event.attendees.includes(user._id) ?
                  <>
                    <button onClick={handleFindInvite}>View Invite</button>
                    <button onClick={handleDeleteInvite}>Unregister</button>
                  </>
                  : <button onClick={handleCreateInvite}>Register</button>
                : null}
            </div>
            : user._id === event.creator ?
              <div>
                <Link to='/guests/create'>Add new guest</Link>
                <form onSubmit={handleSubmit}>
                  <select required name="guestId" onChange={handleChange} value={formData.guestId}>
                    <option value="">Select Guest</option>
                    {guests.map(oneGuest =>
                      <option key={oneGuest._id} value={oneGuest._id}>
                        {oneGuest.fullName}
                      </option>
                    )}
                  </select>
                  <button>Add</button>
                </form>
                <Link to={`/events/${eventId}/edit`}>Update event</Link>
                <button onClick={handledeleteEvent}>Delete Event</button>
              </div>
              : <div></div>
          : null}
      </div>
        : null}
    </div>
  )
}

export default GetOneEvent
