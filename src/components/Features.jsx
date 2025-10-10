export default function Features() {
  return (
    <section className="py-16 bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">Fast</div>
            <p className="text-gray-700 font-semibold">Lending Approvals</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">Low</div>
            <p className="text-gray-700 font-semibold">Rates & Industry Low Fees</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">98%</div>
            <p className="text-gray-700 font-semibold">Would Recommend Us</p>
          </div>
        </div>
      </div>
    </section>
  );
}