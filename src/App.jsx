
import Counter from './counter';
import Batsman from './Batsman';
import './App.css'




function App() {

  function handleClick () {
    alert('I am clicked')
  }

  const handleClick3 = () => {
    alert('clicked 3')
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  }


  return (
    <>
    <div>

      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>


      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick(){
        alert('clicked 2')
      }}>Click Me2</button>

      <button onClick={handleClick3}>Clicked Me3</button>
      <button onClick={() => alert('clicked 4')}>Clicked Me4</button>

      <button onClick={() => handleAdd5(10)}>Clicked Add 5</button>
      {/* <button onClick={handleAdd5(5)}>Clicked Add 5</button> */}

    </div>
    </>
  )
}

export default App
