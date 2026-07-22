import { useState } from 'react';
import SongRow from './SongRow';

function SongTable({songs}) {
  
  return (
      <div className="overflow-x-auto">
        <table className=" p-3 m-3  text-left border border-gray-200 w-full min-w-[650px] border-collapse">
          <thead>
            <tr className="  p-2 border-b border-gray-300">
           <th className = " p-2border border-gray-200">#</th> <th className= "p-2 border border-gray-200">Title</th> <th className="p-2 border border-gray-200">Artist</th>
           <th className=" p-2 border border-gray-200">Album</th> <th className=" p-2 border border-gray-200">Genre</th> <th className="p-2 border border-gray-200">Likes</th>
           </tr>
        </thead>
        <tbody>
          {songs.map((song, index) => (
          <SongRow key={song.id} song={song} index={index + 1} />
      ))}
        </tbody>
        </table>
        
        
        </div>
            
   
  )
};

export default SongTable;