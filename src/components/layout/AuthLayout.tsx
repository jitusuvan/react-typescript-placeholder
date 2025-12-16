import { type ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
}: AuthLayoutProps) {
  return (
    <div className="flex h-screen bg-white items-center justify-center">
      <div className="border border-gray-300 rounded-lg shadow-lg overflow-hidden flex max-w-6xl w-full mx-4">
      {/* Left Side - Image/Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-blue-600 via-purple-600 to-pink-500 flex-col items-center justify-center p-12 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        {/* Content */}
        <div className="relative z-10 text-center text-white">
          <div className="mb-8">
            <h1 className="text-5xl font-bold mb-2">Welcome</h1>
            <p className="text-xl text-blue-100">
              Secure authentication powered by OTP
            </p>
          </div>

          {/* Feature list */}
          <div className="mt-12 space-y-6 max-w-md">
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <svg
                  className="h-6 w-6 text-blue-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold">Secure & Fast</p>
                <p className="text-blue-100 text-sm">OTP verification for maximum security</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <svg
                  className="h-6 w-6 text-blue-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold">Easy Setup</p>
                <p className="text-blue-100 text-sm">Simple account creation process</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <svg
                  className="h-6 w-6 text-blue-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold">Always Protected</p>
                <p className="text-blue-100 text-sm">Industry-leading security standards</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-8 lg:p-12">
        <div className="w-full max-w-sm h-96 flex flex-col">
          {title && (
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
              {subtitle && (
                <p className="mt-2 text-gray-600">{subtitle}</p>
              )}
            </div>
          )}

          <div className="flex-1 flex flex-col justify-center">
            {children}
          </div>
        </div>

        {/* Footer link */}
        <div className="mt-12 text-center text-sm text-gray-600">
          <p>© 2025 SecureAuth. All rights reserved.</p>
        </div>
      </div>
      </div>
    </div>
  );
}
