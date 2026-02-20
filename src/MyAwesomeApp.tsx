import type { CSSProperties } from "react";

const firstName = 'Luis';
const lastName = 'Hernandez';


const favoriteGames = ['Crash', 'Fifa', 'Hollow Night']
const isActive = true

const address = {
  zipcode: '44444',
  country: 'Spain',
}

const myStyles: CSSProperties = {
  backgroundColor: '#30fafa',
  borderRadius: 10,
  padding: 10,
  marginTop: 50,
}


export function MyAwesomeApp() {

  return (
    <>
      <h1>{firstName}</h1>
      <h3>{lastName}</h3>

      <p>{favoriteGames.join(', ')}</p>
      <p>{2 + 2}</p>

      <h2>{isActive ? 'Active' : 'No active'}</h2>

      <p
        style={myStyles}>{JSON.stringify(address)}</p>
    </>
  )
} 