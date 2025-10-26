import React, { useState } from 'react'
import {faqData} from './data'
console.log(faqData)
import FAQS from './FAQS'

const FAQ = () => {

  const [faq,setFaq]=useState(faqData)
  return (
    <div>
 <h1>FAQ</h1>
      {faqData.map((item)=>(<FAQS key={item.it} {...item}/>))}
    </div>
  )
}

export default FAQ