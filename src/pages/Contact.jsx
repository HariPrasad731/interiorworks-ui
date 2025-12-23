export default function Contact() {
  return (
    <main className="bg-white dark:bg-gray-800 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-semibold mb-6">Contact Us</h1>

        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl">
          Have a project in mind or need design assistance? Reach out to us
          using the details below and our team will get back to you shortly.
        </p>

        <div className="space-y-4 text-gray-700 dark:text-gray-300">
          <p>
            <strong>Email:</strong> contact@InteriorWorks.com
          </p>
          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>
          <p>
            <strong>Address:</strong> Bengaluru, Karnataka, India
          </p>
        </div>
      </div>
    </main>
  );
}
