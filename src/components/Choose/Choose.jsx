import element2 from "../../assets/element2.png"
import './Choose.css'

const Choose = () => {
    return (
        <>
            <section id="choose">
                <div class="choose-banner">
                    <img src={element2} alt="#element2"/>
                </div>
                <div class="container">
                    <div class="row">
                        <div class="col-lg-6">
                            <div class="choose-left mb-3">
                                <div class="d-flex ">
                                    <div class="cricle"></div>
                                    <p>We solve real-world problems through people and the web.</p>
                                </div>
                            </div>
                            <div class="choose-left mb-3">
                                <div class="d-flex ">
                                    <div class="cricle"></div>
                                    <p>We solve real-world problems through people and the web.</p>
                                </div>
                            </div>
                            <div class="choose-left mb-3">
                                <div class="d-flex ">
                                    <div class="cricle"></div>
                                    <p>We solve real-world problems through people and the web.</p>
                                </div>
                            </div>
                            <div class="choose-left mb-3">
                                <div class="d-flex ">
                                    <div class="cricle"></div>
                                    <p>We solve real-world problems through people and the web.</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <div class="choose-right">
                                <h2>Why Choose Us</h2>
                                <p>We are now a team of strategists, engineers, designers, and marketers who both use and develop technology for a variety of client needs.</p>
                                <button>Contact Us</button>
                            </div>
                        </div>
                    </div>
                </div>
        </section >
    </>
  )
}

export default Choose