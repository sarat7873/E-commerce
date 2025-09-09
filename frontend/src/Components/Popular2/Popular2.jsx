
import React from 'react'
import "./Popular2.css"
import Item from "../Item/Item"
import data_product from '../../assets/data2'
const Popular2 = () => {
  return (
    <div className='popular2'>
      <h1>POPULAR IN MEN</h1>
      <hr/>
      <div className='popular2-item'>
        {data_product.map((item,i)=>{
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        })}
      </div>
    </div>
  )
}

export default Popular2
