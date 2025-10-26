import React, { useState } from "react";

const Toggle = () => {
    const [toggle, setToggle]=useState(true)
   
  return (
    <div style={{   color: "white",backgroundColor:'red',padding:'10px' ,textAlign:'center',height:'80px'}}>
   {toggle && <p >
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe iusto
        mollitia consequuntur id voluptas dolores architecto, blanditiis ab
        dolorum dignissimos est sed sunt earum optio deleniti, quis labore enim
        harum quos suscipit ratione. Architecto alias voluptatem totam ipsum,
        dolore inventore perferendis voluptate laudantium possimus quis quos.
        Quam iusto hic tempora?
      </p>}

      <div style={{textAlign:"center"}}>
        
        <button onClick={()=>{setToggle(!toggle)}}>{toggle?"Hide":"Show"}</button>
      </div>
    </div>
  );
};

export default Toggle;
