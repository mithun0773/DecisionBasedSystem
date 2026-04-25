import { useState } from "react"
import QueryInput from "../components/QueryInput";
import Decision from "../components/Decision";

const Home = () => {

    const [result,setResult] = useState(null);

  return (
    <div>
    <h1>AI Decision System</h1> 

    <QueryInput setResult={setResult} /> 
    <Decision data={result}/>
    </div>
  )
}

export default Home
