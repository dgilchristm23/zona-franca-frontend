import React, {useEffect, useState} from 'react';
import axios from 'axios';
import LotCard from '../components/LotCard';
import LotMap from '../components/LotMap';
import Dashboard from '../components/Dashboard';

const API = import.meta.env.VITE_API_BASE;

export default function LotsPage(){
  const [lots, setLots] = useState([]);
  useEffect(()=> {
    axios.get(`${API}/api/lots`).then(r=> setLots(r.data)).catch(e=> console.error(e));
  },[]);
  return (
    <div style={{display:'flex', gap:12, padding:12}}>
      <div style={{width:'35%'}}>
        <h2>Disponibles</h2>
        {lots.map(l => <LotCard key={l.id} lot={l} />)}
      </div>
      <div style={{flex:1}}>
        <LotMap lots={lots} />
        <Dashboard lots={lots} />
      </div>
    </div>
  );
}
