import { useState, useEffect } from "react"
import { getAllGuests } from "../../services/guestService"
import { Link } from 'react-router'
import Spinner from "../../components/Spinner"

function GetAllGuests() {
    const [guests, setGuests] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    async function loadGuests() {
        try {
            setLoading(true)
            const response = await getAllGuests()
            setGuests(response)
            setError(false)
        } catch (err) {
            setError(err.response.data.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadGuests()
    }, [])

    if(loading){
        return (<Spinner />)
    }
    
    if(error){
        return (<p>{error}</p>)
    }

    return (
        <div>
            <h1>Guest List</h1>
            {guests ? guests.map(oneGuest =>
                <div key={oneGuest._id}>
                    <h3>{oneGuest.fullName}</h3>
                    <h3>{oneGuest.email}</h3>
                    <Link to={`/guests/${oneGuest._id}`}>View Guest Details</Link>
                </div>
            ) : <h3>No Guests Yet</h3>}

        </div>
    )
}

export default GetAllGuests
