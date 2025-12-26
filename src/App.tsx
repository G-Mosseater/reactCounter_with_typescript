// import Button from "./components/UI/Button";
// import Container from "./components/UI/Container";
// import Form from "./components/UI/Form";
// import Input from "./components/UI/Input";
// import { useRef } from "react";
// import { type FormHandle } from "./components/UI/Form";
import AddTimer from "./components/AddTimer";
import Header from "./components/Header";
import Timers from "./components/Timers";
import TimersContextProvider from "./store/timers-context";

function App() {
  // const inputRef = useRef<HTMLInputElement>(null);

  // const customForm = useRef<FormHandle>(null);
  // function handleSave(data: unknown) {
  //   const extractedData = data as { name: string; age: string }; //extracted values are always strings
  //   console.log(extractedData);

  //   customForm.current?.clear();
  // }
  return (
    <>
      <TimersContextProvider>
        <Header />

        <main>
          {/* <p>
          <Button >A button</Button>
        </p>
        <p>
          <Button  href="https://google.com">
            A link
          </Button>
        </p> */}
          {/* <Container as={Button} >Clickme</Container> */}
          {/* <Form onSave={handleSave} ref={customForm}>
          <Input label="Name" id="name" type="text" />
          <Input label="Age" id="age" type="number" />
          <p>
            <Button>Save</Button>
          </p>
        </Form> */}
          <AddTimer />
          <Timers />
        </main>
      </TimersContextProvider>
    </>
  );
}

export default App;
