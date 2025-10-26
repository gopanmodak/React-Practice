import React from "react";
/* import UseEffectExample from "./Components/UseHook/UseEffectExample";
import DataFetch from "./Components/UseHook/DataFetch";
import CustomHook from "./Components/CustomHooks/CustomHook";
import Message from "./Components/DisplayMessage/Message";
import Home from './Components/ManagementUser/Home'
import HookUpdate  from "./Components/Practrice/HookUpdate"; 
import Hero from "./Components/Hero/Hero";
import Body from "./Components/Body/Body";
import Data from "./assets/Data.json";
import Conditional from "./Components/Conditional/condition";
import Search from "./Components/Search/Search";
import HookFun from "./Components/ReactHFunction/HookFun";
import CounterApp from "./Components/CounterAppClass/CounterApp";
import ClassCom from "./Components/ClassCom/ClassCom";
import CountApp from "./Components/CountAppFunction/CountApp";
import Child from "./Components/PassingData 1/Child"; 
import Home from "./Components/StateLifting/Home";
import From2 from "./Components/Form/From2";
import Toggle from "./Components/Toggle/Toggle";
import FAQ from "./Components/FAQ/FAQ";
import Users from "./Components/PropsType/Users";
import LifeCycle from "./Components/LifeCycle/LifeCycle";
*/


import UseRefFunction from './Components/UseREF/useRefFunction';
const App = () => {
  /* const data='I am from Parent'
 const handleChild=(child)=>{
  console.log('App data: ' , child)
 } */
  return (
    <>
      {/* <Hero />
       {Data.map((item) => (
        <Body name={item.name} age={item.age} />
      ))}
      <UseState />
      <Search />
      <HookFun />
      <ClassCom />
      <CounterApp />
      <Conditional /> 
      <CountApp />  
      <Form2 />
      <Home />
      <Form3 />
      <Child  data={data} onChildData={handleChild}/>
      <From2 />
      <Toggle />
      <FAQ />
      <UseEffectExample />
      <DataFetch />
      <CustomHook/>
      <Message /> 
      <Home />
      <Users />
      <LifeCycle />*/}
      <UseRefFunction />
    </>
  );
};

export default App;
