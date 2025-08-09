import React from 'react';
export default function LotCard({ lot }){
  const shareUrl = `${import.meta.env.VITE_PUBLIC_BASE_URL}/share/${lot.id}`;
  const waLink = `https://wa.me/?text=${encodeURIComponent(shareUrl)}`;
  return (
    <div style={{border:'1px solid #ddd', padding:12, borderRadius:8, marginBottom:12}}>
      <img src={lot.image || '/src/assets/sample-warehouse.jpg'} alt={lot.title} style={{width:'100%', height:140, objectFit:'cover', borderRadius:6}} />
      <h3>{lot.title}</h3>
      <p>{lot.address}</p>
      <p>{lot.size_m2 ? `${lot.size_m2} m²` : ''} — {lot.available ? 'Disponible' : 'No disponible'}</p>
      <div style={{display:'flex', gap:8}}>
        <a href={waLink} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href={'mailto:?subject=Interesado en '+encodeURIComponent(lot.title)+'&body='+encodeURIComponent(shareUrl)}>Email</a>
      </div>
    </div>
  );
}
