import { useState } from "react";

export default function (){
  const [cart, AddToCart] = useState([{id: 1, product: sneaker, price: 20}])

  const addButoon = (id, amount) => {
    AddToCart(cart.map((item)=> {
      if(item.id === id){
       return {...cart, id: item.id + 1 }
      }
    }))
  }
  return (
    <div>
      {cart.map((s)=> {
        <div key={s.id}>
          <p>{s.price}</p>
          <p>{s.product}</p>
          <button onClick={()=> addButoon(s.id, s)}>Add</button>
        </div>
      })}
    </div>
  )
}