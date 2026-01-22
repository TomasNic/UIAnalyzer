export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm">
        Analizando tu interfaz...
      </p>
    </div>
  );
}
