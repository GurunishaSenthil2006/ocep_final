export default function Spinner({ size = 'md' }) {
  const s = size === 'sm' ? 'h-5 w-5' : 'h-10 w-10';
  return <div className={`animate-spin rounded-full ${s} border-b-2 border-blue-700 mx-auto`}></div>;
}
