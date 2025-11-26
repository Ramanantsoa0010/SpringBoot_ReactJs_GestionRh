//import logo from './logo.svg';
import EmployeeList from './components/EmployeeList';
import AddEmployee from './components/AddEmployee';
import './App.css';

/*function App() {
  return (
    <div className="App">
      <h1>Gestion RH</h1>
      <EmployeeList />
    </div>
  );
}*/
function App() {
  return (
    <div className="App">
      <h1>Gestion RH</h1>

      <AddEmployee />
      <EmployeeList />
    </div>
  );
}
export default App;
