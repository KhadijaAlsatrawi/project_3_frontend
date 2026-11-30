import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { getOneEvent, updateOneEvent, getAllCategories, getAllTypes } from "../../services/eventService"
import Spinner from "../../components/Spinner"
import "./eventPages.css"

function UpdateOneEvent() {
    const [formData, setFormData] = useState({
        name: '',
        date: '',
        time: '',
        location: '',
        description: '',
        numberOfAttendees: '',
        type: '',
        category: '',
    })

    const { eventId } = useParams()
    const [types, setTypes] = useState([])
    const [categories, setCategories] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()

    function handleChange(event) {
        setFormData({ ...formData, [event.target.name]: event.target.value })
    }

    async function loadEvents() {
        try {
            setLoading(true)
            const response = await getOneEvent(eventId)
            setFormData(response)
            setError(false)
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load event.")
        } finally {
            setLoading(false)
        }
    }

    async function loadTypes() {
        try {
            setLoading(true)
            const response = await getAllTypes()
            setTypes(response)
            setError(false)
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load event types.")
        } finally {
            setLoading(false)
        }
    }

    async function loadCategories() {
        try {
            setLoading(true)
            const response = await getAllCategories()
            setCategories(response)
            setError(false)
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load event categories.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadTypes()
        loadCategories()
        loadEvents()
    }, [])

    async function handleSubmit(event) {
        event.preventDefault()
        await updateOneEvent(eventId, formData)
        navigate('/events')
    }

    if (loading) {
        return <Spinner />
    }

    if (error) {
        return (
            <div className="form-card">
                <p>{error}</p>
            </div>
        )
    }

    return (
        <div className="form-card">
            <h1>Edit Event</h1>

            <form onSubmit={handleSubmit} className="event-form">
                <div className="form-group">
                    <label htmlFor="name">Event Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="date">Date</label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            value={formData?.date?.slice(0, 10) || ''}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="time">Time</label>
                        <input
                            type="text"
                            id="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="location">Location</label>
                        <input
                            type="text"
                            id="location"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="numberOfAttendees">Max Attendees</label>
                        <input
                            type="number"
                            id="numberOfAttendees"
                            name="numberOfAttendees"
                            min="1"
                            value={formData.numberOfAttendees}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="type">Event Type</label>
                        <select
                            required
                            onChange={handleChange}
                            name="type"
                            id="type"
                            value={formData.type?._id || formData.type || ''}
                        >
                            <option value="">Select Type</option>
                            {types.map((oneType) => (
                                <option key={oneType._id} value={oneType._id}>
                                    {oneType.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">Event Category</label>
                        <select
                            required
                            onChange={handleChange}
                            name="category"
                            id="category"
                            value={formData.category?._id || formData.category || ''}
                        >
                            <option value="">Select Category</option>
                            {categories.map((oneCategory) => (
                                <option key={oneCategory._id} value={oneCategory._id}>
                                    {oneCategory.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        className="btn-cancel"
                        onClick={() => navigate(-1)}
                    >
                        Cancel
                    </button>
                    <button type="submit" className="btn-submit">
                        Edit
                    </button>
                </div>
            </form>
        </div>
    )
}

export default UpdateOneEvent