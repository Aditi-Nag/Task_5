import { useState , useEffect} from 'react';
import Toolbar from './Components/Toolbar';
import SongTable from './Components/SongTable';
import SongRow from './Components/SongRow';
import SongGallery from './Components/SongGallery';
import AlbumCover from './Components/AlbumCover';

function App() {
  const [viewMode, setViewMode] = useState('table');
  const [likes, setLikes] = useState(0);
  const [seed, setSeed] = useState("");
  const [language, setLanguage] = useState("English");
  
     const [songs, setSongs] = useState([]);
  
  useEffect(() => {
    fetch('https://itunes.apple.com/search?term=pop&limit=30')
      .then((res) => res.json())
      .then((data) => {
        
        const formattedSongs = data.results.map((track, i) => ({
          id: track.trackId || i + 1,
          title: track.trackName,
          artist: track.artistName,
          album: track.collectionName || "Single",
          genre: track.primaryGenreName,
          likes: Math.floor(Math.random() * 20)
        }));
        setSongs(formattedSongs);
      })
  }, []);
    const filteredSongs = songs.filter((song)=>{
      const songTitle = (song.title || "").toLowerCase();
      const songArtist = (song.artist || "").toLowerCase();
      const searchWord = seed.toLowerCase();

  const matchesSearch = songTitle.includes(searchWord) || songArtist.includes(searchWord);
  
    const matchesLikes = song.likes >= Number(likes);

    return matchesSearch && matchesLikes;
    });
  
   
  // const [viewMode, setViewMode] = useState('table');
  // const [likes, setLikes] = useState(0);
  // const [seed, setSeed] = useState("");
  // const [language, setLanguage] = useState("English");
  
  return (
      <div className=" w-screen flex flex-col  p-4">
        <Toolbar
       likes={likes} setLikes={setLikes} 
       seed={seed} setSeed={setSeed} 
       language={language} setLanguage={setLanguage}
       viewMode={viewMode} setViewMode={setViewMode}
        />
        { viewMode === 'table' && <SongTable songs={filteredSongs}/>}
        {viewMode === 'gallery' && <SongGallery songs={filteredSongs} />}
       
       
        </div>
      
            
   
  );
}

export default App;
