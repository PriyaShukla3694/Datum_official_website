import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, Clock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { eventService, Event } from '../services/eventService';
import Reveal from './Reveal';

const FeaturedEvent: React.FC = () => {
  const [upcomingEvent, setUpcomingEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      const events = await eventService.getAllEvents();
      
      const now = new Date();
      
      // Filter and sort events to find the next upcoming one
      const futureEvents = events
        .filter(event => {
          // Attempt to parse the date. Handling "Month DD, YYYY" or ISO
          const eventDate = new Date(event.date);
          return eventDate >= now || event.date.toLowerCase().includes('ongoing');
        })
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

      if (futureEvents.length > 0) {
        setUpcomingEvent(futureEvents[0]);
      }
      setLoading(false);
    };

    fetchEvent();
  }, []);

  if (loading || !upcomingEvent) return null;

  return (
    <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 blur-[100px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-3 mb-10">
            <div className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center gap-2">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-500">
                Next Major Event
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="order-2 lg:order-1 space-y-8">
            <Reveal>
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
                  {upcomingEvent.title}
                </h2>
                <div className="flex flex-wrap gap-4 text-slate-500 dark:text-slate-400 font-bold text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-indigo-500" />
                    {upcomingEvent.date}
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {upcomingEvent.category}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium max-w-xl">
                {upcomingEvent.description}
              </p>
            </Reveal>

            <Reveal>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/events" className="group">
                  <button className="w-full sm:w-auto px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-600/20 active:scale-95">
                    RESERVE SPOT <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <button className="w-full sm:w-auto px-10 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-bold rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-lg">
                  Event Details
                </button>
              </div>
            </Reveal>
          </div>

          {/* Image Side */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <div className="relative group">
                {/* Decorative border element */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-purple-500 opacity-20 blur-2xl rounded-[3rem] group-hover:opacity-30 transition-opacity duration-700" />
                
                <div className="relative aspect-[16/10] lg:aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-slate-100 dark:bg-slate-900">
                  <img
                    src={upcomingEvent.imageUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070"}
                    alt={upcomingEvent.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Date Tag */}
                  <div className="absolute bottom-8 left-8 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center gap-4 text-white">
                    <div className="w-12 h-12 bg-white rounded-xl flex flex-col items-center justify-center text-slate-900 font-black">
                      <span className="text-[10px] uppercase leading-none mb-1">Upcoming</span>
                      <Calendar className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Mark Your Calendar</p>
                      <p className="font-bold text-lg">{upcomingEvent.date.split('•')[0] || upcomingEvent.date}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEvent;
