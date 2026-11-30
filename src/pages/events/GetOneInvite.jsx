import { getOneInvite } from "../../services/inviteService"
import { useEffect, useState } from "react"
import { useParams, Link } from "react-router"
import Barcode from "react-barcode"
import Spinner from "../../components/Spinner"

function GetOneInvite() {
    const [invite, setInvite] = useState(null)
    const { inviteId } = useParams()
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    async function loadInvite() {
        try {
            setLoading(true)
            const response = await getOneInvite(inviteId)
            setInvite(response)
            setError(false)
        } catch (err) {
            setError(err.response.data.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadInvite()
    }, [])

    if (loading) {
        return (<Spinner />)
    }

    if (error) {
        return (<p>{error}</p>)
    }

    return (
        <div>
            <h1>My Invite</h1>
            {invite ? <div>
                <h2>{invite.event.name}</h2>

                <p>
                    <b>Date: </b>
                    {new Date(invite.event.date).toLocaleDateString()}
                </p>


                <p>
                    <b>Time: </b>
                    {invite.event.time}
                </p>



                <p>
                    <b>Location:</b>
                    {invite.event.location}
                </p>


                <Barcode value={invite.code} />

                <Link to={`/events/${invite.event._id}`}>Back to the Event</Link>

            </div> : <h3>Loading Invitation...</h3>}

        </div>
    )
}

export default GetOneInvite
