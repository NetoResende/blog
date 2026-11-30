type SpinLoaderProps = {
  className?: string;
}
export default function SpinLoader({className}: SpinLoaderProps){
  return (
      <div className={`h-10 flex justify-center items-center ${className}`}>
        <div className="w-10 h-10 border-5 border-t-transparent border-slate-600 rounded-full animate-spin"></div>
      </div>
  )
}

