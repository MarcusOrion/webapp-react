import { useEffect } from "react"
import { useState } from "react"
export default function VaultPage() {
  const [videogame, setVideogame] = useState([])
  // Fetch dei videogiochi nel vault
  useEffect(() => {
    async function fetchGames() {
      const response = await fetch('http://localhost:3000/videogames');
      const data = await response.json()
      console.loog(data)
    }
    fetchGames()
  }, [])
  return (
    <section className="container">
      <h1>Questo è il tuo Vault di videogiochi</h1>
      <p>Lorem Ipsum eccetera eccetera</p>
    </section>
  )
}
