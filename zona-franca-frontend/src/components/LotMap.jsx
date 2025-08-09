import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png'
});

export default function LotMap({ lots = [] }){
  const center = lots.length ? [lots[0].latitude || 10.4234, lots[0].longitude || -75.5333] : [10.4234, -75.5333];
  return (
    <div style={{height:450, marginBottom:12}}>
      <MapContainer center={center} zoom={15} style={{height:'100%', width:'100%'}}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {lots.map(l => l.latitude && l.longitude && (
          <Marker key={l.id} position={[l.latitude, l.longitude]}>
            <Popup>
              <div style={{width:200}}>
                <h4>{l.title}</h4>
                <p>{l.size_m2 ? l.size_m2 + ' m²' : ''}</p>
                <a href={`/share/${l.id}`} target="_blank" rel="noreferrer">Share</a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
