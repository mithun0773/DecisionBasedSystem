import axios from "axios";

export const getDecision = async(query) => {
    const res = await axios.post("http://localhost:5000/api/decision",{
        query,
    });
    return res.data;
}