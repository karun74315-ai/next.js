export default function Loading() {
    return (
        <main className="flex min-h-32 items-center justify-center" role="status" aria-label="Loading users">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
            <span className="sr-only">Loading users...</span>
        </main>
    )
}