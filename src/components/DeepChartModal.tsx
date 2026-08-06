import React, { useState } from 'react';
import { MarketItem, UserAlert, UserOrder } from '../types';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';

interface DeepChartModalProps {
  item: MarketItem | null;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: (item: MarketItem) => void;
  onPlaceOrder: (order: Omit<UserOrder, 'id' | 'date' | 'status'>) => void;
  onAddAlert: (alert: Omit<UserAlert, 'id' | 'createdAt' | 'active'>) => void;
}

type Timeframe = '1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL';

export const DeepChartModal: React.FC<DeepChartModalProps> = ({
  item,
  onClose,
  isWatchlisted,
  onToggleWatchlist,
  onPlaceOrder,
  onAddAlert,
}) => {
  if (!item) return null;

  const [timeframe, setTimeframe] = useState<Timeframe>('1D');
  const [chartType, setChartType] = useState<'area' | 'bar'>('area');
  const [showVolume, setShowVolume] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'depth' | 'trade' | 'alert'>('overview');

  // Trade form state
  const [orderType, setOrderType] = useState<'BUY' | 'SELL'>('BUY');
  const [sharesAmount, setSharesAmount] = useState('10');
  const [orderExecutedMsg, setOrderExecutedMsg] = useState('');

  // Alert form state
  const [targetPrice, setTargetPrice] = useState(item.price.toString());
  const [alertCondition, setAlertCondition] = useState<'ABOVE' | 'BELOW'>('ABOVE');
  const [alertSetMsg, setAlertSetMsg] = useState('');

  const series = item.historical[timeframe] || item.historical['1D'];
  const isPositive = item.changePercent >= 0;
  const strokeColor = isPositive ? '#089981' : '#F23645';

  const handleExecuteTrade = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(sharesAmount);
    if (isNaN(amount) || amount <= 0) return;

    onPlaceOrder({
      symbol: item.symbol,
      type: orderType,
      amount,
      price: item.price,
    });

    setOrderExecutedMsg(
      `Order Executed: ${orderType} ${amount} units of ${item.symbol} @ $${item.price.toFixed(2)}`
    );
    setTimeout(() => setOrderExecutedMsg(''), 4000);
  };

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseFloat(targetPrice);
    if (isNaN(target) || target <= 0) return;

    onAddAlert({
      symbol: item.symbol,
      targetPrice: target,
      condition: alertCondition,
    });

    setAlertSetMsg(`Alert Active: Trigger when ${item.symbol} goes ${alertCondition} $${target.toFixed(2)}`);
    setTimeout(() => setAlertSetMsg(''), 4000);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 md:p-6 overflow-y-auto animate-in fade-in duration-150"
      onClick={onClose}
      id="deep-chart-modal-backdrop"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-[#E0E3EB] w-full max-w-5xl my-auto overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
        id="deep-chart-modal-content"
      >
        {/* Modal Top Header */}
        <div className="flex flex-wrap items-center justify-between p-4 md:p-6 border-b border-[#E0E3EB] bg-[#f7f9ff] gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#2962FF] text-white flex items-center justify-center font-bold text-base shadow-sm">
              {item.symbol.substring(0, 3)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-[#181c21]">{item.symbol}</h2>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#ebeef5] text-[#434656]">
                  {item.category}
                </span>
                {item.rating && (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#089981]/15 text-[#089981]">
                    {item.rating}
                  </span>
                )}
              </div>
              <p className="text-sm text-[#6A6D78]">{item.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-mono font-bold text-2xl text-[#181c21]">
                ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
              <div className="flex items-center justify-end gap-1.5 font-mono text-sm font-bold">
                <span className={isPositive ? 'text-[#089981]' : 'text-[#F23645]'}>
                  {isPositive ? '+' : ''}
                  {item.change.toFixed(2)} ({isPositive ? '+' : ''}
                  {item.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>

            <button
              onClick={() => onToggleWatchlist(item)}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                isWatchlisted
                  ? 'bg-amber-50 border-amber-300 text-amber-500'
                  : 'bg-white border-[#E0E3EB] text-[#737687] hover:text-[#181c21]'
              }`}
              title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: isWatchlisted ? "'FILL' 1" : "'FILL' 0" }}
              >
                star
              </span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-[#737687] hover:bg-[#f1f4fb] rounded-full transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
          </div>
        </div>

        {/* Action Tabs Header */}
        <div className="flex border-b border-[#E0E3EB] bg-[#f1f4fb] px-6 gap-6 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#2962FF] text-[#2962FF]'
                : 'border-transparent text-[#6A6D78] hover:text-[#181c21]'
            }`}
          >
            Chart & Analytics
          </button>
          <button
            onClick={() => setActiveTab('depth')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'depth'
                ? 'border-[#2962FF] text-[#2962FF]'
                : 'border-transparent text-[#6A6D78] hover:text-[#181c21]'
            }`}
          >
            Level 2 Orderbook
          </button>
          <button
            onClick={() => setActiveTab('trade')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'trade'
                ? 'border-[#2962FF] text-[#2962FF]'
                : 'border-transparent text-[#6A6D78] hover:text-[#181c21]'
            }`}
          >
            Execute Order
          </button>
          <button
            onClick={() => setActiveTab('alert')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'alert'
                ? 'border-[#2962FF] text-[#2962FF]'
                : 'border-transparent text-[#6A6D78] hover:text-[#181c21]'
            }`}
          >
            Price Alerts
          </button>
        </div>

        {/* Modal Main Body */}
        <div className="overflow-y-auto p-4 md:p-6 space-y-6 flex-1">
          {activeTab === 'overview' && (
            <>
              {/* Timeframe and chart options bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#f7f9ff] p-3 rounded-xl border border-[#E0E3EB]">
                {/* Timeframes */}
                <div className="flex gap-1">
                  {(['1D', '1W', '1M', '3M', '1Y', 'ALL'] as Timeframe[]).map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setTimeframe(tf)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
                        timeframe === tf
                          ? 'bg-[#2962FF] text-white shadow-xs'
                          : 'bg-white text-[#5a5e6b] hover:bg-[#ebeef5]'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>

                {/* Chart Options */}
                <div className="flex items-center gap-2 text-xs font-medium text-[#434656]">
                  <button
                    onClick={() => setChartType('area')}
                    className={`p-1.5 rounded-lg border cursor-pointer ${
                      chartType === 'area'
                        ? 'bg-[#2962FF]/10 border-[#2962FF] text-[#2962FF]'
                        : 'bg-white border-[#E0E3EB]'
                    }`}
                  >
                    Area Chart
                  </button>
                  <button
                    onClick={() => setChartType('bar')}
                    className={`p-1.5 rounded-lg border cursor-pointer ${
                      chartType === 'bar'
                        ? 'bg-[#2962FF]/10 border-[#2962FF] text-[#2962FF]'
                        : 'bg-white border-[#E0E3EB]'
                    }`}
                  >
                    Bar Chart
                  </button>
                  <button
                    onClick={() => setShowVolume(!showVolume)}
                    className={`p-1.5 rounded-lg border cursor-pointer ${
                      showVolume
                        ? 'bg-[#089981]/10 border-[#089981] text-[#089981]'
                        : 'bg-white border-[#E0E3EB]'
                    }`}
                  >
                    Volume Overlay
                  </button>
                </div>
              </div>

              {/* Main Interactive Recharts Chart */}
              <div className="h-[280px] md:h-[340px] w-full bg-white rounded-xl p-2 border border-[#E0E3EB] relative">
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === 'area' ? (
                    <AreaChart data={series}>
                      <defs>
                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={strokeColor} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="time" stroke="#737687" fontSize={11} tickLine={false} />
                      <YAxis
                        stroke="#737687"
                        fontSize={11}
                        domain={['dataMin', 'dataMax']}
                        tickFormatter={(val) => `$${val}`}
                        tickLine={false}
                        orientation="right"
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#181c21',
                          borderRadius: '8px',
                          color: '#ffffff',
                          border: 'none',
                          fontSize: '12px',
                        }}
                        formatter={(val: number) => [`$${val.toFixed(2)}`, 'Price']}
                      />
                      <Area
                        type="monotone"
                        dataKey="price"
                        stroke={strokeColor}
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#chartGradient)"
                      />
                    </AreaChart>
                  ) : (
                    <BarChart data={series}>
                      <XAxis dataKey="time" stroke="#737687" fontSize={11} />
                      <YAxis stroke="#737687" fontSize={11} orientation="right" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#181c21',
                          borderRadius: '8px',
                          color: '#ffffff',
                        }}
                      />
                      <Bar dataKey="price" fill={strokeColor} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Key Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#E0E3EB]">
                  <p className="text-xs text-[#6A6D78] font-medium">Day High</p>
                  <p className="font-mono font-bold text-base text-[#181c21]">
                    ${item.high.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#E0E3EB]">
                  <p className="text-xs text-[#6A6D78] font-medium">Day Low</p>
                  <p className="font-mono font-bold text-base text-[#181c21]">
                    ${item.low.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#E0E3EB]">
                  <p className="text-xs text-[#6A6D78] font-medium">Open Price</p>
                  <p className="font-mono font-bold text-base text-[#181c21]">
                    ${item.open.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="p-3 bg-[#f7f9ff] rounded-xl border border-[#E0E3EB]">
                  <p className="text-xs text-[#6A6D78] font-medium">24h Volume</p>
                  <p className="font-mono font-bold text-base text-[#181c21]">{item.volume}</p>
                </div>
              </div>

              {/* Description */}
              {item.description && (
                <div className="p-4 bg-[#ebeef5]/60 rounded-xl border border-[#E0E3EB]">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#434656] mb-1">
                    Instrument Overview
                  </h4>
                  <p className="text-sm text-[#181c21] leading-relaxed">{item.description}</p>
                </div>
              )}
            </>
          )}

          {activeTab === 'depth' && (
            <div className="space-y-4 py-2">
              <div className="flex justify-between items-center bg-[#f7f9ff] p-3 rounded-xl border border-[#E0E3EB]">
                <div>
                  <h3 className="font-bold text-sm text-[#181c21]">Level 2 Depth of Market (DOM)</h3>
                  <p className="text-xs text-[#6A6D78]">Real-time order book bid / ask spread ladder</p>
                </div>
                <div className="font-mono text-xs font-bold text-[#2962FF]">
                  Spread: $0.02 (0.01%)
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Bids Column (Buyers - Green) */}
                <div className="bg-white rounded-xl border border-[#E0E3EB] p-4 space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-[#089981] border-b border-[#E0E3EB] pb-2">
                    <span>Bid Price ($)</span>
                    <span>Size (Qty)</span>
                    <span>Total ($)</span>
                  </div>
                  {[0.01, 0.03, 0.05, 0.08, 0.12].map((delta, i) => {
                    const price = item.price - delta;
                    const size = Math.floor(150 + i * 85 + (i * 37) % 40);
                    const total = price * size;
                    const depthPercent = Math.min(100, (size / 500) * 100);

                    return (
                      <div
                        key={i}
                        className="relative flex justify-between text-xs font-mono py-1 px-2 rounded overflow-hidden"
                      >
                        <div
                          className="absolute right-0 top-0 bottom-0 bg-[#089981]/15 z-0"
                          style={{ width: `${depthPercent}%` }}
                        />
                        <span className="font-bold text-[#089981] z-10">
                          ${price.toFixed(2)}
                        </span>
                        <span className="text-[#181c21] z-10">{size}</span>
                        <span className="text-[#6A6D78] z-10">
                          ${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Asks Column (Sellers - Red) */}
                <div className="bg-white rounded-xl border border-[#E0E3EB] p-4 space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-[#F23645] border-b border-[#E0E3EB] pb-2">
                    <span>Ask Price ($)</span>
                    <span>Size (Qty)</span>
                    <span>Total ($)</span>
                  </div>
                  {[0.01, 0.03, 0.06, 0.09, 0.14].map((delta, i) => {
                    const price = item.price + delta;
                    const size = Math.floor(120 + i * 90 + (i * 29) % 35);
                    const total = price * size;
                    const depthPercent = Math.min(100, (size / 500) * 100);

                    return (
                      <div
                        key={i}
                        className="relative flex justify-between text-xs font-mono py-1 px-2 rounded overflow-hidden"
                      >
                        <div
                          className="absolute left-0 top-0 bottom-0 bg-[#F23645]/15 z-0"
                          style={{ width: `${depthPercent}%` }}
                        />
                        <span className="font-bold text-[#F23645] z-10">
                          ${price.toFixed(2)}
                        </span>
                        <span className="text-[#181c21] z-10">{size}</span>
                        <span className="text-[#6A6D78] z-10">
                          ${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'trade' && (
            <div className="max-w-xl mx-auto space-y-6 py-2">
              <div className="bg-[#f7f9ff] p-6 rounded-2xl border border-[#E0E3EB]">
                <h3 className="text-lg font-bold text-[#181c21] mb-4">Simulated Market Order</h3>

                {orderExecutedMsg && (
                  <div className="mb-4 p-3 bg-[#089981]/15 text-[#089981] rounded-xl font-medium text-sm border border-[#089981]/30 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">check_circle</span>
                    <span>{orderExecutedMsg}</span>
                  </div>
                )}

                <form onSubmit={handleExecuteTrade} className="space-y-4">
                  {/* Order direction toggle */}
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#ebeef5] rounded-xl">
                    <button
                      type="button"
                      onClick={() => setOrderType('BUY')}
                      className={`py-2 rounded-lg font-bold text-sm transition-all ${
                        orderType === 'BUY'
                          ? 'bg-[#089981] text-white shadow-xs'
                          : 'text-[#434656] hover:text-[#181c21]'
                      }`}
                    >
                      BUY
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('SELL')}
                      className={`py-2 rounded-lg font-bold text-sm transition-all ${
                        orderType === 'SELL'
                          ? 'bg-[#F23645] text-white shadow-xs'
                          : 'text-[#434656] hover:text-[#181c21]'
                      }`}
                    >
                      SELL
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#434656] mb-1">
                      Units / Quantity
                    </label>
                    <input
                      type="number"
                      value={sharesAmount}
                      onChange={(e) => setSharesAmount(e.target.value)}
                      className="w-full bg-white border border-[#E0E3EB] rounded-xl p-3 text-base font-mono font-bold focus:ring-2 focus:ring-[#2962FF]"
                      min="1"
                    />
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-[#E0E3EB] space-y-1 text-sm font-mono">
                    <div className="flex justify-between text-[#6A6D78]">
                      <span>Market Price:</span>
                      <span>${item.price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#181c21]">
                      <span>Estimated Total:</span>
                      <span>
                        $
                        {((parseFloat(sharesAmount) || 0) * item.price).toLocaleString(
                          undefined,
                          { minimumFractionDigits: 2 }
                        )}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3.5 rounded-xl font-bold text-white text-base shadow-md transition-transform active:scale-98 cursor-pointer ${
                      orderType === 'BUY'
                        ? 'bg-[#089981] hover:bg-[#067a67]'
                        : 'bg-[#F23645] hover:bg-[#d02432]'
                    }`}
                  >
                    Execute {orderType} Order
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'alert' && (
            <div className="max-w-xl mx-auto space-y-6 py-2">
              <div className="bg-[#f7f9ff] p-6 rounded-2xl border border-[#E0E3EB]">
                <h3 className="text-lg font-bold text-[#181c21] mb-4">Set Price Alert</h3>

                {alertSetMsg && (
                  <div className="mb-4 p-3 bg-[#2962FF]/15 text-[#2962FF] rounded-xl font-medium text-sm border border-[#2962FF]/30 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">notifications_active</span>
                    <span>{alertSetMsg}</span>
                  </div>
                )}

                <form onSubmit={handleCreateAlert} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#434656] mb-1">
                      Trigger Condition
                    </label>
                    <select
                      value={alertCondition}
                      onChange={(e) => setAlertCondition(e.target.value as 'ABOVE' | 'BELOW')}
                      className="w-full bg-white border border-[#E0E3EB] rounded-xl p-3 text-sm font-medium"
                    >
                      <option value="ABOVE">Price Rises Above ($)</option>
                      <option value="BELOW">Price Drops Below ($)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#434656] mb-1">
                      Target Price ($)
                    </label>
                    <input
                      type="number"
                      step="any"
                      value={targetPrice}
                      onChange={(e) => setTargetPrice(e.target.value)}
                      className="w-full bg-white border border-[#E0E3EB] rounded-xl p-3 text-base font-mono font-bold focus:ring-2 focus:ring-[#2962FF]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-bold text-white bg-[#2962FF] hover:bg-[#0049db] shadow-md transition-transform active:scale-98 cursor-pointer"
                  >
                    Create Price Alert
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
