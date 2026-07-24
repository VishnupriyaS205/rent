import { useState } from "react";

function InquiryPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    moveInDate: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }
  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);

    console.log(formData);
  }

  return (
    <div>
      <h1>Inquiry Form</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
          />
        </label>

        <label>
          Preferred Move-in Date
          <input
            type="date"
            name="moveInDate"
            value={formData.moveInDate}
            onChange={handleChange}
          />
        </label>

        <button type="submit">Submit Inquiry</button>
      </form>
      {submitted && <p>Inquiry submitted successfully!</p>}
    </div>
  );
}

export default InquiryPage;
