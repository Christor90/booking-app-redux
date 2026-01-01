import Booking from './components/Booking';
import Header from './components/Header';
import Table from './components/Table';
// import banner from './assets/flight.jpg'

function App() {
  return (
    <div className="bg-[url(./assets/flight.jpg)] bg-cover bg-no-repeat">
      <Header />
      <section className="h-screen mt-20">
        <Booking />
        <Table />
      </section>
    </div>
  );
}

export default App;
