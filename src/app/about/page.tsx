export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-3xl font-semibold text-gray-900 mb-8">About Xscents</h1>
      <div className="space-y-6 text-gray-700 leading-relaxed">
        <p>
          Xscents was born from a simple idea: perfume should be bold, memorable, and true to you.
          We blend unexpected notes — oud and leather, dew and peony, salt and driftwood — to create
          fragrances that leave a trail.
        </p>
        <p>
          Every bottle is crafted with care. We source the finest ingredients and work with
          perfumers who share our vision: no generic scents, no copycats. Just original,
          wearable art.
        </p>
        <p>
          Whether you&apos;re after something dark and magnetic or fresh and clean, we invite you to
          explore our collection and find your signature.
        </p>
      </div>
      <div className="mt-12 p-6 rounded-lg bg-gray-50 border border-gray-200">
        <p className="text-xl text-xscents-amber italic">&ldquo;Your scent. Your signature.&rdquo;</p>
      </div>
    </div>
  );
}
