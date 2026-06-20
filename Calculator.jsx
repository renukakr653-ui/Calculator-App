import React ,{useState} from 'react'

function Calculator(){
  const  [num1,setNum1] = useState('');
  const  [num2,setNum2] = useState('');
  const [result , setResult] = useState('');

    const addition=()=>{
        setResult(Number(num1) + Number(num2))
    }

    const substraction =()=>{
        setResult(Number(num1) - Number(num2))
    }
    const multiplication =()=>{
        setResult(Number(num1) * Number(num2))
    }
    const division=()=>{
        setResult(Number(num1) / Number(num2))
    }

    return (<div className='calculator'><h1>Calculator</h1> 
    <input type="number"  value={num1} 
    onChange={(e)=>setNum1(e.target.value)}/>

    <input type="number" value={num2} 
    onChange={(e)=>setNum2(e.target.value)}
    />
<div className='buttons'>    <button onClick={addition}>Adition</button>
        <button onClick={substraction}>Substraction</button>
    <button onClick={multiplication}>Multiplication</button>
    <button onClick={division}>Division</button>
    <h2>Result:{result}</h2>
</div>
    </div>
    );
}
export default Calculator;