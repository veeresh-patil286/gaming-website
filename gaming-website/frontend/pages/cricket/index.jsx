'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import CricketMatches from '../../components/games/CricketMatches';
import { cricketAPI } from '../../lib/api';
import Layout from '../../components/common/Layout';

export default function CricketHome() {
  const [tab, setTab] = useState('upcoming');
  const [matches, setMatches] = useState([]);

  const loadMatches = async (status) => {
    setTab(status);
    try {
      const { data } = await cricketAPI.upcoming({ status, limit: 12 });
      setMatches(data.matches || []);
    } catch (error) {
      console.error('Failed to load matches:', error);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Hero */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-3 px-6 py-4 mb-8 
                           bg-gradient-to-r from-emerald-500 to-green-600 text-white 
                           rounded-3xl shadow-2xl backdrop-blur-xl border 
                           border-emerald-300/50 mx-auto max-w-max">
              <Cricket className="w-8 h-8" />
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-wide">
                Cricket Predictor
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-12 
                         max-w-3xl mx-auto leading-relaxed">
              Predict match winners before toss. Beat the crowd, win big points, 
              and climb the prediction leaderboard!
            </p>
          </motion.section>

          <CricketMatches initialMatches={matches} />
        </div>
      </div>
    </Layout>
  );
}