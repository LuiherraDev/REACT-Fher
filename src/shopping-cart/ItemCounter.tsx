import { useState } from "react";

import './itemCounter.css'


// rafc y rafce -------->  CREA COMPONENTE PLANTILLA !!!!!
interface Props {
  itemDescription: string;
  itemQuantity?: number;
}

export const ItemCounter = ({ itemDescription, itemQuantity = 1 }: Props) => {

  const [count, setCount] = useState(itemQuantity)

  // const handleClick = () => {
  //   console.log(`Click -1 ${itemDescription}`)
  // }

  const handleAdd = () => {
    setCount(count + 1)
  }

  const handleSubstract = () => {
    if (count === 1) return;
    setCount(count - 1)
  }

  return (
    <section
      className="item-row"
    /* style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 10,
      color: count === 1 ? 'red' : 'black',
    }} */
    >
      <span
        className="item-text"
        style={{
          color: count === 1 ? 'red' : 'black',
        }}
      // style={{
      //   width: 150,
      // }}

      >{itemDescription}</span>
      <button
        // onClick={handleClick}
        onClick={handleSubstract}
      >-1</button>
      <span>{count}</span>
      <button
        // onClick={(event) => {
        //   console.log(event)
        //   console.log(`Click +1 ${itemDescription}`)
        // }}
        onClick={handleAdd}
      >+1</button>
    </section>
  )
}
