import './App.css'
import { useEffect, useState } from 'react'
import axios from 'axios';
import Container from './pages/Container';

function App() {

  const [token, setToken] = useState('');
  const [playlist, setPlaylist] = useState<any[]>([]);
  // const [spotify, setSpotify] = useState([]);

  const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
  const CLIENT_SECRET = import.meta.env.VITE_CLIENT_SECRET;
  const PLAYLIST_ID: string | undefined = `0vvXsWCC9xrXsKd4FyS8kM`;


  console.log(CLIENT_ID)
  console.log(CLIENT_SECRET)

  useEffect(() => {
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
  }, [CLIENT_ID, CLIENT_SECRET]);

  useEffect(() => {

    if (!token) {
      return;
    }

    const getPlaylist = async () => {
      try {
            const response = await axios.get(`https://api.spotify.com/v1/playlists/${PLAYLIST_ID}`, {
            headers: {
              Authorization: `Bearer ${token}`
            },
            params: {
              market: "US",
              }
            }
          )
        setPlaylist(response.data.items.items);
      } catch (err) {
        throw new Error(`Recieved Error: ${err}, when processing the request...`)
      } finally {
        console.log(`Process completed.`);
      }

    }
    getPlaylist();
  }, [token])

  return (
    <>

      <p>{token}</p>

      <pre>{JSON.stringify(playlist[0], null, 2)}</pre>
      <ul>
        {
          playlist.map((item, index) => {
            return (
              <li key={index}>{item.item.name}</li>
            )
          })
        }
      </ul>
    </>
  )
}

export default App
