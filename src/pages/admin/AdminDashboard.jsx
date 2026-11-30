import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/adminService";
import { Link } from "react-router";
import CreatorRequests from "./CreatorRequests";

function AdminDashboard() {
    const [stats, setStats] = useState(null)
    const [error, setError] = useState('')

    async function loadStats(){
        try{
            const response = await getDashboardStats()
            setStats(response)
        } catch(err){
            setError(
                err.response?.data?.message || "Failed to load statistics"
            )
        }
    }

    useEffect(()=>{
        loadStats()
    },[])

  return (
    <div>
        <h1>Admin Dashboard</h1>
        {error ? <p>{error}</p> : null}

        {stats ? (
        <div>
            <div>
                <h3>Total Users</h3>
                <p>{stats.totalUsers}</p>
            </div>


            <div>
                <h3>Total Events</h3>
                <p>{stats.totalEvents}</p>
            </div>

            <div>
                <h3>Total Guests</h3>
                <p>{stats.totalGuests}</p>
            </div>

            <div>
                <h3>Total Invitations</h3>
                <p>{stats.totalInvites}</p>
            </div>

            <div>
                <h3>Upcoming Events</h3>
                <p>{stats.upcomingEvents}</p>
            </div>

            <div>
                <h3>Past Events</h3>
                <p>{stats.pastEvents}</p>
            </div>

            <div>
                <h3>Total Types</h3>
                <p>{stats.totalTypes}</p>
            </div>

            <div>
                <h3>Total Categories</h3>
                <p>{stats.totalCategories}</p>
            </div> 

            <hr />
            <CreatorRequests/>
        </div> ) : (!error && <p>Loading Statistics...</p>)

        }

      
    </div>
  )
}

export default AdminDashboard
