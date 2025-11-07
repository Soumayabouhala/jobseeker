import React from 'react'

function Contacte() {
  return (
    <div>
     <header className="header-area single-page">
    <div className="page-title text-center">
      <div className="container">
        <div className="row">
          <div className="col-md-6 offset-md-3">
            <h2>Contacte</h2>
            <p>There spirit beginning bearing the open at own every give appear in third you sawe two boys</p>
          </div>
        </div>
      </div>
    </div>
  </header>
  <section className="contact-form section-padding3">
    <div className="container pt-4">
      <div className="row">
        <div className="col-lg-9">
          <form action="#">
            <div className="left">
              <input type="text" placeholder="Enter your name" onfocus="this.placeholder = ''" onblur="this.placeholder = 'Enter your name'" required />
              <input type="email" placeholder="Enter email address" onfocus="this.placeholder = ''" onblur="this.placeholder = 'Enter email address'" required />
              <input type="text" placeholder="Enter subject" onfocus="this.placeholder = ''" onblur="this.placeholder = 'Enter subject'" required />
            </div>
            <div className="right">
              <textarea name="message" cols={20} rows={7} placeholder="Enter Message" onfocus="this.placeholder = ''" onblur="this.placeholder = 'Enter Message'" required defaultValue={""} />
            </div>
            <button type="submit" className="template-btn">Envoyer</button>
          </form>
        </div>
      </div>
    </div>
  </section>
</div>

  )
}

export default Contacte
