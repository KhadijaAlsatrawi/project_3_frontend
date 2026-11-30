import { useState } from "react";
import { createOneGuest } from "../../services/guestService" 
import { useNavigate } from "react-router"
import { toast } from "react-toastify";

function CreateOneGuest() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        profileImage: ''
    })
    const navigate = useNavigate()

    function handleChange(event) {
        const { name, type, value, checked } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    async function handleSubmit(event){
        event.preventDefault()
        const response = await createOneGuest(formData)
        toast.success("Guest created");
        navigate('/')
    }

    return (
        <div>
            <h1>Create Guest</h1>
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

                <button>Create Guest</button>
            </form>
        </div>
    )
}

export default CreateOneGuest
