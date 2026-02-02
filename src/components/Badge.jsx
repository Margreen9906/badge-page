import "./Badge.css"
const Badge = ({ label, value}) => {
    return ( 
        <div className="badge">

            <strong>{label}:</strong> {value}
        </div>
     );
}
 
export default Badge;