// allows access to the html (useRef)
import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

// props
function LocationMap({ latitude, longitude, onSelect }) {

    const mapRef = useRef(null)

    useEffect(() => {
        const hasLocation =
            latitude != null && longitude != null

        const position = hasLocation
            ? [latitude, longitude]
            : [26.2285, 50.586]

        const map = L.map(mapRef.current).setView(
            position,
            hasLocation ? 15 : 11
        )

        L.tileLayer(
            "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution: '&copy; OpenStreetMap contributors',
                maxZoom: 19
            }
        ).addTo(map)

        let marker = null

        if (hasLocation) {
            marker = L.marker(position).addTo(map)
        }

        if (onSelect) {
            map.on("click", function (event) {
                const lat = event.latlng.lat
                const lng = event.latlng.lng

                if (marker) {
                    marker.setLatLng([lat, lng])
                } else {
                    marker = L.marker([lat, lng]).addTo(map)
                }

                onSelect(lat, lng)
            })
        }

        return () => {
            map.remove()
        }

    }, [latitude, longitude, onSelect])

    return (
        <div
            ref={mapRef}
            style={{ height: "350px", width: "100%" }}
        />
    )
}

export default LocationMap