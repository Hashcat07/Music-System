import React, { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import { AlbumContextAPI } from '../../Context/AlbumContext';

const AlbumDetails = () => {
     let data=useLocation()
     console.log(data);
     let{state:{album}}=data
     console.log(album);

     let{ songs,
        setSongs,
        isPlaying,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex,}=useContext(AlbumContextAPI)

        let handleClick=(index)=>{
            setSongs(album.songs)
            setCurrentSongIndex(index)

            if(currentSongIndex===index){
                setIsPlaying(isPlaying)
            }else{
                setIsPlaying(true)
            }
        }

     const formatDuration = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.round(seconds % 60);
        return minutes + "m : " + remainingSeconds + "s"; 
      };
     
     
  return (
    <section className='p-6 '>
        <article className='flex gap-5'>
            <aside className='shrink-0'>
                <img src={album.albumPoster} className='h-[300px] w-[250px] rounded-lg' alt=''/>
            </aside>
            <aside className=''>
            <h2 className='text-2xl font-semibold text-white'>{album.albumTitle}</h2>
            <ul className='mt-4 flex flex-col gap-5 text-lg'>
                <li className='flex'>
                    <span className='w-[200px]  text-white '>Title</span>
                    <span className='text-white'>{album.albumTitle}</span>
                </li>
                <li className='flex'>
                    <span className='w-[200px]  text-white '>Number of Tracks</span>
                    <span className='text-white '>{album.songs.length}</span>
                </li>

                <li className='flex'>
                    <span className='w-[200px]  text-white '>Release Date</span>
                    <span className='text-white'>{album.albumReleaseDate}</span>
                </li>
                <li className='flex'>
                    <span className='w-[200px]  text-white '>Languages</span>
                    <span className='text-white'>{album.albumLanguages}</span>
                </li>
                <li className='flex'>
                    <span className='w-[200px]  text-white  shrink-0'>Description</span>
                    <span className='text-white'>{album.albumDescription}</span>
                </li>

            </ul>
            </aside>
        </article>
        <main className={`bg-slate-900 mt-4 p-2 rounded-lg ${currentSongIndex !==null && "mb-[120px]"}`}>
            <h3 className='text-white text-xl px-4'>Songs List</h3>
            <table className='w-full mt-4  test-left'>
                <thead className='bg-slate-700 uppercase w-full rounded-lg'>
                    <tr className='text-white px-4 py-3'>
                        <th className='px-4 py-3'></th>
                        <th className='px-4 py-3'>Track</th>
                        <th className='px-4 py-3'>Song Name</th>
                        <th className='px-4 py-3'>Singers</th>
                        <th className='px-4 py-3'>Director</th>
                        <th className='px-4 py-3'>Duration</th>
                        <th className='px-4 py-3'>Mood</th>

                    </tr>
                </thead>
                <tbody className='w-full'>
                    {album.songs.map((song,index)=>{
                        return<tr className='text-white border-y-2 border-slate-700 hover:border-slate-600 cursor-pointer'onClick={()=>handleClick(index)}>
                            <td className='py-2 text-center'>{index+1}</td>
                            <td className='py-2 text-center'>
                                <img src={song.songThumbnailURL} className= 'w-[80%] h-[100px] rounded-lg '/>
                            </td>
                            <td className='py-2 text-center'>{song.songName}</td>
                            <td className='py-2 text-center'>{song.songSingers}</td>
                            <td className='py-2 text-center'>{song.songDirector}</td>
                            <td className='py-2 text-center'>{formatDuration(song.songDuration)}</td> 

                            <td className='py-2 text-center'>{song.songMood}</td>
                        </tr>
                        
                    })}
                </tbody>
            </table>
        </main>
    </section>
  )
}

export default AlbumDetails