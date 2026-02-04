import 'bootstrap/dist/css/bootstrap.min.css'
import '../../styles/Greeting.css'

export default function Greeting() {
  return (
    <div className="greeting-section">
      <div className="greeting-line">
        <span className="greeting-prefix">&gt;</span>
        <span className="greeting-text">hi! my name is maverick.</span>
      </div>
      <div className="greeting-subtitle">
        <span className="greeting-prefix">&gt;</span>
        <span className="greeting-text">i am a fullstack web developer and cloud developer</span>
      </div>
    </div>
  )
}
