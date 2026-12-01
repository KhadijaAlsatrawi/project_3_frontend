import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { createOneEvent, getAllCategories, getAllTypes } from "../../services/eventService"
import "../events/eventPages.css";

function CreateOneEvent() {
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
    const [types, setTypes] = useState([])
    const [categories, setCategories] = useState([])

    const navigate = useNavigate()

    async function loadTypes() {
        try {
            const response = await getAllTypes()
            setTypes(response)
        } catch (error) {
            console.error("Failed to load event types:", error)
        }
    }

    async function loadCategories() {
        try {
            const response = await getAllCategories()
            setCategories(response)
        } catch (error) {
            console.error("Failed to load event categories:", error)
        }
    }

    useEffect(() => {
        loadTypes()
        loadCategories()
    }, [])

    function handleChange(event) {
        setFormData({ ...formData, [event.target.name]: event.target.value })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        await createOneEvent(formData)
        navigate('/events')
    }

    return (
        <div className="form-card">
            <h1>Add Event</h1>

            <form onSubmit={handleSubmit} className="event-form">
                <div className="form-group">
                    <label htmlFor="name">Event Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter Event Name"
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
                            value={formData.date}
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
                            placeholder="e.g., 7:00 PM"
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
                            placeholder="e.g., Venue Name or Online Link"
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
                            placeholder="25"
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
                            value={formData.type}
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
                            value={formData.category}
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
                        placeholder="Provide details about the event, agenda, and what guests should expect..."
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-submit">Create Event</button>
                </div>
            </form>
        </div>
    )
}

export default CreateOneEvent