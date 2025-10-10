export default function Process() {
  const steps = [
    { step: '1', title: 'Contact Us', desc: 'to get started' },
    { step: '2', title: 'Needs Analysis', desc: 'what are you looking to do' },
    { step: '3', title: 'Verify & Sign', desc: 'we will go over the documentation' },
    { step: '4', title: 'Funding', desc: 'the final step' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Easy Lending Process</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((item, idx) => (
            <div key={idx} className="relative">
              <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl mb-6 mx-auto">
                {item.step}
              </div>
              <h3 className="text-lg font-bold text-gray-900 text-center mb-2">{item.title}</h3>
              <p className="text-gray-700 text-center text-sm">{item.desc}</p>
              {idx < 3 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-4 border-blue-200"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}