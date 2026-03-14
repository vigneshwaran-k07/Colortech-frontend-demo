import React from 'react'

export const Home = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center px-4 py-8">
      <div className="max-w-xl w-full bg-slate-800/90 border border-slate-700 rounded-2xl p-6 md:p-8 text-center shadow-2xl">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-300 font-semibold">Under Maintenance</p>
        <h1 className="mt-3 text-3xl md:text-4xl font-bold text-white">Colortech Industries</h1>
        <p className="mt-2 text-slate-300">We are currently performing scheduled maintenance. Please check back soon.</p>

        <div className="mt-6 text-left bg-slate-700/60 border border-slate-600 rounded-xl p-4">
          <p className="text-sm text-cyan-200 font-semibold">Address</p>
          <p className="mt-1 text-slate-200 leading-relaxed">
            14/5, THENNAMPALAYAM EXTN, 2 ND STREET,
            <br />
            Behind Agaram Hospital,
            <br />
            TIRUPUR. 641604
          </p>

          <p className="mt-4 text-sm text-cyan-200 font-semibold">Contact Person</p>
          <p className="text-slate-100">Mr. Sundharapandiyan</p>

          <p className="mt-3 text-sm text-cyan-200 font-semibold">Contact Number</p>
          <p className="text-slate-100">9003819950</p>
        </div>
      </div>
    </div>
  )
}
