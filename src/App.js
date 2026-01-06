//useEffect 不同依赖项说明

import {useEffect} from "react"
import {useState} from "react"

function App(){
  //1.没有依赖项 初始+组件更新
const[count,setCount]=useState(0)
//count一变化组件就会更新，useEffect就会被执行
  // useEffect(()=>{
  //   console.log('副作用函数执行了')
  // })


//2.传入空数组依赖  只会在初始渲染时执行一次，后面就不执行了
// useEffect(()=>{
//   console.log('副作用函数执行了')
// },[])

//3.传入特定的依赖项  初始+依赖项变化时执行
useEffect(()=>{
console.log('副作用函数执行了')
},[count])//只要count发生变化就重复执行  只会由count变化时引发


  return(
    <div>
      This is App
      <button onClick={()=>setCount(count+1)}>+{count}</button>
    </div>
  )
}

export default App