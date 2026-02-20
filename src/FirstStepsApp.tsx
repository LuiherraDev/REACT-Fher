import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
  productName: string;
  quantity: number;
}

const itemsInCart: ItemInCart[] = [
  { productName: 'Nintendo DS', quantity: 1 },
  { productName: 'PS Vita', quantity: 2 },
  { productName: 'PlayStation 6', quantity: 3 },
  { productName: 'Nasa', quantity: 10 },
]

export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de compras</h1>

      {/* <ItemCounter itemDescription='Nintendo DS' itemQuantity={1} />
      <ItemCounter itemDescription='PS Vita' itemQuantity={2} />
      <ItemCounter itemDescription='PlayStation 6' itemQuantity={3} />
      <ItemCounter itemDescription='Nasa' itemQuantity={10} /> */}

      {
        itemsInCart.map(({ productName, quantity }) => (
          <ItemCounter key={productName} itemDescription={productName} itemQuantity={quantity} />
        ))
      }

    </>
  )

}
