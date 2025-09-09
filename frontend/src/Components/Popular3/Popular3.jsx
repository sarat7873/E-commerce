
import React from 'react'
import "./Popular3.css"
import Item from "../Item/Item"
import data_product from '../../assets/data3'
const Popular3 = () => {
  return (
    <div className='popular3'>
      <h1>POPULAR IN KIDS</h1>
      <hr/>
      <div className='popular3-item'>
        {data_product.map((item,i)=>{
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        })}
      </div>
    </div>
  )
}

export default Popular3
