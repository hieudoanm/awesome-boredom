import { useCallback, useMemo, useState } from 'react';

export const useTopicPicker = (topicsMap: Record<string, string[]>) => {
  const [item, setItem] = useState('all');
  const [topic, setTopic] = useState('');
  const [spinning, setSpinning] = useState(false);

  const topics = useMemo(() => topicsMap[item] ?? [], [topicsMap, item]);

  const spin = useCallback(() => {
    if (topics.length === 0) return;
    setSpinning(true);
    const duration = 800 + Math.random() * 1000;
    window.setTimeout(() => {
      setSpinning(false);
      setTopic(topics[Math.floor(Math.random() * topics.length)]);
    }, duration);
  }, [topics]);

  return { item, setItem, topic, spinning, topics, spin };
};
