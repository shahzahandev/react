import element1 from "../../assets/element1.png"
import './Counter.css'

const Counter = () => {
    return (
        <>
            <section id="counter">
                <div class="right-banner">
                    <img src={element1} alt="element1" />
                </div>
                <div class="container">
                    <div class="row">
                        <div class="col-12 col-6 p-3 col-lg-3">
                            <div class="counter-deatail frist text-center">
                                <h3>53k</h3>
                                <p>Happy client</p>
                            </div>
                        </div>
                        <div class="col-12 col-6 p-3 col-lg-3">
                            <div class="counter-deatail text-center">
                                <h3>10k</h3>
                                <p>Projects Done</p>
                            </div>
                        </div>
                        <div class="col-12 col-6 p-3 col-lg-3">
                            <div class="counter-deatail text-center">
                                <h3>120</h3>
                                <p>Gets Award</p>
                            </div>
                        </div>
                        <div class="col-12 col-6 p-3 col-lg-3">
                            <div class="counter-deatail text-center counter-last">
                                <h3>16</h3>
                                <p>Operate Year</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Counter
