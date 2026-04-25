

const Decision = ({data}) => {
    if(!data)return null;

    
    if(data.error){
        return <div>
            Error:{data.raw}
        </div>
    }
  return (
    <div
      style={{ border: "1px solid #ccc", padding: "20px", marginTop: "20px" }}
    >
      <h2>Decision Result</h2>
      <h2>🟢 Recommendation</h2>
      <p>{data.recommendation || "No Data"}</p>

      <h3>📌 Reasons</h3>
      <p>{data.reasons || "No Data"}</p>

      <h3>🔄 Alternatives</h3>
      <p>{data.alternatives || "No Data"}</p>

      <h3>⚖️ Trade-offs</h3>
      <p>{data.tradeoffs || "No Data"}</p>

      <h3>✅ Final Verdict</h3>
      <p>{data.verdict}</p>
    </div>
  );
}

export default Decision
