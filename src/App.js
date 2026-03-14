import Button from "./components/Button";
import Form from "./components/Form";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div>
      <h1>Experiment 4 Testing</h1>

      <Button label="Click Me" />

      <Form />

      <Dashboard loading={false} data="Welcome Drishti" />
    </div>
  );
}

export default App;