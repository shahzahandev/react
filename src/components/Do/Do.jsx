import do1 from "../../assets/do-1.png"
import do2 from "../../assets/do-2.png"
import do3 from "../../assets/do-3.png"
import do4 from "../../assets/do-4.png"
import do5 from "../../assets/do-5.png"
import './Do.css'

const Do = () => {
    return (
        <>
            <section id="do">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-4">
                            <div class="do-content">
                                <h2>What We Do</h2>
                                <p>We are now a team of strategists, engineers, designers, and marketers who both use and develop technology </p>
                                <button>Contact Us</button>
                            </div>
                        </div>
                        <div class="col-lg-4 text-center mt-4">
                            <div class="do-box">
                                <img src={do5} alt="#do-5" />
                                <h5>Web Design & Dev </h5>
                                <p>Social Media has changed the way we interact & do business while creating</p>
                                <a class= "btn-color" href="">Read More</a>
                            </div>
                        </div>
                        <div class="col-lg-4 text-center mt-4">
                            <div class="do-box">
                                <img src={do1} alt="#do-1" />
                                <h5>Software Dev  </h5>
                                <p>Social Media has changed the way we interact & do business while creating</p>
                                <a class= "btn-color" href="">Read More</a>
                            </div>
                        </div>
                        <div class="col-lg-4 text-center mt-4">
                            <div class="do-box">
                                <img src={do2} alt="#do-2" />
                                <h5>Content Writing </h5>
                                <p>Social Media has changed the way we interact & do business while creating</p>
                                <a class= "btn-color" href="">Read More</a>
                            </div>
                        </div>
                        <div class="col-lg-4 text-center mt-4">
                            <div class="do-box">
                                <img src={do3} alt="#do-3" />
                                <h5>Digital Marketing</h5>
                                <p>Social Media has changed the way we interact & do business while creating</p>
                                <a class= "btn-color" href="">Read More</a>
                            </div>
                        </div>
                        <div class="col-lg-4 text-center mt-4">
                            <div class="do-box">
                                <img src={do4} alt="#do-4" />
                                <h5 class="last-heading">Support & Training</h5>
                                <p>Social Media has changed the way we interact & do business while creating</p>
                                <a class= "btn-color" href="">Read More</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Do