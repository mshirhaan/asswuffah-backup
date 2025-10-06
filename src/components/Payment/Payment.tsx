const PaymentButton = () => {
  const openGooglePay = () => {
    // Replace the following values with your payment details
    const amount = "10.00"; // Payment amount
    const upiId = "mshirhaan-1@oksbi"; // Your UPI ID or VPA (Virtual Payment Address)

    // Create the Google Pay URL
    const googlePayUrl = `https://pay.google.com/gp/v/send?phone=${encodeURIComponent(
      upiId
    )}&currency=INR&amount=${amount}`;

    // Open the Google Pay app
    window.location.href = googlePayUrl;
  };

  return (
    <div>
      <h2>Click the button to open Google Pay</h2>
      <button onClick={openGooglePay}>Pay with Google Pay</button>
    </div>
  );
};

export default PaymentButton;
