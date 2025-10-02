import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useGetVehiclesQuery } from './vehiclesApi';
import 'leaflet/dist/leaflet.css';

export const VehicleMap = () => {
  const { data: vehicles } = useGetVehiclesQuery();

  return (
    <MapContainer
      // Карта работает только с пропсами center и zoom, но в типах они не указаны
      //@ts-ignore
      center={[55.75, 37.61]}
      zoom={5}
      style={{ height: '500px', width: '100%' }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {vehicles?.map(v => (
        <Marker key={v.id} position={[v.latitude, v.longitude]}>
          <Popup>
            {v.name} {v.model} — {v.price}$
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};
