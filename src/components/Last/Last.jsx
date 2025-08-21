import logo from "../../assets/logo.png"
import './Last.css'

const Last = () => {
    return (
        <>
            <section id="last">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-5">
                            <div class="last-left">
                                <img src={logo} alt="" />
                                <p>Install any demo or template with a single click. You can mix and match all the demos & templates. Every demo can be turned into one or multi-page.</p>
                            </div>
                        </div>
                        <div class="col-lg-7 d-flex">
                            <div class="last-right d-flex">
                                <h3>Features</h3>
                                <ul>
                                    <li>Home</li>
                                    <li>About</li>
                                    <li>Benifit</li>
                                    <li>Pricing</li>
                                    <li>Blog</li>
                                </ul>
                            </div>
                            <div class="last-right d-flex">
                                <h3>Products</h3>
                                <ul>
                                    <li>Task Management</li>
                                    <li>Company growth</li>
                                    <li>Company growth</li>
                                </ul>
                            </div>
                            <div class="last-right d-flex">
                                <h3>Support</h3>
                                <ul>
                                    <li>Customer service</li>
                                    <li>Accessibility</li>
                                    <li>Contact us</li>
                                </ul>
                            </div>
                        </div>
                        <div class="last-box d-flex">
                            <h6>@20201 Innovate.All rights reserved.</h6>
                            <div class="last-para d-flex">
                                <h6>Privacy policy</h6>
                                <h6>Terms & condition</h6>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default Last