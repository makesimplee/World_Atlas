

export const Contact = () =>{

  

  const handleFormSubmit=(FormData)=>{
    const formInputData=Object.fromEntries(FormData.entries());
    console.log(formInputData);
  };
  
    return(
      <section className="section-contact">
        <h1 className="contact-title">Contact Us:</h1>
        <div className="container-wrapper container">
        <form action={handleFormSubmit}>
          <input  
          type="text"
          className="form-control"
            placeholder="Enter Your Name"
            name="username"
            required 
              autoComplete="false"
           />

  
          <input  
          type="text"
          className="form-control"
            placeholder="Enter Your Email"
            name="email"
            required 
              autoComplete="false"
           />

<textarea 
className="form-control"
row="10"
placeholder="Enter Your Message"
name="message"
required
autoComplete="false"
></textarea>
<button type="submit" value="send">Send</button>
        </form>
        </div>
      </section>
    )
}