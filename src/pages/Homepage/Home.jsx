import "./Home.css"
import groundnut from "../../assets/groundnut.png"
import puffpuff from "../../assets/puffpuff.png"
import chinchin from "../../assets/chinchin.png"

function Home() {

  return (
    <div className="home_page_container">
      <section className="intro_section">
        <div className="intro">
        <p>FRESH BAKES & AFRICAN SNACKS</p>
        <h2>Good food.</h2>
        <h2>Great moments.</h2>
        <p>Your favorites, freshly prepared for every craving and every celebration.</p>
        </div>
        <div className="featured_item">
          <div className="featured_img"><img src={puffpuff} alt="FEATURED FOOD IMAGE" /></div>
          <h4>Browse something delicious</h4>
          <p>Puff Puff, Chin Chin, Meat Pies and More.</p>
          <button>Explore The Menu</button>
        </div>
      </section>
      <section>
        <h3>Browse. Order. Enjoy.</h3>
        <div className="browse_order_enjoy">
          <div>
            <p>01</p>
            <h4>Browse</h4>
            <p>Find your favorites</p>
          </div>
          <div>
            <p>02</p>
            <h4>Order</h4>
            <p>Choose your date</p>
          </div>
          <div>
            <p>03</p>
            <h4>Enjoy</h4>
            <p>We do the rest</p>
          </div>
        </div>
      </section>
      <section className="sharing_section">
        <h3>Made for sharing</h3>
        <div className="sharing_selection">
          <div className="sharing_item">
            <div className="sharing_img"><img src={chinchin} alt="chinchin image" /></div>
            <h4>Chin Chin</h4>
            <p>Crunchy & golden</p>
          </div>
          <div className="sharing_item">
            <div className="sharing_img"><img src={groundnut} alt="meat pie image" /></div>
            <h4>Groundnut Sweet</h4>
            <p>Savory & satisfying</p>
          </div>
          <div className="sharing_item">
            <h4>A little party? A big celebration?</h4>
            <p>Explore party trays and catering on the menu.</p>
            <button>Start Catering Order</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home