import React from "react";

const Child = (props) => {
    let childData='Im from child data'
    props.onChildData(childData)
 
  return (
    <div>
      <h4>Here is Child data can you see</h4>
      <h4>{props.data}</h4>
    </div>
  );
};

export default Child;
