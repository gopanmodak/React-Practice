import React from 'react'
import Picture1 from "../../assets/product_31.png";
import pic2 from "../../assets/product_32.png"
import pic3 from "../../assets/product_33.png"
import pic4 from "../../assets/product_34.png"
import pic5 from "../../assets/product_35.png"
import pic6 from "../../assets/product_36.png"
import './Hero.css';
const Hero = () => {
  return (
    <div>
        <div className='hero'><h1>BD Store</h1></div>
        <div className='section'>
            <div className='hero_content'>
            <img src={Picture1} alt=''/>
            <h4>Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops</h4>
            <p>Price: $109.95</p>
            <p> Rating: 3.9/5</p>
            <p className='d'> Description: Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday </p>
           <button>Add To Cart</button>
             </div>

             <div className='hero_content2'>
                <img src={pic2} alt=''/>
                <h4>Mens Casual Premium Slim Fit T-Shirts</h4>
                <p>Price: $22.3</p>
                
                <p> Rating: 4.1/5</p>
                <p className='d'>Description: Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.</p>
                      <button>Add To Cart</button>

             </div>

              <div className='hero_content3'>
                <img src={pic3} alt=''/>
                <h4>Mens Cotton Jacket</h4>
                <p>Price: $55.99</p>
                
                <p>Rating: 4.7/5</p>
                <p className='d'>Description: great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.</p>
                      <button>Add To Cart</button>

             </div>
              <div className='hero_content4'>
                <img src={pic4} alt=''/>
                <h4>Mens Casual Slim Fit</h4>
                <p>Price: $15.99</p>
                
                <p>Rating: 2.1/5</p>
                <p className='d'>Description: The color could be slightly different between on the screen and in practice.  Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.</p>
                      <button>Add To Cart</button>

             </div>
              <div className='hero_content5'>
                <img src={pic5} alt=''/>
                <h4>John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet</h4>
                <p>Price: $695</p>
                
                <p>Rating: 4.6/5</p>
                <p className='d'>Description: From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl. Wear facing inward to be bestowed with love and abundance, or outward for protection.</p>
                      <button>Add To Cart</button>

             </div>
              <div className='hero_content6'>
                <img src={pic6} alt=''/>
                <h4>Mens Cotton Jacket</h4>
                <p>Price: $168</p>
                
                <p>Rating: 3.9/5</p>
                <p className='d'>Description: Satisfaction Guaranteed. Return or exchange any order within 30 days.Designed and sold by Hafeez Center in the United States. Satisfaction Guaranteed. Return or exchange any order within 30 days.</p>
                      <button>Add To Cart</button>

             </div>
        </div>
    </div>
  )
}

export default Hero;