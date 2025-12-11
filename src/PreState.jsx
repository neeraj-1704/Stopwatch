import React from 'react'

function PreState() {
  
      const [count , setCount ] = useState(0);
      const prefRef = useRef(0);
  
      useEffect(()=>{
          prefRef.current = count;
      }, [count])
  
      const add = () => {
          setCount(() => count + 1);
      }
    return (
      <div>
          <h1>Stop-watch</h1>
          <div>
              {count}
              <h1>{prefRef.current}</h1>
              <button onClick={add}>Add</button>
          </div>
      </div>
    )
}

export default PreState