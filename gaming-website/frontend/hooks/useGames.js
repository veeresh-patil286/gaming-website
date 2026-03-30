import { useState, useCallback, useEffect } from 'react';
import toast from 'react-hot-toast';
import { gamesAPI, ludoAPI, cricketAPI } from '../lib/api';
import { useAuth } from './useAuth';

export const useGames = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(false);

  // Leaderboard
  const fetchLeaderboard = useCallback(async (gameType = 'overall', limit = 10) => {
    try {
      setLoading(true);
      const { data } = await gamesAPI.leaderboard({ gameType, limit });
      if (data.success) {
        setLeaderboard(data.leaderboard);
      }
      return data;
    } catch (error) {
      toast.error('Failed to load leaderboard');
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  // Daily Bonus
  const claimDailyBonus = useCallback(async () => {
    if (!user) return { success: false };

    try {
      const { data } = await gamesAPI.dailyBonus();
      if (data.success) {
        toast.success(data.message);
        return data;
      }
      toast.error(data.message);
      return data;
    } catch (error) {
      toast.error('Failed to claim bonus');
      return { success: false };
    }
  }, [user]);

  // Ludo Room Operations
  const createLudoRoom = useCallback(async (maxPlayers = 4) => {
    try {
      const { data } = await ludoAPI.createRoom({ maxPlayers });
      if (data.success) {
        toast.success('Room created! Share the link with friends');
      }
      return data;
    } catch (error) {
      toast.error('Failed to create room');
      return { success: false };
    }
  }, []);

  const joinLudoRoom = useCallback(async (roomCode) => {
    try {
      const { data } = await ludoAPI.joinRoom(roomCode);
      if (data.success) {
        toast.success('Joined room successfully!');
      }
      return data;
    } catch (error) {
      toast.error('Failed to join room');
      return { success: false };
    }
  }, []);

  // Cricket Predictions
  const makeCricketPrediction = useCallback(async (matchId, team, pointsBet) => {
    if (!user || user.points < pointsBet) {
      toast.error('Insufficient points');
      return { success: false };
    }

    try {
      const { data } = await cricketAPI.predict(matchId, { team, pointsBet });
      if (data.success) {
        toast.success('Prediction placed!');
      }
      return data;
    } catch (error) {
      toast.error('Failed to place prediction');
      return { success: false };
    }
  }, [user]);

  // Fetch user stats
  const fetchUserStats = useCallback(async () => {
    try {
      const { data } = await gamesAPI.stats();
      return data.success ? data.stats : null;
    } catch (error) {
      return null;
    }
  }, []);

  // Initial load
  useEffect(() => {
    if (user) {
      fetchLeaderboard();
    }
  }, [user, fetchLeaderboard]);

  return {
    leaderboard,
    loading,
    fetchLeaderboard,
    claimDailyBonus,
    createLudoRoom,
    joinLudoRoom,
    makeCricketPrediction,
    fetchUserStats
  };
};