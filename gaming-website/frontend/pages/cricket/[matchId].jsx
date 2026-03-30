'use client';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import CricketPredictor from '../../components/games/CricketPredictor';
import { cricketAPI } from '../../lib/api';
import Layout from '../../components/common/Layout';

export default function CricketMatch() {
  const router = useRouter();
  const { matchId } = router.query;
  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!matchId) return;
    
    const fetchMatch = async () => {
      try {
        setLoading(true);
        const { data } = await cricketAPI.match(matchId);
        if (data.success) {
          setMatch(data.match);
        }
      } catch (error) {
        console.error('Match load error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatch();
  }, [matchId]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="skeleton h-96 w-full max-w-2xl mx-auto rounded-3xl" />
        </div>
      </Layout>
    );
  }

  if (!match) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center p-8">
          <div className="text-center max-w-md">
            <h1 className="text-3xl font-bold mb-4">Match Not Found</h1>
            <Link href="/cricket">
              <Button>Back to Matches</Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <CricketPredictor match={match} />
        </div>
      </div>
    </Layout>
  );
}