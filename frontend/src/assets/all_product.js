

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
import p11_img from '../assets/men6.webp'
import p12_img from '../assets/women6.webp'
import p13_img from '../assets/men90.png..jpeg'
import p14_img from '../assets/women7.webp'
import p15_img from '../assets/men8.jpg'
import p32_img from '../assets/men13.png'
import p37_img from '../assets/men14.png'
import p38_img from '../assets/men18.png'
import p39_img from '../assets/men19.png'
import p16_img from '../assets/women8.jfif'
import p17_img from '../assets/women17.png'
import p18_img from '../assets/women18.png'
import p19_img from '../assets/women19.png'
import p20_img from '../assets/women20.jpg'
import p21_img from '../assets/kid1.jpg'
import p23_img from '../assets/kid2.jfif'
import p25_img from '../assets/kid3.jfif'
import p27_img from '../assets/kid4.webp'
import p29_img from '../assets/kid5.jfif'
// import p30_img from '../assets/p1.jpg'
import p31_img from '../assets/kid6.jfif'
// import p32_img from '../assets/p1.jpg'
import p33_img from '../assets/kid7.webp'
// import p34_img from '../assets/p1.jpg'
import p35_img from '../assets/kid8.jfif'
// import p36_img from '../assets/p1.jpg'
import p40_img from '../assets/kids.png'
import p41_img from '../assets/kids1.png'
import p42_img from '../assets/kids3.png'
import p43_img from '../assets/kids4.png'
import p44_img from '../assets/cargo.png'
import p45_img from '../assets/joggers.png'
import p46_img from '../assets/joggers1.png'
import p47_img from '../assets/shirt.png'
import p48_img from '../assets/tshirt.png'
import p49_img from '../assets/dress.png'
import p50_img from '../assets/dress1.png'
import p51_img from '../assets/saree.png'
import p52_img from '../assets/saree1.png'
import p53_img from '../assets/saree2.png'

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
    { id: 11, name: "Formal Coat", category: "men", image: p11_img, new_price: 920, old_price: 1450 },
    { id: 12, name: "Gown", category: "women", image: p12_img, new_price: 990, old_price: 1600 },
    { id: 13, name: "Jacket", category: "men", image: p13_img, new_price: 6500, old_price: 6650 },
    { id: 14, name: "Top", category: "women", image: p14_img, new_price: 520, old_price: 850 },
    { id: 15, name: "Casual T-shirt", category: "men", image: p15_img, new_price: 450, old_price: 500 },
    { id: 32, name: "Kurta", category: "men", image: p32_img, new_price: 1080, old_price: 1150 },
    { id: 37, name: "Trouser", category: "men", image: p37_img, new_price: 5500, old_price: 6000 },
    { id: 38, name: "Kurta", category: "men", image: p38_img, new_price: 22080, old_price: 22130 },
    { id: 39, name: "Blazer", category: "men", image: p39_img, new_price: 4500, old_price: 5000 },
    { id: 16, name: "Skirt", category: "women", image:p16_img, new_price: 10300, old_price: 11000 },
    { id: 17, name: "Kurti Set With Dupatta", category: "women", image:p17_img, new_price: 1000, old_price: 1100 },
    { id: 18, name: "Anarkali Suit", category: "women", image:p18_img, new_price: 730, old_price: 990 },
    { id: 19, name: "Saree", category: "women", image:p19_img, new_price: 8630, old_price: 9000 },
    { id: 20, name: "Lehenga", category: "women", image:p20_img, new_price: 11030, old_price: 12000 },

    { id: 21, name: "Denim Shirt", category: "kid", image: p21_img, new_price: 850, old_price: 1400 },
   
    { id: 23, name: "Cargo Pants", category: "kid", image:p23_img , new_price: 880, old_price: 1300 },
    
    { id: 25, name: "Trousers", category: "kid", image:p25_img , new_price: 760, old_price: 1200 },
    { id: 27, name: "Tank Top", category: "kid", image: p27_img, new_price: 490, old_price: 800 },
   
    { id: 29, name: "Formal Pants", category: "kid", image:p29_img, new_price: 300, old_price: 400 },

    { id: 31, name: "Leather Jacket", category: "kid", image: p31_img, new_price: 150, old_price: 300 },

    { id: 33, name: "Gym Shorts", category: "kid", image: p33_img, new_price: 300, old_price: 350 },
  
    { id:35, name: "Casual Blazer", category: "kid", image: p35_img, new_price: 450, old_price: 500 },
    { id:40, name: "Cargoo", category: "kid", image: p40_img, new_price: 550, old_price: 600 },
    { id:41, name: "Set trausor", category: "kid", image: p41_img, new_price: 650, old_price: 700 },
    { id:42, name: "Kurti", category: "kid", image: p42_img, new_price: 650, old_price: 700 },
    { id:43, name: "Net dress", category: "kid", image: p43_img, new_price: 750, old_price: 1000 },
    { id:44, name: "Cargo", category: "men", image: p44_img, new_price: 750, old_price: 3000 },
    { id:45, name: "Jogger", category: "men", image: p45_img, new_price: 750, old_price: 5000 },
    { id:46, name: "Jogger", category: "men", image: p46_img, new_price: 750, old_price: 2000 },
    { id:47, name: "Shirt", category: "men", image: p47_img, new_price: 750, old_price: 1000 },
    { id:48, name: "Tshirt", category: "men", image: p48_img, new_price: 750, old_price: 1500 },
    { id:49, name: "Banarasi Kurti", category: "women", image: p49_img, new_price: 750, old_price: 3000 },
    { id:50, name: "Long Short", category: "women", image: p50_img, new_price: 750, old_price: 2000 },
    { id:51, name: "Silk Saree", category: "women", image: p51_img, new_price: 750, old_price: 3000 },
    { id:52, name: "Printed Saree", category: "women", image: p52_img, new_price: 750, old_price: 3000 },
    { id:53, name: "Net Saree", category: "women", image: p53_img, new_price: 750, old_price: 3000 },
]

export default all_product;