import { useState } from 'react';
import AlbumCover from './AlbumCover';


function SongGallery({ songs }) { 
  return (
    
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      
     
      {songs.map((song) => (
        <div key={song.id} className="bg-gray-400 text-black p-4 rounded-lg shadow border flex flex-col justify-between">
          <div>
            <AlbumCover />
          </div>
          <h3 className="font-bold mt-2 truncate">{song.title}</h3>
          <p className="text-sm text-gray-600 truncate">{song.artist}</p>
        </div>
      ))}

    </div>
  );
}

export default SongGallery;