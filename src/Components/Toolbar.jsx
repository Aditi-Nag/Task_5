import { useState } from 'react';

function Toolbar({likes, setLikes, seed, setSeed, language, setLanguage, viewMode, setViewMode}) {
  
  return (
    <>
    <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-3 p-3 w-full bg-gray-50">
      <select name="Language" className="border border-gray-300 p-1 rounded m-2" value={language} onChange={(e) => setLanguage(e.target.value)}>
    <option value= "German">Germany</option> 
x    <option value= "English">English</option>
    </select >
    <input type="text" name="" placeholder='Enter Seed...' className="border border-gray-300 p-1 rounded m-2 "  value={seed} onChange={(e) => setSeed(e.target.value)}/>
    <button className="bg-blue-400 text-black p-2 m-2 rounded cursor-pointer">Random</button>
    <input type="range" min="0" max="10" step="0.1" value={likes} onChange={(e) => setLikes(e.target.value)} />
    <span className=" w-10 flex-wrap items-center gap-4">Likes: {likes}</span>
    <input type="text" name="" className="border border-gray-300 p-1 rounded w-24 m-2"/>
    <button onClick={()=>setViewMode('table')}className="border border-gray-300 p-1 rounded  bg-blue-400 cursor-pointer m-6">Table View</button > 
    <button onClick={()=>setViewMode('gallery')} className="border border-gray-300 p-1 rounded  bg-blue-500 cursor-pointer ">Gallery View</button>
     </div>
     </>       
   
  )
};

export default Toolbar;