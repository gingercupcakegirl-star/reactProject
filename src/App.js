import { useState } from 'react';
import './App.css';
import SplitText from "./SplitText";
function App() {


  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };
  return (
    <div className="App">
      <SplitText
        text="best app ever!"
        className='open-text'
        delay={50}
        duration={1.25}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
        onLetterAnimationComplete={handleAnimationComplete}
        showCallback
      />
      <Accordion />
    </div>
  );
}

function Accordion() {

  const questions = [
    {
      itemTitle: "When will we get our delivery?",
      text:
        "Every delivery is promised to be at your house in 1 at most."
    },
    {
      itemTitle: "What can we get from you?",
      text:
        "Usually our costumers order from food restaurants, but we also can bring you flowers, medicine, jewelry and even more :)."
    },
    {
      itemTitle: "What do you recommend to order from you?",
      text:
        "Well, it depends on you, but we recommend our delicious sushi restaurants, they are precious."
    },
    {
      itemTitle: "Can I cancel my order if I already ordered?",
      text:
        "Of course! You can always cancel our deliveries, even if we are one step from your home!"
    },
    {
      itemTitle: "How many employees do you have?",
      text:
        "Don't worry about it, we have as employees to make you get your food 24/7 :)."
    }
  ];
  const [openId, setOpenId] = useState(null);
  const handleToggle = (index) => {
    setOpenId(openId === index ? null : index);
  }



  return (
    <div className='accordion'>
      {questions.map((item, index) => (
        <AccordionItem
          item={item}
          key={index}
          index={index}
          isOpen={openId === index}
          handleOpen={handleToggle}
        />
      ))}
    </div>
  );

}

function AccordionItem({ item, index, handleOpen, isOpen }) {

  return (
     <div className={`item ${isOpen ? "open" : ""}`} onClick={() => handleOpen(index)}>
      <p className="number">{index < 9 ? `0${index + 1}` : index + 1}</p>
      <p className="item-title">{item.itemTitle}</p>
      <p className='icon'>{isOpen ? "-" : "+"}</p>
      {isOpen && <div>{item.text}</div>}
    </div>
  );
}

export default App;
