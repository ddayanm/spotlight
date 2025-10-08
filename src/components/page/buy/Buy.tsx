import scss from "./buy.module.scss";

const Buy = () => {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.all}>
          <div className={scss.blocks}>
            <div className={scss.card1}>
              <div className={scss.block1}>
                <div className={scss.in}>
                  <h1>Contact</h1>
                  <input
                    type="text"
                    placeholder="Email or mobile phone number..."
                  />
                  <span>
                    <input type="checkbox" />
                    Email me with news and offers
                  </span>
                </div>
                <div className={scss.delivery}>
                  <h1>Delivery</h1>
                  <div className={scss.select}>
                    <select name="" id="">
                      <option value="Canada">Canada</option>
                      <option value="United States">United States</option>
                    </select>
                  </div>
                  <div className={scss.input}>
                    <div className={scss.firstInp}>
                      <input type="text" placeholder="First name(optional)" />
                      <input type="text" placeholder="Last name" />
                    </div>
                    <div className={scss.inp}>
                      <input type="text" placeholder="Address" />
                      <input
                        type="text"
                        placeholder="Apartment, suite, etc (optional)"
                      />
                    </div>
                    <div className={scss.secondInp}>
                      <input type="text" placeholder="City" />
                      <select name="" id="">
                        <option value="Province">Province</option>
                        <option value="Alberta">Alberta</option>
                      </select>
                      <input type="text" placeholder="Postal code" />
                    </div>
                    <div className={scss.check}>
                      <span>
                        <input type="checkbox" />
                        Save this information for next time
                      </span>
                    </div>
                    <h4>Shipping method</h4>
                    <p>
                      Enter your shipping address to view available shipping
                      methods.
                    </p>
                  </div>
                  <div className={scss.pay}>
                    <h2>Payment</h2>
                    <p>All transactions are secure and encrypted.</p>
                    <div className={scss.card}>
                      <h3>Credit card</h3>
                      <span>B</span>
                    </div>
                    <div className={scss.back}>
                      <div className={scss.num}>
                        <h2>Card number</h2>
                        <div className={scss.pInp}>
                          <p>Expiration date (MM / YY)</p>
                          <p>Security code</p>
                        </div>
                        <h2>Name on card</h2>
                      </div>
                     <div className={scss.check}>
                       <span>
                        <input type="checkbox" />
                        Use shipping address as billing address
                      </span>
                     </div>
                    </div>
                      <div className={scss.btns}>
                        <button>Pay now</button>
                      </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={scss.box2}>
            <div className={scss.block2}>
            <div className={scss.cap}>
                <img src="/public/caps.webp" alt="" />
              <h5>Cap Ebbets Corduroy</h5>
            </div>
              <p>$48.00</p>
            </div>
              <div className={scss.sub}>
                <div className={scss.total}>
                  <p>Subtotal</p>
                  <p>Shipping</p>
                  <p style={{fontWeight: "600", fontSize: "19px"}}>Total</p>
                </div>
                <div className={scss.number}>
                  <span style={{color: "black"}}>$48.00</span>
                  <span>Enter shipping address</span>
                  <p className={scss.cad}>
                    CAD <span style={{fontSize: "18px",color: "black",fontWeight: "600"}}>$48.00</span>
                  </p>
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Buy;
