import './App.css'
import { useEffect, useState } from 'react'
import axios from 'axios';


function App() {

  const [token, setToken] = useState('');
  // const [spotify, setSpotify] = useState([]);

  const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
  const CLIENT_SECRET = import.meta.env.VITE_CLIENT_SECRET;


  console.log(CLIENT_ID)
  console.log(CLIENT_SECRET)

  useEffect( () => {
    const getApi = async () => {
      try {
        const response = await axios.post("https://accounts.spotify.com/api/token", "grant_type=client_credentials" ,{
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Basic ${btoa(`${CLIENT_ID}:${CLIENT_SECRET}`)}`
          }
        })
        setToken(response.data.access_token);
      } catch (error) {
        throw new Error(`Recieved Error: ${error}.`)
      } finally {
        console.log(`Processing`)
      }
    }
    getApi();
  }, [])

  return (
    <>

      <p>{token}</p>
    </>
  )
}

export default App
