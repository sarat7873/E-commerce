
import p1_img from '../assets/women1.jfif'
import p3_img from '../assets/women2.jpg'
import p10_img from '../assets/women5.webp'
import p16_img from '../assets/women8.jfif'
import p49_img from '../assets/dress.png'
import p50_img from '../assets/dress1.png'
import p51_img from '../assets/saree.png'

let data_product= [
     {
           id: 1,
           name: "Kurti",
           category: "women",
           image: p1_img,
           new_price: 8000,
           old_price: 8050
       },
   
     
        { id: 3, name: "Saree", category: "women", image:p3_img, new_price: 11000, old_price: 12000 },
        { id: 10, name: "Jumpsuit", category: "women", image: p10_img, new_price: 12080, old_price: 13050 },
        { id: 16, name: "Skirt", category: "women", image:p16_img, new_price: 10300, old_price: 11000 },
        { id:49, name: "Banarasi Kurti", category: "women", image: p49_img, new_price: 750, old_price: 3000 },
        { id:50, name: "Long Short", category: "women", image: p50_img, new_price: 750, old_price: 2000 },
        { id:51, name: "Silk Saree", category: "women", image: p51_img, new_price: 750, old_price: 3000 },
     
    ]

export default data_product;
