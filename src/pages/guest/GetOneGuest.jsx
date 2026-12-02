import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { deleteGuest, getOneGuest } from "../../services/guestService";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/Spinner"
import { toast } from "react-toastify";
import api from "../../services/api";

function GetOneGuest() {
  const [guest, setGuest] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { guestId } = useParams()
  const { user } = useAuth()

  async function loadGuest() {
    try {
      setLoading(true)
      const response = await getOneGuest(guestId)
      setGuest(response)
      setError(false)
    } catch (err) {
      setError(err.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadGuest()
  }, [])

  async function handleDelete() {
    const response = await deleteGuest(guestId)
    toast.success("Guest deleted")
    navigate('/guests')
  }

  if (loading) {
    return (<Spinner />)
  }

  if (error) {
    return (<p>{error}</p>)
  }

  return (
    <div>
      <h1>Guest Details</h1>
      {guest ? <div>
        <p>Full Name: {guest.fullName}</p>
        <p>Email: {guest.email}</p>
        <p>Phone Number: {guest.phoneNumber}</p>
        {guest.profileImage ? (
        <img
            src={`${api.defaults.baseURL}${guest.profileImage}`}
            alt={guest.fullName}
            width="150"
        />):null}
        {String(guest.creator) === String(user._id) ?
          <div>
            <Link to={`/guests/${guest._id}/edit`}>Edit Guest</Link>
            <button onClick={handleDelete}>Delete Guest</button>
          </div> : null}

      </div> : <h3>No Guest Found</h3>}
    </div>
  )
}

export default GetOneGuest
