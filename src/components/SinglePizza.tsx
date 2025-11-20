import React, {FC} from "react";

type  Pizza = {
  id: number,
  title: string,
  price: number,
  img: string,
}

interface SinglePizzaProps {
  pizza: Pizza,
}

const SinglePizza: FC<SinglePizzaProps> = ({pizza}) => {
  return (
    <div>
      <img src={`/static/media/${pizza.img}.b7bf07206fa3fdb2348a.jpg`} alt={pizza.title}/>
      <h2>{pizza.title}</h2>
      <span>{pizza.price}</span>
    </div>
  )
}

export default SinglePizza;