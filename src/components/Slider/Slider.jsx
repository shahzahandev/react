import slider1 from "../../assets/slider1.png"
import slider2 from "../../assets/slider2.png"
import slider3 from "../../assets/slider3.jpg"
import './Slider.css'

const Slider = () => {
  return (
    <>
      <sectiona id="slider">
        <div class="slider-box">
          <div class="container">
            <div class="row">
              <div class="col-lg-11 text-center">
                <div class="slider-heading text-center">
                  <h2>What The People Thinks About Us </h2>
                </div>
                <div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
                  <div class="carousel-inner">
                    <div class="carousel-item active">
                      <div class="slider-content text-center">
                        <img class="photo" src={slider1} alt="#about-logo" />
                        <div class="icon">
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                        </div>
                        <p>Lesser Replenish bearing they’re him cattle kind dominion. You
                          which fill place. Land she’d subdue divided gathering blessed
                          seasons it. Without, wherein days.
                        </p>
                        <h4>Lukan Depina</h4>
                        <h6>Ceo And Head Of Idea</h6>
                      </div>
                    </div>
                    <div class="carousel-item">
                      <div class="slider-content text-center">
                        <img class="photo" src={slider2} alt="#about-logo" />
                        <div class="icon">
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                        </div>
                        <p>Lesser Replenish bearing they’re him cattle kind dominion. You
                          which fill place. Land she’d subdue divided gathering blessed
                          seasons it. Without, wherein days.
                        </p>
                        <h4>Mustafizur Rahman</h4>
                        <h6>Google Ads Specialist</h6>
                      </div>
                    </div>
                    <div class="carousel-item">
                      <div class="slider-content text-center">
                        <img class="photo" src={slider3} alt="#about-logo" />
                        <div class="icon">
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                          <i class="fa-solid fa-star"></i>
                        </div>
                        <p>Lesser Replenish bearing they’re him cattle kind dominion. You
                          which fill place. Land she’d subdue divided gathering blessed
                          seasons it. Without, wherein days.
                        </p>
                        <h4>Shahzahan Siraj</h4>
                        <h6>MERN Stack Developer</h6>
                      </div>
                    </div>
                  </div>
                  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                  </button>
                  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </sectiona>
    </>
  )
}

export default Slider