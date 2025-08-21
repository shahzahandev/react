import group1 from "../../assets/Group-1.png"
import group2 from "../../assets/Group-2.png"
import group3 from "../../assets/Group-3.png"
import './Plan.css'

const Plan = () => {
    return (
        <>
            <section id="plan">
                <div class="container">
                    <div class="row">
                        <div class="plan-heading text-center">
                            <h2>Choose The Right Plan</h2>
                        </div>
                        <div class="col-lg-4 text-center">
                            <div class="plan-content">
                                <h3>Basic</h3>
                                <img src={group1} alt="#group-1" />
                                <h2><span>$</span>160</h2>
                                <p> Responsive Design
                                    Dynamic Elements
                                    Service Pages
                                    Custom Design & Features</p>
                            </div>
                        </div>
                        <div class="col-lg-4 text-center">
                            <div class="plan-content">
                                <h3>Professional</h3>
                                <img src={group2} alt="#group-2" />
                                <h2><span>$</span>240</h2>
                                <p> Responsive Design
                                    Dynamic Elements
                                    Service Pages
                                    Custom Design & Features</p>
                            </div>
                        </div>
                        <div class="col-lg-4 text-center">
                            <div class="plan-content">
                                <h3>Exclusive</h3>
                                <img src={group3} alt="#group-3" />
                                <h2><span>$</span>325</h2>
                                <p> Responsive Design
                                    Dynamic Elements
                                    Service Pages
                                    Custom Design & Features</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Plan