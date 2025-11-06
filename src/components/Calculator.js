import { useDispatch, useSelector } from 'react-redux';
import { setsdata,clearall,clearone,operand } from '../redux/slice';


const Calculator = () => {

  let data = useSelector((state)=>state.operations.data)
  let dispatch = useDispatch();

  const handleClick=(btn)=>{
    let str = ""
    let btnstr = String(btn)
      str=str+btnstr
      dispatch(setsdata(data+str))
    }
  

  return (
    <div className='h-75'>
        <div className='calculator-structure mx-auto my-5'>
            <input value={data} className='mx-auto my-4 input-background' placeholder='Enter Text Here'></input>
            <div className='button-wrapper mx-0 py-0'>
                <div className='btn1-div mx-0 px-3 mt-4  d-flex justify-content-evenly'>
                <button onClick={()=>dispatch(clearall())} className='mx-1 button-clr '>MC</button>
                <button onClick={()=>dispatch(clearone())} className='mx-1 button-clr'>C</button>
                <button onClick={()=>handleClick("/")} className='mx-1 button-clr'><i className="fa-solid fa-divide"></i></button>
                <button onClick={()=>handleClick("*")} className='mx-1 color-buttoncolor'>X</button>
                </div>
                <div className='btn2-div my-2 mx-0 px-3  d-flex justify-content-evenly'>
                <button onClick={()=>handleClick(7)} className='mx-1 button-clr'>7</button>
                <button onClick={()=>handleClick(8)} className='mx-1 button-clr'>8</button>
                <button onClick={()=>handleClick(9)} className='mx-1 button-clr'>9</button>
                <button onClick={()=>handleClick("-")} className='mx-1 color-buttoncolor'>-</button>
                </div>
                <div className='btn3-div my-2 mx-0 px-3  d-flex justify-content-evenly'>
                <button onClick={()=>handleClick(4)} className='mx-1 button-clr'>4</button>
                <button onClick={()=>handleClick(5)} className='mx-1 button-clr'>5</button>
                <button onClick={()=>handleClick(6)} className='mx-1 button-clr'>6</button>
                <button onClick={()=>handleClick("+")} className='mx-1 color-buttoncolor'>+</button>
                </div>
                
                <div className='btn4-div px-3 my-2  mx-0 d-flex justify-content-evenly'>
                <button onClick={()=>handleClick(1)} className=' mx-1 button-clr'>1</button>
                <button onClick={()=>handleClick(2)} className=' mx-1 button-clr'>2</button>
                <button onClick={()=>handleClick(3)} className=' mx-1 button-clr'>3</button>

                <div className='mx-1 equaldiv position-relative'>
                <button onClick={()=>dispatch(operand())} className='btnequal color-buttoncolor'>=</button>
                </div>
                </div>

                <div className='btn5-div px-3 my-2  mx-0 d-flex justify-content-evenly'>
                  <div className='mx-1'>
                  <button onClick={()=>handleClick(0)} className='btnzero mx-1 button-clr'>0</button>
                  </div>
                  <button onClick={()=>handleClick()} className='mx-1'>h</button>
                  <button onClick={()=>handleClick(".")} className='mx-1 button-clr'>.</button>
                  <button onClick={()=>handleClick()} className='mx-1 '></button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Calculator
