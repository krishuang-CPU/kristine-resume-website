"use client"

export default function LoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center z-50">
      <div className="flex flex-col items-center space-y-4">
        {/* Animated Logo */}
        <div className="relative">
          <div className="w-16 h-16 border-4 border-purple-200 rounded-full animate-spin">
            <div className="absolute top-0 left-0 w-4 h-4 bg-purple-600 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-purple-600 font-bold text-xl">KH</span>
          </div>
        </div>

        {/* Loading Text */}
        <div className="text-purple-700 font-medium">Loading...</div>

        {/* Progress Bar */}
        <div className="w-32 h-1 bg-purple-200 rounded-full overflow-hidden">
          <div className="h-full bg-purple-600 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}
