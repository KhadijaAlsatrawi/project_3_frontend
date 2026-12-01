import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { createOneEvent, getAllCategories, getAllTypes } from "../../services/eventService"
import { toast } from "react-toastify";
import LocationMap from "../../components/LocationMap"

function CreateEvent() {
    const [formData, setFormData] = useState({
        name: '',
        date: '',
        time: '',
        location: '',
        latitude: '',
        longitude: '',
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

        await createOneEvent(formData)
        toast.success("Event created")
        navigate('/events')
    }
    function handleLocationSelect(lat, lng) {
        setFormData(previousData => ({
            ...previousData,
            latitude: lat,
            longitude: lng
    }))
}
    return (
        <div>
            <h1>Add Event</h1>

            <form onSubmit={handleSubmit}>

                <label htmlFor="name">Event name:</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <label htmlFor="date">Event Date:</label>
                <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                />

                <label htmlFor="time">Event Time:</label>
                <input
                    type="text"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                />

                <label htmlFor="location">Event Location:</label>
                <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                />

                <p>Select the event location on the map:</p>
                <LocationMap
                    latitude={formData.latitude}
                    longitude={formData.longitude}
                    onSelect={handleLocationSelect}
                />

                <label htmlFor="description">Event Description:</label>
                <input
                    type="text"
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                />

                <label htmlFor="numberOfAttendees">Event Number Of Attendees:</label>
                <input
                    type="number"
                    id="numberOfAttendees"
                    name="numberOfAttendees"
                    value={formData.numberOfAttendees}
                    onChange={handleChange}
                />

                <label htmlFor="type">Event type:</label>
                <select required onChange={handleChange} name="type" id="type" value={formData.type}>
                    <option value="">Select Type</option>
                    {types.map((oneType) => 
                        <option key={oneType._id} value={oneType._id}>{oneType.name}</option>
                    )}


                </select>

                <label htmlFor="category">Event category:</label>
                <select required onChange={handleChange} name="category" id="category" value={formData.category}>
                    <option value="">Select Category</option>
                    {categories.map((onecategory) => 
                        <option key={onecategory._id} value={onecategory._id}>{onecategory.name}</option>
                    )}


                </select>

                <button>Add +</button>
            </form>
        </div>
    )
}

export default CreateEvent
