import React, { useEffect, useState } from 'react'
import Card from './component/Card'
import axios from 'axios'

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(false)

  const getData = async () => {
    try {
      setLoading(true)
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=20`
      )
      setUserData(response.data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [index])

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      
      {/* PAGE NUMBER */}
      <h1 className="fixed top-6 left-6 text-6xl font-bold text-white/10 select-none">
        {index}
      </h1>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 pt-24">
        {loading ? (
          <div className="flex justify-center items-center h-[60vh]">
            <div className="animate-pulse text-xl tracking-widest text-gray-400">
              LOADING...
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-6">
            {userData.map((elem, idx) => (
              <Card key={idx} elem={elem} />
            ))}
          </div>
        )}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-8 py-10">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }
          }}
          className="px-8 py-3 rounded-full bg-white text-black font-semibold
          hover:bg-gray-200 transition-all duration-300 active:scale-90 shadow-lg"
        >
          ◀ Prev
        </button>

        <button
          onClick={() => {
            setIndex(index + 1)
            setUserData([])
          }}
          className="px-8 py-3 rounded-full bg-amber-400 text-black font-semibold
          hover:bg-amber-300 transition-all duration-300 active:scale-90 shadow-lg"
        >
          Next ▶
        </button>
      </div>
    </div>
  )
}

export default App
