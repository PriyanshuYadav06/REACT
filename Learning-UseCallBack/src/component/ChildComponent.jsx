import React from "react";
const ChildComponent = React.memo(({ btnName,handleClick }) => {
  console.log("Inside Child Component!");
  return (
    <div>
      <button onClick={handleClick}>{btnName}</button>
    </div>
  );
});
export default ChildComponent;
