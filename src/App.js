
import './App.css';
import { useState } from "react"

const messages = [
  "Learn React ☮",
  "Apply for Jobs 💼",
  "Invest Your Income 🤑"
]

function Steps() {


    

    const [step, setStep] = useState(1)
  const [isOpen, setIsOpen] = useState(true)
  // const step = 3;
  const handlePrevious = () => {
  if(step > 1) return  setStep(step - 1)

  }

  const handleNext = () => {
   if(step < 3) return  setStep(step + 1)

  }

    return (
        <div className="">
      <button className='close' onClick={() => setIsOpen(!isOpen)}>{isOpen ? '=' : 'X'}</button>
      {isOpen && (
       <div className="steps">
      <div className="number">
        <div className={step >= 1 ? 'active' : ''}>1</div>
        <div className={step >= 2 ? 'active' : ''}>2</div>
        <div className={step >= 3 ? 'active' : ''}>3</div>
      </div>
      <p className='message'>Step {step}: {messages[step - 1]}</p>
      <div className="btn">
            <button onClick={handlePrevious}>Previous</button>
        <button onClick={handleNext}>Next</button>
      </div>
   </div>
      )}
    </div>
        
    )    
}


export default Steps

