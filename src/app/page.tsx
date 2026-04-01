"use client";

import React from "react";

export default function Home() {
  return (
    <div className="bg-background text-on-surface antialiased font-body">
      {/* TopNavBar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-[60] border-b border-surface-variant/30">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-12">
            <a className="text-2xl font-extrabold tracking-tighter text-primary" href="#">
              RentNow<span className="text-secondary">PK</span>
            </a>
            <div className="hidden md:flex gap-8 items-center">
              <a className="text-primary font-bold text-sm tracking-tight border-b-2 border-primary" href="#">
                Explore
              </a>
              <a className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium tracking-tight" href="#">
                Host Your Car
              </a>
              <a className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium tracking-tight" href="#">
                My Bookings
              </a>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <button className="p-2.5 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-all">
              <span className="material-symbols-outlined text-[22px]">search</span>
            </button>
            <button className="p-2.5 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-all relative">
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full ring-2 ring-white"></span>
            </button>
            <div className="h-10 w-10 rounded-full bg-surface-container overflow-hidden ring-2 ring-primary/10 cursor-pointer hover:ring-primary/30 transition-all">
              <img
                alt="User profile"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOiR8ziec6itkknsZH-76JUAUQt76YrPSMKno9ReSjJUXEhBgp1W238teFyr9kEPCtUeKlDAgkbdGJylaIHzOilrB0Za4baqjGHdDFpr3iEKuUwvnloCDwb0shf1w8YjeCZJ4LZsH1eavSrviJhm_rjlGAaxjJ4KS5W4zsD7hA_yh5oy4cXA74asbI6H2EDS52aodQLIf7SoDV674Ez8TmB2BJu_SxC7AelJg6aZ7FKhLZ44Dlw_jeQemp-adlNcrfsgib2CzDh6LR"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt="Atmospheric shot of a premium 4x4 vehicle parked in a misty pine forest"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHsEJA5iGACs7s_NEzvEmY_LCPGKAO2bgByQcZLhtxCqQVP-KcT6G8HHRfYuVONO3e51wbLLus3ByrrOIyVkb9Ld1-KKocBog_MeVs1xLZeE8BSHKd3diNCrVJ8oCgdtpMLmdzQZm1S2Mw5vLJinGup3zWbhjdck6mFP1SgbQLCT5yKYzvxOQPPDewLAZRk2H-ioU1zWX_OY5dTFD_lyiYX34zxfjHf2-tJizrCgbL4hGjAfL-3ahFyuIJRSBoVms2Z_d06X1IrIxa"
          />
          <div className="absolute inset-0 hero-overlay"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Premium Car Rental Marketplace</span>
            </div>
            <h1 className="text-6xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1] font-headline">
              Rent the <br />
              <span className="text-secondary-container">Extraordinary.</span>
            </h1>
            <p className="text-xl text-white/80 max-w-lg leading-relaxed font-normal mb-10">
              From urban sedans to rugged mountain SUVs, discover the perfect ride for your next Pakistani adventure. Verified cars, total peace of mind.
            </p>
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary-container text-xl">verified</span>
                </div>
                <span className="text-sm font-medium">100% Vetted Fleet</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary-container text-xl">support_agent</span>
                </div>
                <span className="text-sm font-medium">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Search Widget */}
          <div className="lg:col-span-5">
            <div className="glass-card p-10 rounded-3xl shadow-2xl space-y-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-extrabold text-primary tracking-tight font-headline">Plan Your Trip</h3>
                <div className="flex bg-surface-container-low p-1 rounded-xl">
                  <button className="px-5 py-2 text-xs font-bold rounded-lg bg-primary text-on-primary shadow-sm">Self Drive</button>
                  <button className="px-5 py-2 text-xs font-bold rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors">Chauffeur</button>
                </div>
              </div>
              <div className="space-y-4">
                <div className="relative group">
                  <label className="text-[10px] uppercase font-bold text-primary/60 tracking-widest absolute left-5 top-3 z-10 group-focus-within:text-primary transition-colors">Where to go?</label>
                  <div className="flex items-center bg-white border border-outline-variant/30 rounded-2xl pt-7 pb-3 px-5 transition-all group-focus-within:border-primary group-focus-within:ring-4 group-focus-within:ring-primary/5">
                    <span className="material-symbols-outlined text-primary/40 mr-3">location_on</span>
                    <input className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-semibold placeholder:text-outline/50" placeholder="Enter city, airport or area" type="text" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative group">
                    <label className="text-[10px] uppercase font-bold text-primary/60 tracking-widest absolute left-5 top-3 z-10 group-focus-within:text-primary transition-colors">Start Date</label>
                    <div className="flex items-center bg-white border border-outline-variant/30 rounded-2xl pt-7 pb-3 px-5 transition-all group-focus-within:border-primary">
                      <input className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-semibold text-sm" type="date" />
                    </div>
                  </div>
                  <div className="relative group">
                    <label className="text-[10px] uppercase font-bold text-primary/60 tracking-widest absolute left-5 top-3 z-10 group-focus-within:text-primary transition-colors">End Date</label>
                    <div className="flex items-center bg-white border border-outline-variant/30 rounded-2xl pt-7 pb-3 px-5 transition-all group-focus-within:border-primary">
                      <input className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-semibold text-sm" type="date" />
                    </div>
                  </div>
                </div>
                <button className="w-full bg-primary py-5 rounded-2xl text-on-primary font-bold text-lg flex items-center justify-center gap-3 hover:bg-primary-container hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-[0.98]">
                  Find Available Cars
                  <span className="material-symbols-outlined text-xl">search</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Cities */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <span className="text-secondary font-bold text-xs tracking-widest uppercase mb-3 block">Top Locations</span>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-headline">Discover Pakistan</h2>
              <p className="text-on-surface-variant mt-4 text-lg">Browse our curated collection of vehicles in the country's most popular cities.</p>
            </div>
            <button className="group inline-flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all pb-1 border-b-2 border-primary/10 hover:border-primary">
              Explore All Cities <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* City Cards */}
            {[
              { name: "Lahore", count: "420+ Vehicles", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkR6sMj7Dweso3ykI_KKpYL0qRXfhqGUeUgYY9bCyuc0TEFn1Kwb_Gp3N3F381kSGfLooBDmNO5bkfpcH2yAosv57wHMho5uOHYG6g0rxg7YRgq4gHPTG4hA4ESYY8lFABw0vbSf3Ll6poWLQ5_hGzAUpUWWjyljYvkDfIpvQ_2curHqeBgGzw3Go-jhToqeBeDNCmbBu5ndEdf36FB3CkjDJDYaNetjZi7Yd60mZhCwYDJQ6sv7139r1z-Y0qw3AfSJ_CIIdsqx5O" },
              { name: "Islamabad", count: "315+ Vehicles", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOivXPE1D55wfTaVy-vL9K9LHQ5crWf5NE8YB3or4YQzI8kH07Nw2uBf2t-NLBC5IRwB6lqnNNLVD2Rzv8HG5UcezynLIK_MiH9eMpMhoBX0I4_QmXtAzqzesyWUvy_mSZ8LJz5D3qf0Mcu63gTlWVSq3hVPe2J8R6d_jMjlTsi6Y3MMZ5DbuBy0_ecf1NxuhmfdKzBD7vUshySNEXcS47pMddw8kIyDlzvwPO67_B0fI-Z6HgCFvieAfn4T7NmjjgM9_nk2iEjH7j", offset: true },
              { name: "Karachi", count: "580+ Vehicles", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJr9GICRD5gE14rHh3O4w3XvRjN0UFvjKJIeP9B5pa_uVDikk8LT7JPgrbU_7huC0SjLiyK-abLQdI-2I8r9-xeNQARh0rWQE8UG0Nj6SrKRgajNsGzDW0PpWl9IWN9L-yPXSv5CQ4fxn0JJ984eSQcr0zltnyoPQ_W9EWEE4FgAkARIVHw66rL-9vyHpDU6tRvr5qvCBUZJpEDtrUXpXBlsrtJkbXC86gqXnGM3ByGTQZMYYf3x467UKZk4OZPAYeSxsSOG6fuI3W" },
              { name: "Northern Areas", count: "150+ SUVs", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0lV1jqRpnoZXgZBqeIoOeI0_k2VZxOhIKUu7JssxHMVoFiukfhm9MEHOlxoNdtmRFMEhEugdkikDbrHmy9hlp1Ggzh6Taj1q1bGbesppwUJwhEALrodkhyoItxgrM0IJa-XT_1MIEM-Ea-0ac2_dXaUahmWG8cyhblA_gOFt9eMo_SQ3h6D-BaM4Hb1Iqi1wvrNR7KeQPYZjvuAFqd_MhxdFeBgLTIKCjTP6cVqK9ZlKph46aHdi_JfHq5n3GeYJV71W_mfIi4O9W", offset: true },
            ].map((city, idx) => (
              <div key={idx} className={`group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all ${city.offset ? 'lg:translate-y-12' : ''}`}>
                <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" src={city.img} alt={city.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <h4 className="text-3xl font-bold text-white mb-2 font-headline">{city.name}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/80 font-medium">{city.count}</span>
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-sm">north_east</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fleet */}
      <section className="py-32 bg-surface-container-lowest">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-headline">Top Rated Fleet</h2>
            <p className="text-on-surface-variant mt-4 text-lg max-w-2xl mx-auto">Luxury performance meets everyday reliability. Hand-picked vehicles for those who refuse to settle.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Large Featured Card */}
            <div className="lg:col-span-8 bg-white rounded-3xl overflow-hidden group shadow-sm border border-surface-variant/20 hover:shadow-xl transition-all">
              <div className="relative h-[500px] overflow-hidden">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdeIqJungh24SbqENhgGrUjC6uPrHWvdJ-jyiM8vXaqm8W40amOydt-RSOibVgLWLVkiKzgH7oxPNBDJ0WqbdPj06y0w_Qm2sRAKY02c8MbNNkEGvXMMJmC6xLU_JSA4giuyiGaBzEkTdUz_RggW7jMNo_ESaXLGjfnHrlSFqFTsrTsoRbrRm7t-5or-SI8L-cthaHmiN30P3X3wuBZw3F8C7hePwdOmNSzaULz6pdgJ1WnrwiUvHEOr0Quz5bSbi3uDakWbmzjx5W" alt="Toyota Land Cruiser" />
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="bg-primary text-on-primary px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">Most Popular</span>
                  <span className="bg-secondary-container text-on-secondary-container px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">Premium Choice</span>
                </div>
              </div>
              <div className="p-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
                  <div>
                    <h3 className="text-4xl font-extrabold text-on-surface mb-3 font-headline">Toyota Land Cruiser V8</h3>
                    <div className="flex flex-wrap gap-4 text-on-surface-variant">
                      <div className="flex items-center gap-1.5 text-sm font-medium">
                        <span className="material-symbols-outlined text-primary text-[20px]">settings</span>
                        Automatic
                      </div>
                      <div className="flex items-center gap-1.5 text-sm font-medium">
                        <span className="material-symbols-outlined text-primary text-[20px]">local_gas_station</span>
                        Diesel
                      </div>
                      <div className="flex items-center gap-1.5 text-sm font-medium">
                        <span className="material-symbols-outlined text-primary text-[20px]">group</span>
                        7 Seats
                      </div>
                    </div>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-sm font-bold text-outline uppercase tracking-widest mb-1">Daily Rate</p>
                    <span className="text-4xl font-black text-primary">Rs. 45,000</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 py-8 border-y border-surface-variant/20 mb-8">
                  <div className="flex items-center gap-2 bg-secondary-container/30 px-4 py-2 rounded-xl">
                    <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-sm font-bold">4.9 (128 Reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 bg-primary-container/30 px-4 py-2 rounded-xl">
                    <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                    <span className="text-sm font-bold">Verified Host</span>
                  </div>
                </div>
                <button className="w-full bg-primary py-5 rounded-2xl text-on-primary font-bold text-lg hover:shadow-xl hover:bg-primary-container transition-all">Check Live Availability</button>
              </div>
            </div>

            {/* Side Cards */}
            <div className="lg:col-span-4 flex flex-col gap-10">
              {[
                { name: "Honda Civic RS", price: "12,000", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuARIHwLz5NRk7Nh-ibBBnx1JvIaOKZGOKUd3Vszz4Tv2huGZVEXeItRiFpcGEapqsR1uSLe0Dsi5cAyNZyTnE4lO9Su6vBHuC_NtjfVReyGqowHLT9E1zlgn7oJnMvIRhOR5vRlY54ekcIFaxGrILg012T_T86eaWruzxvNETJO4p7tHncS7I_fP17JT_ILc4FXwt9BquV_9dW3PmsuVUuLtBxUGiP3js6cxP8BT47pWTi3y20MorK3fBdNRB0r7h8tej9Rjl3dz3Xx" },
                { name: "Suzuki Swift GLX", price: "6,500", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCg4R5bYDrbOxEgH_zZICxTIMRVMrqfiBeK5LDWXlwOz2ZB3tjoOvzg8-aCWjLg2iYBkbdVwb5W005rX-9a9MOUYS0r-iVI3P-LZkK3mA7XQvkhcu9eSuwa_1NYs5vnkpZe55cPfZKUTEGr6LQhDL7DyKIW1TOnQpVDupzWbVMhSl4p2vQtdn3pc8YnW98WGOEAwIgDarz9ntHCY_bI876Now4BtNSfvZrExakU7H3rCJdmbbjWQeuZIAR-LimZfng-6D3Bbu2pUQNE" },
              ].map((car, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-5 border border-surface-variant/20 shadow-sm hover:shadow-lg transition-all group flex flex-col h-full">
                  <div className="h-64 rounded-2xl overflow-hidden mb-6">
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={car.img} alt={car.name} />
                  </div>
                  <div className="px-2 pb-2 flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="text-2xl font-bold text-on-surface mb-2 font-headline">{car.name}</h4>
                      <p className="text-on-surface-variant text-sm font-medium mb-6">Automatic • Petrol • 5 Seats</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-2xl font-black text-primary">Rs. {car.price}</span>
                        <span className="text-[10px] font-bold text-outline uppercase ml-1">/ day</span>
                      </div>
                      <button className="w-12 h-12 bg-surface-container text-primary rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-all">
                        <span className="material-symbols-outlined">arrow_outward</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Safety Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute -right-24 top-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -left-24 bottom-24 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl translate-y-12">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7MkplfhVOYZAfH16qlh6Q3afDPn1NL2D2pZ8Qk2VFxJ3f7vB44Zc3tS48pXfL5-yvurPYj-cRiLB86b48J1rKk-uGGCoZ51fpLMjXXlHhGrSsrgYn2FJrdB77A_DZdaqMCiucNUyZJIi3XkOPYp9vm1pjRu34yZbWD7Dc8hXejjJgLFDKmvJNDypYoOiPSvofU_ErPwVFGxLo5JmaaHt4y3Fzt6M-htCaGilLRvWGdbsoFvMHiI4FjhtarTsw37EJaJ7be8kmmwPb" alt="Trust" />
                  </div>
                  <div className="bg-primary p-8 rounded-3xl text-on-primary shadow-xl">
                    <h5 className="text-3xl font-black mb-1 font-headline">2.5k+</h5>
                    <p className="text-sm font-medium text-white/70">Verified active users</p>
                  </div>
                </div>
                <div className="aspect-[4/6] rounded-3xl overflow-hidden shadow-2xl">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbgAcPor4VLCZ6WFv2GyklCYIg0Fk9e081egrqgszEZ46QTl6QShFMHgvltGjCSI4_yPXIkRNjxY_KqaVeOF6O2Qpj8Pp2ueLk5Ogo_RpODjaldUgQYbhdpbih02CIHoWnhQnhM3Y9ERJyntuXgo94Zu0XHx9Yluz0V-vku_mzTcgT_Yago2w0PJCYEkZWNSJ_CMReZZwBhIse7Ocf3W0eRaIj_vmk-7opdxpoatvVvogAwnkbsQd6V2YsBi046Bw1b-dizAgBQwUE" alt="Safety" />
                </div>
              </div>
            </div>
            <div className="max-w-xl">
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Engineered for Trust</span>
              <h2 className="text-5xl font-extrabold text-primary mb-12 tracking-tight leading-tight font-headline">Our 3-Step Security Infrastructure</h2>
              <div className="space-y-12">
                {[
                  { icon: "fact_check", title: "Precision Vetting", desc: "Every host undergoes mandatory identity verification, and every vehicle passes a rigorous 50-point safety inspection before listing." },
                  { icon: "shield", title: "Escrow Protection", desc: "Your funds are held securely in our marketplace escrow and only released to the host 24 hours after a confirmed, successful start." },
                  { icon: "gpp_good", title: "Nationwide Roadside Assure", desc: "Every booking includes 24/7 roadside assistance across Pakistan, powered by our extensive network of recovery partners." },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-8 group">
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all duration-500 shadow-sm border border-surface-variant/20">
                      <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-extrabold mb-3 text-on-surface font-headline">{item.title}</h4>
                      <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary mx-6 mb-12 rounded-3xl overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white"></path>
          </svg>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight font-headline">Ready to start your journey?</h2>
          <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto font-light">Book your dream ride today or start earning by hosting your vehicle on Pakistan's #1 marketplace.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="px-10 py-5 bg-white text-primary font-extrabold rounded-2xl text-lg hover:shadow-2xl transition-all hover:-translate-y-1">Find a Rental</button>
            <button className="px-10 py-5 bg-transparent text-white border-2 border-white/30 font-extrabold rounded-2xl text-lg hover:bg-white/10 transition-all">List Your Vehicle</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-highest/30 pt-32 pb-12 border-t border-surface-variant/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
            <div className="lg:col-span-2">
              <a className="text-3xl font-extrabold tracking-tighter text-primary mb-8 block" href="#">
                RentNow<span className="text-secondary">PK</span>
              </a>
              <p className="text-on-surface-variant leading-relaxed mb-10 max-w-sm text-lg">Pakistan's premier peer-to-peer vehicle sharing platform. We're on a mission to redefine mobility through community and trust.</p>
              <div className="flex gap-4">
                <a className="w-12 h-12 rounded-2xl bg-white border border-surface-variant/30 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all shadow-sm" href="#">
                  <span className="material-symbols-outlined">public</span>
                </a>
                <a className="w-12 h-12 rounded-2xl bg-white border border-surface-variant/30 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all shadow-sm" href="#">
                  <span className="material-symbols-outlined">share</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-8 text-primary uppercase tracking-widest text-xs font-headline">Company</h4>
              <ul className="space-y-4 text-on-surface-variant font-medium">
                <li><a className="hover:text-primary transition-colors" href="#">Our Story</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Ambassadors</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Safety Protocols</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Host Guidelines</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-8 text-primary uppercase tracking-widest text-xs font-headline">Explore</h4>
              <ul className="space-y-4 text-on-surface-variant font-medium">
                <li><a className="hover:text-primary transition-colors" href="#">Luxury Fleet</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Urban Daily</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Commercial Use</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Wedding Rentals</a></li>
                <li><a className="hover:text-primary transition-colors" href="#">Long Term Plans</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-8 text-primary uppercase tracking-widest text-xs font-headline">App Store</h4>
              <div className="space-y-4">
                <div className="bg-primary p-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-primary-container transition-all group">
                  <span className="material-symbols-outlined text-3xl text-on-primary">shop</span>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-white/50 leading-none mb-1">Get it on</p>
                    <p className="font-bold text-on-primary leading-none text-sm">Google Play</p>
                  </div>
                </div>
                <div className="bg-black p-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-on-surface-variant transition-all group">
                  <span className="material-symbols-outlined text-3xl text-white">apple</span>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-white/50 leading-none mb-1">Download on the</p>
                    <p className="font-bold text-white leading-none text-sm">App Store</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-12 border-t border-surface-variant/20 flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-on-surface-variant font-medium">
            <p>© 2026 RentNowPK. All rights reserved.</p>
            <div className="flex gap-10">
              <a className="hover:text-primary transition-colors" href="#">Privacy Hub</a>
              <a className="hover:text-primary transition-colors" href="#">Terms of Use</a>
              <a className="hover:text-primary transition-colors" href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
