import icon from "../../assets/icon.png"
import impact from "../../assets/impact.png"
import ventor from "../../assets/Vector.png"
import './Impact.css'

const Impact = () => {
    return (
        <>
            <section id="impact">
                <div class="impact-img">
                    <img src={ventor} alt="#Vector" />
                </div>
                <div class="container">
                    <div class="row">
                        <div class="impact-text text-center">
                            <h2>We create real impact</h2>
                            <p>We design, build and support websites and apps for clients worldwide. Create beautiful, eye-catching on-page messages without the need for a developer.
                            </p>
                        </div>
                        <div class="col-lg-5">
                            <div class="left-part">
                                <div class="impact-left d-flex">
                                    <img src={icon} alt="icon" />
                                    <div class="impact-para">
                                        <h2>Competitive analysis</h2>
                                        <p>With an all-new look and powerful features, Ekko is the best way to ensure success for your business.</p>
                                    </div>
                                </div>
                                <div class="impact-left second-content d-flex">
                                    <img src={icon} alt="icon" />
                                    <div class="impact-para">
                                        <h2>Strategy And research</h2>
                                        <p class="second-text">Save money and start building your website using the best tools available on the market today.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-5">
                            <div class="impact-right">
                                <img src={impact} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Impact