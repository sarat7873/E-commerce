import p1_img from '../assets/women1.jfif'
import p2_img from '../assets/men1.webp'
import p3_img from '../assets/women2.jpg'
import p4_img from '../assets/men2.jpg'
import p5_img from '../assets/men3.webp'
import p6_img from '../assets/women3.jpg'
import p7_img from '../assets/men4.jfif'
import p8_img from '../assets/women4.webp'
import p9_img from '../assets/men5.webp'
import p10_img from '../assets/women5.webp'
import p29_img from '../assets/kid5.jfif'
import p31_img from '../assets/kid6.jfif'
import p33_img from '../assets/kid7.webp'
import p35_img from '../assets/kid8.jfif'

let all_product = [
    {
        id: 1,
        name: "Kurti",
        category: "women",
        image: p1_img,
        new_price: 8000,
        old_price: 8050
    },

    { id: 2, name: "Formal Shirt", category: "men", image:p2_img, new_price: 500, old_price: 600 },
    { id: 3, name: "Saree", category: "women", image:p3_img, new_price: 11000, old_price: 12000 },
    { id: 4, name: "Formal Pant", category: "men", image: p4_img, new_price: 900, old_price: 1400 },
    { id: 5, name: "Half Shirt", category: "men", image: p5_img, new_price: 450, old_price: 600 },
    { id: 6, name: "Short Dress", category: "women", image: p6_img, new_price: 850, old_price: 1300 },
    { id: 7, name: "Pant", category: "men", image: p7_img, new_price: 1450, old_price: 1500 },
    { id: 8, name: "Leggings", category: "women", image: p8_img, new_price: 350, old_price: 500 },
    { id: 9, name: "Puffer Jacket", category: "men", image: p9_img, new_price: 700, old_price: 1100 },
    { id: 10, name: "Jumpsuit", category: "women", image: p10_img, new_price: 12080, old_price: 13050},

    { id: 29, name: "Formal Pants", category: "kid", image:p29_img, new_price: 300, old_price: 400 },
    
        { id: 31, name: "Leather Jacket", category: "kid", image: p31_img, new_price: 150, old_price: 300 },
    
        { id: 33, name: "Gym Shorts", category: "kid", image: p33_img, new_price: 300, old_price: 350 },
      
        { id:35, name: "Casual Blazer", category: "kid", image: p35_img, new_price: 450, old_price: 500 }
        
    ]
    
    export default all_product;