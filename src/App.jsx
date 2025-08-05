import React, { useState } from "react"
import RepoList from "./RepoList"

const App = () => {
  const [username, setUsername] = useState("")
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchRepos = async () => {
    setLoading(true)
    try {
      const response = await fetch(`https://api.github.com/users/${username}/repos`)
      const data = await response.json()
      setRepos(data)
    } catch (error) {
      console.error("API isteği başarısız:", error)
    }
    setLoading(false)
  }

  return (
    <div className="p-2 max-w-xl">
      <h1 className="text-xl font-bold mb-4">GitHub Repos</h1>
      <input
        type="text"
        value={username}
        onChange={e => setUsername(e.target.value)}
        placeholder="GitHub kullanıcı adı"
        className="border p-2 w-full mb-4"
      />
      <button
        onClick={fetchRepos}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Ara
      </button>
      {loading ? (
        <p className="mt-4">Yükleniyor...</p>
      ) : (
        <RepoList repos={repos} />
      )}
    </div>
  )
}

export default App
