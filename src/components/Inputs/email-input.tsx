const EmailInput = () => {
  return (
    <input
      type="email"
      placeholder="Email"
      className="
        w-full lg:w-64 h-12
        px-4
        border border-gray-400
        rounded
        focus:outline-none
        focus:ring-2 focus:ring-orange-400
      "
    />
  );
};

export default EmailInput;
