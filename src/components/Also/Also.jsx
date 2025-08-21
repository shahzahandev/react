import element3 from "../../assets/element-3.png"
import './Also.css'

const Also = () => {
    return (
        <>
            <section id="also">
                <div class="also-banner">
                    <img src={element3} alt="" />
                </div>
                <div class="container">
                    <div class="row">
                        <div class="also-heading">
                            <h2>You May Also Like </h2>
                        </div>
                        <div class="also-content d-flex">
                            <div class="box">

                            </div>
                            <div class="also-text">
                                <ul class="d-flex">
                                    <li class="news">News</li>
                                    <li>By  Tomas Nikelson </li>
                                    <li>5 Hours Ago </li>
                                </ul>
                                <h3>Punto Pago Allows Quick And Secure
                                    Payments For Services In Panama
                                </h3>
                                <a href="">Read More</a>
                            </div>
                        </div>
                        <div class="also-content d-flex">
                            <div class="box">

                            </div>
                            <div class="also-text">
                                <ul class="d-flex">
                                    <li class="news">News</li>
                                    <li>By  Tomas Nikelson </li>
                                    <li>5 Hours Ago </li>
                                </ul>
                                <h3>The User Can Also Replenish A Balance
                                    Make Remittances
                                </h3>
                                <a href="">Read More</a>
                            </div>
                        </div>
                        <div class="also-content d-flex">
                            <div class="box">

                            </div>
                            <div class="also-text">
                                <ul class="d-flex">
                                    <li class="news">News</li>
                                    <li>By  Tomas Nikelson </li>
                                    <li>5 Hours Ago </li>
                                </ul>
                                <h3>The User Can Also Replenish A Balance
                                    Make Remittances
                                </h3>
                                <a href="">Read More</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Also