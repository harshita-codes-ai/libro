"use client";

import { useState } from "react";
import Link from "next/link";
import { BOOKS } from "./lib/books";

export default function Home() {
  const [isHinglishMode, setIsHinglishMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const filteredBooks = BOOKS.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto flex w-full max-w-6xl flex-col px-6 py-8 md:px-10">
        <nav className="flex items-center justify-between border-b border-white/10 pb-6">
          <span className="text-2xl font-semibold tracking-wide text-white">Libro</span>
          <button
            type="button"
            onClick={() => setIsHinglishMode((prev) => !prev)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
              isHinglishMode
                ? "bg-emerald-400 text-slate-950 shadow-[0_0_22px_rgba(52,211,153,0.65)]"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700"
            }`}
          >
            Hinglish Mode: {isHinglishMode ? "ON" : "OFF"}
          </button>
        </nav>

        <section className="py-16 md:py-20">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
            Read Beyond Boundaries
          </h1>
          <div className="mt-10 max-w-2xl rounded-2xl border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-xl">
            <label htmlFor="search-books" className="sr-only">
              Search books
            </label>
            <input
              id="search-books"
              type="text"
              placeholder="Search for books, authors, or genres..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-transparent bg-transparent px-4 py-3 text-base text-slate-100 placeholder:text-slate-300/70 focus:outline-none focus:ring-2 focus:ring-indigo-400/70"
            />
          </div>
        </section>

        <section className="pb-10">
          <h2 className="mb-6 text-2xl font-semibold text-white">Trending Now</h2>
          {filteredBooks.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredBooks.map((book) => (
                <Link
                  key={book.id}
                  href={`/book/${book.id}`}
                  className="cursor-pointer"
                >
                  <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl hover:border-indigo-400/40">
                    <div className="mb-4 aspect-[3/4] w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800">
                      <img
                        src={book.image}
                        alt={isHinglishMode ? book.hinglishTitle : book.title}
                        className="h-full w-full object-cover opacity-90"
                      />
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-medium text-slate-100">
                          {isHinglishMode ? book.hinglishTitle : book.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">{book.author}</p>
                      </div>
                      <span className="rounded-full border border-emerald-300/30 bg-emerald-400/20 px-2.5 py-1 text-xs font-medium text-emerald-200">
                        {book.category}
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 bg-slate-900/50 px-6 py-10 text-center">
              <p className="text-sm text-slate-300">No books found</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
