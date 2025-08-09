import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
const API = import.meta.env.VITE_API_BASE;

export default function SharePage(){
  const { token } = useParams();
  const [html, setHtml] = useState('<p>Loading...</p>');
  useEffect(()=> {
    axios.get(`${API}/api/share/${token}`).then(r=> setHtml(r.data)).catch(e=> setHtml('<p>Not found</p>'));
  },[token]);
  return <div dangerouslySetInnerHTML={{__html: html}} />;
}
