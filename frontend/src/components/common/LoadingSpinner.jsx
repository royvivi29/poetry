export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="w-px h-16 bg-ink-700 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full bg-vermillion"
          style={{
            height: '40%',
            animation: 'loadingSlide 1.2s ease-in-out infinite',
          }}
        />
      </div>
      <p className="text-2xs tracking-widest2 uppercase text-ink-600 font-mono">{message}</p>
      <style>{`
        @keyframes loadingSlide {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
      `}</style>
    </div>
  )
}