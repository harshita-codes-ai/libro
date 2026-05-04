import Link from "next/link";
import { BOOKS } from "../../lib/books";

type BookDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { id } = await params;
  const bookId = Number(id);
  const book = BOOKS.find((item) => item.id === bookId);

  if (!book) {
    return (
      <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-200">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="text-sm text-slate-300 hover:text-white">
            ← Back to Library
          </Link>
          <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/60 p-8">
            <h1 className="text-2xl font-semibold text-white">Book not found</h1>
            <p className="mt-3 text-slate-300">
              Ye book library list mein nahi mili. Please home page se dubara select karein.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-200 md:px-10">
      <main className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-slate-300 transition-colors hover:text-white"
        >
          ← Back to Library
        </Link>

        <section className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative flex justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-purple-500/30 blur-3xl" />
            <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800">
                <img src={book.image} alt={book.title} className="h-full w-full object-cover opacity-90" />
              </div>
            </div>
          </div>

          <div>
            <span className="inline-flex rounded-full border border-emerald-300/30 bg-emerald-400/20 px-3 py-1 text-xs font-medium text-emerald-200">
              {book.category}
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
              {book.title}
            </h1>
            <p className="mt-3 text-lg text-slate-300">By {book.author}</p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h2 className="text-lg font-semibold text-white">Hinglish Summary</h2>
              <p className="mt-3 leading-7 text-slate-300">{book.summary}</p>
            </div>

            <button
              type="button"
              className="mt-8 inline-flex rounded-xl bg-purple-500 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-purple-500/50"
            >
              Start Reading
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
