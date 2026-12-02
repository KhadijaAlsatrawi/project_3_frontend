import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { createOneEvent, getAllCategories, getAllTypes } from "../../services/eventService"
import { toast } from "react-toastify"
import LocationMap from "../../components/LocationMap"
import "./eventPages.css"

function CreateEvent() {
    const [formData, setFormData] = useState({
        name: '',
        date: '',
        time: '',
        location: null,
        latitude: null,
        longitude: '',
        description: '',
        numberOfAttendees: '',
        type: '',
        category: '',
    })
    const [types, setTypes] = useState([])
    const [categories, setCategories] = useState([])
    const [eventImage, setEventImage] = useState(null)

    const navigate = useNavigate()

    async function loadTypes() {
        try {
            const response = await getAllTypes()
            setTypes(response)
        } catch (error) {
        }
    }

    async function loadCategories() {
        try {
            const response = await getAllCategories()
            setCategories(response)
        } catch (error) {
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
        const data = new FormData()

        data.append("name", formData.name)
        data.append("date", formData.date)
        data.append("time", formData.time)
        data.append("location", formData.location)
        data.append("description", formData.description)
        data.append("numberOfAttendees", formData.numberOfAttendees)
        data.append("type", formData.type)
        data.append("category", formData.category)

        if (formData.latitude != null &&
            formData.longitude != null) {
            data.append("latitude", formData.latitude)
            data.append("longitude", formData.longitude)
        }

        if (eventImage) {
            data.append("eventImage", eventImage)
        }

        try {
            await createOneEvent(data)
            toast.success("Event created")
            navigate('/events')

        } catch (err) {
            if (err.response) {
                console.log(err.response.data)
            } else {
                console.log(err.message)
                }
            }
        }

    function handleLocationSelect(lat, lng) {
        setFormData(previousData => ({
            ...previousData,
            latitude: lat,
            longitude: lng
        }))
    }
    
    function handleImageChange(event) {
        setEventImage(event.target.files[0])
    }
    return (
        <div className="page-wrapper">
            <main className="main-content">
                <div className="form-card form-card--wide">
                    <h1>Add Event</h1>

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
                                    value={formData.date}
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
                                <select required onChange={handleChange} name="type" id="type" value={formData.type}>
                                    <option value="">Select Type</option>
                                    {types.map((oneType) =>
                                        <option key={oneType._id} value={oneType._id}>{oneType.name}</option>
                                    )}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="category">Event category:</label>
                            <select required onChange={handleChange} name="category" id="category" value={formData.category}>
                                <option value="">Select Category</option>
                                {categories.map((onecategory) =>
                                    <option key={onecategory._id} value={onecategory._id}>{onecategory.name}</option>
                                )}
                            </select>
                        </div>
                <label htmlFor="category">Event category:</label>
                <select required onChange={handleChange} name="category" id="category" value={formData.category}>
                    <option value="">Select Category</option>
                    {categories.map((onecategory) => 
                        <option key={onecategory._id} value={onecategory._id}>{onecategory.name}</option>
                    )}


                </select>

                <label htmlFor="eventImage">Event Image:</label>
                <input
                    type="file"
                    id="eventImage"
                    name="eventImage"
                    accept="image/*"
                    onChange={handleImageChange}
                />

                        <div className="form-actions">
                            <button type="submit" className="btn-submit">Add +</button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default CreateEvent