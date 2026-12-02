import { useState } from "react";
import { createOneGuest } from "../../services/guestService";
import { useNavigate } from "react-router";
import "../guest/guestPages.css";
import { toast } from "react-toastify";

function CreateOneGuest() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        profileImage: ''
    });
    const [profileImage, setProfileImage] = useState(null)

    const navigate = useNavigate();

    function handleChange(event) {
        const { name, type, value, checked } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault()

        const data = new FormData()

        data.append("fullName", formData.fullName)
        data.append("email", formData.email)
        data.append("phoneNumber", formData.phoneNumber)

        if (profileImage) {
            data.append("profileImage", profileImage)
        }

        try {
            await createOneGuest(data)
            toast.success("Guest created")
            navigate("/")
        } catch (err) {
            console.log(err)
        }
    }

    function handleImageChange(event) {
        setProfileImage(event.target.files[0])
    }

    return (
        <div className="form-card">
            <h1>Create Guest</h1>

            <form onSubmit={handleSubmit} className="event-form">
                <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        placeholder="Enter full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="guest@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="phoneNumber">Phone Number</label>
                        <input
                            type="tel"
                            name="phoneNumber"
                            id="phoneNumber"
                            placeholder="e.g., +973 3300 0000"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="profileImage">Profile Image:</label>

                    <input
                        type="file"
                        id="profileImage"
                        name="profileImage"
                        accept="image/*"
                        onChange={handleImageChange}
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-submit">Create Guest</button>
                </div>
            </form>
        </div>
    );
}

export default CreateOneGuest;