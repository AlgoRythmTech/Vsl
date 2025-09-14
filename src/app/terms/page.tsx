export default function TermsPage() {
  return (
    <div className="bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4 md:px-6 py-16 sm:py-24">
        <div className="prose prose-lg mx-auto max-w-3xl dark:prose-invert">
          <h1 className="font-headline">Terms of Service</h1>
          <p className="lead">
            Please read these Terms of Service ("Terms", "Terms of Service")
            carefully before using the AlgoRythm website (the
            "Service") operated by AlgoRythm Tech ("us", "we", or "our").
          </p>

          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing or using our Service, you agree to be bound by these
            Terms. If you disagree with any part of the terms then you may not
            access the Service.
          </p>

          <h2>2. Accounts</h2>
          <p>
            When you create an account with us, you must provide us information
            that is accurate, complete, and current at all times. Failure to do
            so constitutes a breach of the Terms, which may result in immediate
            termination of your account on our Service.
          </p>

          <h2>3. Intellectual Property</h2>
          <p>
            The Service and its original content, features and functionality are
            and will remain the exclusive property of AlgoRythm Tech and its
            licensors. The Service is protected by copyright, trademark, and
            other laws of both India and foreign countries.
          </p>

          <h2>4. Links To Other Web Sites</h2>
          <p>
            Our Service may contain links to third-party web sites or services
            that are not owned or controlled by AlgoRythm Tech.
          </p>
          <p>
            AlgoRythm Tech has no control over, and assumes no responsibility
            for, the content, privacy policies, or practices of any third party
            web sites or services. You further acknowledge and agree that
            AlgoRythm Tech shall not be responsible or liable, directly or
            indirectly, for any damage or loss caused or alleged to be caused
            by or in connection with use of or reliance on any such content,
            goods or services available on or through any such web sites or
            services.
          </p>

          <h2>5. Termination</h2>
          <p>
            We may terminate or suspend your account immediately, without prior
            notice or liability, for any reason whatsoever, including without
            limitation if you breach the Terms.
          </p>

          <h2>Changes</h2>
          <p>
            We reserve the right, at our sole discretion, to modify or replace
            these Terms at any time. What constitutes a material change will be
            determined at our sole discretion.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us.
          </p>
          <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>
    </div>
  );
}
