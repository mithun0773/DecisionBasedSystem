import { useState } from "react"
import { getDecision } from "../services/api";

const QueryInput = ({setResult}) => {
    const [query,setQuery] = useState("");
    const [loading,setLoading] = useState(false);

    
    const handleSubmit = async() => {
        if(loading)return;
        setLoading(true);
        try{
        const res = await getDecision(query);
        setResult(res);
        }catch(err){
            if(err.response?.status === 429){
                alert("Too many requests.Please wait a second");
            }else{
                alert("Something Went")
            }
                }
        setLoading(false);
    };

  return (
    <div>
        <input type="text" placeholder="Ask Your Decision..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <button onClick={handleSubmit} disabled={loading}>{loading ? "Analyzing...":"Analye"}</button>
      
    </div>
  )
}

export default QueryInput
