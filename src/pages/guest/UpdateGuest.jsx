import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router"
import { getOneGuest, updateGuest } from "../../services/guestService"
import Spinner from "../../components/Spinner"
import { toast } from "react-toastify";

function UpdateGuest() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    profileImage: ''
  })

  const { guestId } = useParams()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  async function loadGuest() {
    try {
      setLoading(true)
      const response = await getOneGuest(guestId)
      setFormData(response)
      setError(false)
    } catch (err) {
      setError(err.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  const navigate = useNavigate()

  function handleChange(event) {
    const { name, type, value, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  useEffect(() => {
    loadGuest()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    const response = await updateGuest(guestId, formData)
    toast.success("Guest updated");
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
      <h1>Edit Guest</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="fullName">Full Name: </label>
        <input
          type="text"
          name="fullName"
          id="fullName"
          value={formData.fullName}
          onChange={handleChange}
        />

        <label htmlFor="email">Email: </label>
        <input
          type="text"
          name="email"
          id="email"
          value={formData.email}
          onChange={handleChange}
        />

        <label htmlFor="phoneNumber">Phone Number: </label>
        <input
          type="text"
          name="phoneNumber"
          id="phoneNumber"
          checked={formData.phoneNumber}
          onChange={handleChange}
        />

        <label htmlFor="profileImage">Profile Image: </label>
        <input
          type="text"
          name="profileImage"
          id="profileImage"
          checked={formData.profileImage}
          onChange={handleChange}
        />

        <button>Edit Guest</button>
      </form>

    </div>
  )
}

export default UpdateGuest
