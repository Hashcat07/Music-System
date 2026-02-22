import React, { useContext } from 'react'
import { AlbumContextAPI } from '../../Context/AlbumContext'
import Spinner from '../../helper/Spinner'
import { NavLink } from 'react-router-dom'
const Dashboard = () => {
    let {albums,isLoading}=useContext(AlbumContextAPI)
   console.log(albums);
    
  return (
    <div className='p-8 w-[80%]'>
        <h2 className='text-3xl font-semibold'>Album</h2>
        <section className='mt-4 flex gap-4 overflow-x-auto scrollbar-hide'>
            {albums.map((album)=>{
                return(
                <NavLink to="/album-detail"
                state={{album}}
                 key={album.albumId} className='p-4 bg-slate-700 rounded-lg shrink-0'>
                    <img src={album.albumPoster}alt='' className='w-[170px] h-[200px] rounded-lg'/>
                    <h3 className='text-white mt-2 text-center text-lg font-semibold '> {album.albumTitle}</h3>
                    </NavLink>
                );
            })}
        </section>
      {isLoading && <Spinner/>}
    </div>
  )
}

export default Dashboard