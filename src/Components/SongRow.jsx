import { useState } from 'react';

function SongRow({song , index}) {
  
  return (
      <tr className="border-b border-gray-100 hover:bg-gray-50">
  
  <td className="px-2 py-1 text-sm text-gray-500">{index + 1}</td> 
  <td className="px-2 py-1 text-sm text-gray-800 font-semibold">{song.title}</td> 
   <td className="px-2 py-1 text-sm text-gray-700">{song.artist}</td> 
  <td className="px-2 py-1 text-sm text-gray-700">{song.album}</td> 
  <td className="px-2 py-1 text-sm text-gray-500">{song.genre}</td> 
  <td className="px-2 py-1 text-sm text-gray-700 flex items-center gap-1">
    {song.likes} <span className="text-red-500">❤️</span>
  </td>
</tr>
       
            
   
  )
};

export default SongRow;