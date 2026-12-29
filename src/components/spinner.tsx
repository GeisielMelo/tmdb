export function Spinner() {
  return (
    <div role='status' className='my-8 flex justify-center'>
      <span className='sr-only'>Loading</span>
      <div className='h-8 w-8 animate-spin rounded-full border-2 border-dashed border-zinc-700' />
    </div>
  )
}
