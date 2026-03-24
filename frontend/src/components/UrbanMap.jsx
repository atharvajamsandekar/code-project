import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const UrbanMap = ({ workers = [], hotspots = [] }) => {
  const defaultCenter = [28.6139, 77.209];

  return (
    <div className="h-96 overflow-hidden rounded-xl border border-slate-200">
      <MapContainer center={defaultCenter} zoom={12} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {workers
          .filter((w) => w.current_lat && w.current_lng)
          .map((worker) => (
            <Marker key={`w-${worker.id}`} position={[worker.current_lat, worker.current_lng]}>
              <Popup>
                Worker: {worker.name}
                <br />
                Role: {worker.role}
              </Popup>
            </Marker>
          ))}
        {hotspots
          .filter((h) => h.lat && h.lng)
          .map((hotspot, index) => (
            <Marker key={`h-${index}`} position={[hotspot.lat, hotspot.lng]}>
              <Popup>
                Complaint hotspot: {hotspot.category}
                <br />
                Reports: {hotspot.count}
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
};

export default UrbanMap;
