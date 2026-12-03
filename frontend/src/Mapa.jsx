import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function Mapa() {
  return (
    <MapContainer
      center={[-12.957, -38.456]}
      zoom={13}
      style={{ height: '400px', width: '100%', borderRadius: '12px' }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <CircleMarker center={[-12.94524, -38.44689]} radius={10}>
        <Popup>Beiru / Tancredo Neves — localização aproximada</Popup>
      </CircleMarker>

      <CircleMarker center={[-12.96994, -38.46613]} radius={10}>
        <Popup>Pernambués — localização aproximada</Popup>
      </CircleMarker>
    </MapContainer>
  );
}

export default Mapa;
