import React, { useRef, useState } from "react";

export default function Contact() {
  const nameRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formData = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      message: messageRef.current.value
    };
    
    console.log("Contacto enviado:", formData);
    setSent(true);
    setTimeout(() => setSent(false), 2500);
    
    nameRef.current.value = "";
    emailRef.current.value = "";
    messageRef.current.value = "";
  };

  const handleClear = () => {
    nameRef.current.value = "";
    emailRef.current.value = "";
    messageRef.current.value = "";
  };

  return (
    <div style={{ maxWidth: 700 }} className="contactContainer">
      <h1 style={{ fontSize: 36 }}>Contacto</h1>
      <form onSubmit={handleSubmit} className="card formContact" style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        <input className="input" 
          ref={nameRef}
          name="name" 
          placeholder="Nombre" 
          required/>
        <input className="input" 
          ref={emailRef}
          name="email" 
          type="email"
          placeholder="Email" 
          required/>
        <textarea className="input textArea" 
          ref={messageRef}
          name="message" 
          placeholder="Mensaje" 
          rows={6} 
          required/>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="button" type="submit">Enviar</button>
          <button className="button ghost" type="button" onClick={handleClear}>Limpiar</button>
        </div>
        {sent && <div className="info">¡Mensaje enviado! (demo)</div>}
      </form>
    </div>
  );
}