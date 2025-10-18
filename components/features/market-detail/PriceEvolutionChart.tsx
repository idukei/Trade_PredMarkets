'use client';

import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/card';
import { format } from 'date-fns';

interface Market {
  outcomes: string[];
}

interface PricePoint {
  outcomeIndex: number;
  price: number;
  timestamp: Date;
}

interface PriceEvolutionChartProps {
  market: Market;
  priceHistory: PricePoint[];
}

export const PriceEvolutionChart: React.FC<PriceEvolutionChartProps> = ({
  market,
  priceHistory,
}) => {
  const chartData = useMemo(() => {
    const grouped = priceHistory.reduce((acc, entry) => {
      const key = entry.timestamp.toISOString();
      if (!acc[key]) {
        acc[key] = { timestamp: entry.timestamp };
      }
      acc[key][`outcome${entry.outcomeIndex}`] = entry.price / 100;
      return acc;
    }, {} as Record<string, any>);

    return Object.values(grouped).sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
  }, [priceHistory]);

  const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <Card>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Price Evolution</h3>
        
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="timestamp"
              tickFormatter={(value) => format(new Date(value), 'HH:mm')}
            />
            <YAxis
              domain={[0, 100]}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              labelFormatter={(value) => format(new Date(value), 'MMM dd, HH:mm')}
              formatter={(value: number) => [`$${value.toFixed(2)}`, '']}
            />
            <Legend />
            {market.outcomes.map((outcome, idx) => (
              <Line
                key={idx}
                type="monotone"
                dataKey={`outcome${idx}`}
                stroke={colors[idx % colors.length]}
                name={outcome}
                strokeWidth={2}
                dot={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};