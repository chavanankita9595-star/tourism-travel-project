import { useState } from "react";

function InquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "",
    travelDate: "",
    travelers: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.destination) {
      newErrors.destination = "Please choose a destination.";
    }

    if (!formData.travelDate) {
      newErrors.travelDate = "Please select a travel date.";
    }

    if (!formData.travelers || Number(formData.travelers) < 1) {
      newErrors.travelers = "Enter at least 1 traveler.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);
    setSuccess("");

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Your inquiry has been submitted successfully!");
      setFormData({
        name: "",
        email: "",
        destination: "",
        travelDate: "",
        travelers: "",
        message: "",
      });
    }
  }

  return (
    <section className="inquiry-section">
      <h2>Travel Inquiry Form</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label htmlFor="destination">Destination</label>
        <select
          id="destination"
          name="destination"
          value={formData.destination}
          onChange={handleChange}
        >
          <option value="">Choose a destination</option>
          <option value="Goa">Goa</option>
          <option value="Manali">Manali</option>
          <option value="Kerala">Kerala</option>
          <option value="Jaipur">Jaipur</option>
        </select>
        {errors.destination && (
          <p className="error">{errors.destination}</p>
        )}

        <label htmlFor="travelDate">Travel Date</label>
        <input
          id="travelDate"
          name="travelDate"
          type="date"
          value={formData.travelDate}
          onChange={handleChange}
        />
        {errors.travelDate && (
          <p className="error">{errors.travelDate}</p>
        )}

        <label htmlFor="travelers">Number of Travelers</label>
        <input
          id="travelers"
          name="travelers"
          type="number"
          min="1"
          value={formData.travelers}
          onChange={handleChange}
        />
        {errors.travelers && (
          <p className="error">{errors.travelers}</p>
        )}

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && <p className="error">{errors.message}</p>}

        <button type="submit">Submit Inquiry</button>

        {success && <p className="success">{success}</p>}
      </form>
    </section>
  );
}

export default InquiryForm;