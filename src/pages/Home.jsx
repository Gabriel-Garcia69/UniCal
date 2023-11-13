import Footer from "../Components/footer";
import Header from "../Components/Header";
import Calendar from "../components/Calendar";

function Home() {
  return (
    <>
      <div className="grid-rows-3 grid-flow-col">
        <Header />
        <div>
          <Calendar />
          <Footer />
        </div>
      </div>
    </>
  );
}

export default Home;
