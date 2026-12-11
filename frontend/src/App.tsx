import './App.css'
import { useEffect, useState } from 'react'
import axios from 'axios';
import Card from './pages/Card';

function App() {

  const [token, setToken] = useState('');
  const [playlist, setPlaylist] = useState<any[]>([]);
  const [search, setSearch] = useState<string>('');
  // const [spotify, setSpotify] = useState([]);

  const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
  const CLIENT_SECRET = import.meta.env.VITE_CLIENT_SECRET;
  const PLAYLIST_ID: string | undefined = `0vvXsWCC9xrXsKd4FyS8kM`;


  console.log(CLIENT_ID)
  console.log(CLIENT_SECRET)
  console.log(search)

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

  const timeConvert = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes}:${seconds}`
  }


  return (
    <main className="min-h-screen bg-indigo-950 px-6 py-8 text-white">
      <h1 className="mb-6 text-center text-3xl font-bold">Spotify Dashboard</h1>
      <section className="mx-auto w-full max-w-5xl">

        <input 
          className='bg-black px-4 py-2 text-gray-400 w-full'
          type="text" 
          name="filtered" 
          placeholder='Search for Song in Playist:'
          onChange={ (e) => {
            return setSearch(e.target.value);
          }}
        />

        <div className="bg-black px-4 py-2 text-xs text-gray-400 flex justify-around text-center">
          <p className="flex-1">TITLE</p>
          <p className="flex-1">ALBUM</p>
          <p className="flex-1">TIME</p>
        </div>

        {playlist.filter((item) => {
          return search.toLowerCase() === '' ? item : item.item.name.toLowerCase().includes(search.toLowerCase())
        }).map((item: any, index: number) => (
          <Card 
                key={ index } 
                name={ item.item.name }
                artist={ item.item.artists?.[0]?.name }
                album={ item.item.album.name }
                time={ timeConvert(item.item.duration_ms) }
                image={ item.item.album.images[2]?.url }
                altImage={`${item.item.name} Album Image`}
                />
        ))}
      </section>
          <pre>{JSON.stringify(playlist[0], null, 2)}</pre>
    </main>
  )
}


export default App
