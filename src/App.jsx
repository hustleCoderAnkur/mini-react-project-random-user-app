import { useEffect, useState } from 'react'

function App() {
  const [data, setData] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://api.freeapi.app/api/v1/public/randomusers')
      .then(res => res.json())
      .then(result => {
        console.log(result)
        setData(result?.data?.data || [])
      })
      .catch(err => setError(err.message))
  }, [])

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-lg">
        {error}
      </div>
    )
  }

  if (!data) {
    return <h2>Loading...</h2>
  }

  return (
    <div className="min-h-screen bg-gray-200 p-6">

      <h1 className="text-3xl font-semibold text-center mb-8 text-gray-800 tracking-tight">
        Random Users
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map(user => (
          <div
            key={user.id}
            className="bg-white/90 backdrop-blur rounded-2xl shadow-md p-5 text-center border border-gray-200 hover:shadow-xl transition"
          >
            <img
              src={user.picture.large}
              alt="user"
              className="w-24 h-24 mx-auto rounded-full mb-4 object-cover ring-2 ring-gray-200"
            />

            <h2 className="text-lg font-semibold text-gray-800">
              {user.name.title} {user.name.first} {user.name.last}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              {user.phone}
            </p>

            <p className="text-xs text-gray-400 mt-1 break-all">
              {user.email}
            </p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default App