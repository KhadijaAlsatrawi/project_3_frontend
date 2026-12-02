import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { getOneEvent, updateOneEvent, getAllCategories, getAllTypes } from "../../services/eventService"
import Spinner from "../../components/Spinner"
import LocationMap from "../../components/LocationMap"
import { toast } from "react-toastify"
import "./eventPages.css"

function UpdateOneEvent() {
    const [formData, setFormData] = useState({
        name: '',
        date: '',
        time: '',
        location: '',
        latitude: null,
        longitude: null,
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

    function handleLocationSelect(lat, lng) {
        setFormData((previousData) => ({
            ...previousData,
            latitude: lat,
            longitude: lng,
        }))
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
        toast.success("Event updated")
        navigate('/events')
    }

    if (loading) {
        return <Spinner />
    }

    if (error) {
        return (
            <div className="page-wrapper">
                <main className="main-content main-content--centered">
                    <div className="form-card">
                        <p className="empty-state empty-state--error">{error}</p>
                    </div>
                </main>
            </div>
        )
    }

    return (
        <div className="page-wrapper">
            <main className="main-content">
                <div className="form-card form-card--wide">
                    <h1>Edit Event</h1>

                    <form className="event-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Event name:</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="date">Event Date:</label>
                                <input
                                    type="date"
                                    id="date"
                                    name="date"
                                    value={formData?.date?.slice(0, 10) || ""}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="time">Event Time:</label>
                                <input
                                    type="text"
                                    id="time"
                                    name="time"
                                    value={formData.time}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="location">Event Location:</label>
                            <input
                                type="text"
                                id="location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <p className="map-section-label">Select the event location on the map:</p>
                            <div className="map-box">
                                <LocationMap
                                    latitude={formData.latitude}
                                    longitude={formData.longitude}
                                    onSelect={handleLocationSelect}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Event Description:</label>
                            <input
                                type="text"
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="numberOfAttendees">Event Number Of Attendees:</label>
                                <input
                                    type="number"
                                    id="numberOfAttendees"
                                    name="numberOfAttendees"
                                    value={formData.numberOfAttendees}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="type">Event type:</label>
                                <select
                                    required
                                    onChange={handleChange}
                                    name="type"
                                    id="type"
                                    value={formData.type?._id || formData.type || ""}
                                >
                                    <option value="">Select Type</option>
                                    {types.map((oneType) =>
                                        <option key={oneType._id} value={oneType._id}>{oneType.name}</option>
                                    )}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="category">Event category:</label>
                            <select
                                required
                                onChange={handleChange}
                                name="category"
                                id="category"
                                value={formData.category?._id || formData.category || ""}
                            >
                                <option value="">Select Category</option>
                                {categories.map((onecategory) =>
                                    <option key={onecategory._id} value={onecategory._id}>{onecategory.name}</option>
                                )}
                            </select>
                        </div>

                        <div className="form-actions">
                            <button
                                type="button"
                                className="btn-cancel"
                                onClick={() => navigate('/events')}
                            >
                                Cancel
                            </button>
                            <button type="submit" className="btn-submit">Edit</button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default UpdateOneEvent