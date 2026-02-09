 import SplitText from "./SplitText";
import TextType from "./Texttype";
 function New(){
     return(
        <div>
            <SplitText
  text="Hello, you!"
  delay={100}
  duration={0.6}
/>
<br /><br />
  
<TextType
  text={["HTML", "CSS", "Javascript"]}
  typingSpeed={75}
  pauseDuration={1500}
  showCursor
  cursorCharacter="_"
  texts={["Welcome to React Bits! Good to see you!","Build some amazing experiences!"]}
  deletingSpeed={50}
  variableSpeedEnabled={false}
  variableSpeedMin={60}
  variableSpeedMax={120}
  cursorBlinkDuration={0.5}
/>
        </div>
     )
 }
 export default New;