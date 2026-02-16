const FormUiInputs = () => {
  return (
    <form className="flex flex-col lg:flex-row gap-4">
      <input
        type="text"
        placeholder="Name"
        className="w-full lg:w-64 h-12 px-4 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full lg:w-64 h-12 px-4 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
      />

      <input
        type="text"
        placeholder="Message"
        className="w-full lg:w-64 h-12 px-4 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
      />

      <button
        type="submit"
        className="w-full lg:w-40 h-12 bg-yellow text-white font-semibold rounded"
      >
        Send
      </button>
    </form>
  )
}
export default FormUiInputs;