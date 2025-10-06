import { useRef, useState } from "react";
import styles from "./ContactUs.module.css";
import FormControl from "../../Layout/FormControl/FormControl";
import emailjs from "@emailjs/browser";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [showForm, setShowForm] = useState(true);

  const form = useRef<HTMLFormElement | null>(null);

  const fieldsData = [
    { label: "Full Name", name: "fullName", type: "text" },
    { label: "Mobile", name: "mobile", type: "text" },
    { label: "Email Address", name: "email", type: "email" },
    { label: "Message", name: "message", type: "textarea" },
  ];

  const handleChange = (name: string, value: string) => {
    console.log(value);
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const inquiryText = `Full name: ${formData.fullName}\nMobile: ${formData.mobile}\nEmail: ${formData.email}\nMessage: ${formData.message}`;
    const encodedInquiryText = encodeURIComponent(inquiryText);

    const whatsappNumber = "+918147927299"; // Replace this with your WhatsApp number
    console.log(formData);

    // window.open(
    //   `https://wa.me/${whatsappNumber}?text=${encodedInquiryText}&lang=en`
    // );
    if (form.current) {
      emailjs
        .sendForm(
          "service_63muq3b",
          "template_asswuffah",
          form.current,
          "b7xke1Sc_WZ0p-KqK"
        )
        .then(
          (result) => {
            console.log(result.text);
          },
          (error) => {
            console.log(error.text);
          }
        );
    }
    setShowForm(false);
  };

  return (
    <div className={styles.contactUsContainer}>
      {showForm ? (
        <form
          ref={form}
          className={styles.contactUsForm}
          onSubmit={handleSubmit}
        >
          <h1>Contact Us!</h1>
          <p>
            Feel free to contact us any time. We will get back to you as soon as
            we can.{" "}
          </p>
          {fieldsData.map((field) => (
            <FormControl
              key={field.name}
              label={field.label}
              name={field.name}
              type={field.type}
              onChange={(value) => handleChange(field.name, value)}
            />
          ))}
          <button type="submit">SEND ENQUIRY</button>
        </form>
      ) : null}

      {!showForm ? (
        <p style={{ textAlign: "center", fontSize: "1.5rem", padding: "10px" }}>
          Thanks for contacting us! We shall reach out to you shortly.
        </p>
      ) : null}
    </div>
  );
};

export default ContactUs;
