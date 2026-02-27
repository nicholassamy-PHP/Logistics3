import { useState } from 'react';
import { Card } from '../../components/shared/Card';
import { Bot, Send, Truck, DollarSign, Users, Route, Zap, Lightbulb } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const quickActions = [
  { icon: <Truck size={14} />, label: 'Fleet Status', prompt: 'Give me a summary of the current fleet status and any trucks that need attention.' },
  { icon: <Route size={14} />, label: 'Active Trips', prompt: 'What are all the active trips right now and their current status?' },
  { icon: <DollarSign size={14} />, label: 'Revenue Report', prompt: 'Show me the revenue performance this month compared to budget.' },
  { icon: <Users size={14} />, label: 'Driver HOS', prompt: 'Which drivers are running low on Hours of Service and need rest soon?' },
  { icon: <Zap size={14} />, label: 'Border Delays', prompt: 'Are there any border crossing delays or issues right now?' },
  { icon: <Lightbulb size={14} />, label: 'Opportunities', prompt: 'What are the top upsell opportunities with current clients?' },
];

const demoResponses: Record<string, string> = {
  'fleet': `**Fleet Status Summary:**

- **8 trucks** in the fleet, **4 currently in transit**
- **NEO-101** (Dry Van) — In transit, San Antonio TX, 105 km/h, 62% fuel
- **NEO-102** (Reefer) — Loading at Monterrey, NL, -18°C zone active
- **NEO-103** (Flatbed) — At border, Laredo TX, 180 min wait (oversize inspection)
- **NEO-104** (Hazmat) — In transit, Chicago IL, heading to Calgary
- **NEO-106** (Tanker) — Fuel stop at El Paso, only 12% fuel ⚠️
- **NEO-107** (Dry Van) — In transit, Toronto ON, heading to Brampton

**Attention needed:**
- ⚠️ NEO-106 critically low fuel (12%)
- ⚠️ NEO-103 experiencing extended border wait (3 hours)
- NEO-106 SCT permit expiring in 47 days`,

  'trips': `**Active Trips (5 total):**

1. **NEO-2026-0247** — Monterrey → San Antonio | 76% complete | $1,631 revenue
   Status: In Progress, ETA 4:30 PM today

2. **NEO-2026-0249** — Monterrey → Chicago | 26% complete | $10,730 revenue
   Status: At Border (Laredo), 3-hour inspection delay, oversize load

3. **NEO-2026-0250** — Detroit → Calgary | 54% complete | $22,100 revenue
   Status: In Progress, hazmat Class 3, FAST lane cleared

4. **NEO-2026-0252** — Ciudad Juarez → Phoenix | 21% complete | $2,520 revenue
   Status: In Progress, tanker transport, approaching El Paso border

5. **NEO-2026-0253** — Cincinnati → Brampton | 76% complete | $2,142 revenue
   Status: In Progress, ahead of schedule, ETA 3:30 PM

**Total active revenue:** $39,123`,

  'revenue': `**February 2026 Revenue Performance:**

- **Revenue MTD:** $285,400 (vs $280,000 budget = **+$5,400 favorable**)
- **Gross Margin:** 46.5% (target 44.3%)
- **EBITDA:** $117,430

**Revenue by Corridor:**
- MX → US: $185,400 (65%) — strong demand from nearshoring
- US → CA: $64,200 (23%) — steady growth
- US → MX: $22,800 (8%) — emerging
- CA → US: $13,000 (5%) — new market

**Top clients this month:** CEMEX ($85K), Driscoll's ($62K), Samsung ($55K)

**Outlook:** On track to exceed monthly target. Q1 is trending 8% above plan.`,

  'driver': `**HOS Alert Summary:**

⚠️ **Ahmed Hassan (DRV-004)** — 30-min break required NOW
- Driving hours remaining: 5.0h
- Duty hours remaining: 7.0h
- Currently: Driving (since 5:00 AM)
- Location: Near Sudbury, ON heading to Calgary

⚠️ **Carlos Martinez (DRV-001)** — Monitor closely
- Driving hours remaining: 6.5h
- Duty hours remaining: 9.0h
- Estimated trip completion needs ~2.5h more driving

✅ All other drivers have adequate HOS remaining.

**Driver with violation:** James Wilson (1 violation on record)`,

  'border': `**Border Crossing Status:**

🔴 **Laredo-Nuevo Laredo (NEO-2026-0249):**
- Status: In Progress — inspection required (oversize load)
- Current wait: **180 minutes** (3 hours)
- Broker: Agencia Aduanal del Norte
- Issue: Oversize permits being verified

🟢 **Detroit-Windsor (NEO-2026-0250):**
- Status: Cleared — 45 min wait
- FAST lane used for hazmat shipment
- Broker: Livingston International

🟢 **Buffalo-Fort Erie (NEO-2026-0253):**
- Status: Cleared — only 20 min wait
- FAST lane approved

⏳ **El Paso-Juarez (NEO-2026-0252):**
- Status: Pending — approaching border
- Inspection likely required (tanker)

**Average border wait today:** 82 minutes`,

  'opportunities': `**Top Upsell & Expansion Opportunities:**

1. **BASF North America** — +$38K/mo potential
   Add: Reefer + Hazmat Warehousing + Customs Brokerage
   Health Score: 91 | Stage: Adoption
   Next: Propose hazmat warehousing solution

2. **Cervecería Modelo** — +$36.5K/mo potential
   Add: Reefer + Customs Brokerage + Warehousing
   Health Score: 95 | Stage: Expansion
   Next: Propose bundled logistics + customs rate

3. **CEMEX** — +$35K/mo potential
   Add: Intermodal + Customs Brokerage
   Health Score: 88 | Stage: Expansion
   Next: Present intermodal cost comparison

4. **Samsung Electronics** — +$35K/mo potential
   Add: Small Package + Last Mile + Expedited
   Health Score: 89 | Stage: Expansion
   Next: Demo last-mile tracking platform

**Total expansion opportunity:** $203.5K/mo additional revenue`,
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('fleet') || lower.includes('truck')) return demoResponses['fleet'];
  if (lower.includes('trip') || lower.includes('shipment') || lower.includes('active')) return demoResponses['trips'];
  if (lower.includes('revenue') || lower.includes('sales') || lower.includes('budget') || lower.includes('money')) return demoResponses['revenue'];
  if (lower.includes('driver') || lower.includes('hos') || lower.includes('rest') || lower.includes('hours')) return demoResponses['driver'];
  if (lower.includes('border') || lower.includes('crossing') || lower.includes('delay') || lower.includes('customs')) return demoResponses['border'];
  if (lower.includes('opportunity') || lower.includes('upsell') || lower.includes('expansion') || lower.includes('client')) return demoResponses['opportunities'];

  return `I can help you with logistics operations across the Mexico-USA-Canada corridor. Try asking me about:

- **Fleet status** — Current truck locations and conditions
- **Active trips** — Shipment tracking and ETAs
- **Revenue performance** — Monthly financials vs budget
- **Driver HOS** — Hours of Service compliance alerts
- **Border crossings** — Delays, wait times, and customs issues
- **Client opportunities** — Expansion and upsell potential

*This is a demo AI assistant. In production, this would connect to your live data and use natural language processing for real-time operational insights.*`;
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1', role: 'assistant', timestamp: new Date(),
      content: `Welcome to the Neovation Logistics AI Assistant! I can help you with:

- **Fleet tracking** and truck status
- **Trip management** and route optimization
- **Driver HOS** compliance monitoring
- **Revenue analysis** and financial insights
- **Border crossing** updates and delays
- **Client opportunities** and CRM insights

How can I help you today?`,
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text.trim(), timestamp: new Date() };
    const response = getResponse(text);
    const botMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: response, timestamp: new Date() };

    setMessages(prev => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">AI Logistics Assistant</h1>
        <p className="text-sm text-gray-400 mt-1">Ask questions about your fleet, trips, revenue, compliance, and operations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Chat Area */}
        <div className="lg:col-span-3">
          <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl flex flex-col" style={{ height: '600px' }}>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`p-2 rounded-lg shrink-0 ${msg.role === 'assistant' ? 'bg-blue-500/10' : 'bg-purple-500/10'}`}>
                    {msg.role === 'assistant' ? <Bot size={16} className="text-blue-400" /> : <Users size={16} className="text-purple-400" />}
                  </div>
                  <div className={`max-w-[80%] rounded-xl px-4 py-3 ${msg.role === 'user' ? 'bg-blue-500/20 text-white' : 'bg-[#111827] border border-[#2a3654] text-gray-300'}`}>
                    <div className="text-[12px] leading-relaxed whitespace-pre-wrap">
                      {msg.content.split(/(\*\*.*?\*\*)/g).map((part, i) => {
                        if (part.startsWith('**') && part.endsWith('**')) {
                          return <strong key={i} className="text-white">{part.slice(2, -2)}</strong>;
                        }
                        if (part.startsWith('*') && part.endsWith('*')) {
                          return <em key={i} className="text-gray-400">{part.slice(1, -1)}</em>;
                        }
                        return part;
                      })}
                    </div>
                    <p className="text-[9px] text-gray-500 mt-1">{msg.timestamp.toLocaleTimeString()}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-[#2a3654] p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                  placeholder="Ask about fleet, trips, revenue, drivers, borders, clients..."
                  className="flex-1 bg-[#111827] border border-[#2a3654] rounded-lg px-4 py-2.5 text-[12px] text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                />
                <button onClick={() => sendMessage(input)} className="px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2 text-[12px] font-medium">
                  <Send size={14} /> Send
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <Card title="Quick Actions" subtitle="Common queries">
            <div className="space-y-2">
              {quickActions.map(action => (
                <button
                  key={action.label}
                  onClick={() => sendMessage(action.prompt)}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#111827] border border-[#2a3654] text-[12px] text-gray-300 hover:bg-[#1f2a42] hover:text-white transition-colors text-left"
                >
                  <span className="text-blue-400 shrink-0">{action.icon}</span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </Card>

          <div className="mt-4">
            <Card title="AI Capabilities">
              <div className="space-y-2 text-[11px] text-gray-400">
                <p>This AI assistant provides real-time insights into your logistics operations:</p>
                <ul className="space-y-1 ml-3">
                  <li>• Fleet tracking & status alerts</li>
                  <li>• Trip progress & ETA updates</li>
                  <li>• HOS compliance monitoring</li>
                  <li>• Revenue & cost analysis</li>
                  <li>• Border crossing intelligence</li>
                  <li>• CRM & opportunity insights</li>
                  <li>• Route optimization suggestions</li>
                  <li>• Predictive maintenance alerts</li>
                </ul>
                <p className="text-[10px] text-gray-500 mt-3 border-t border-[#2a3654] pt-2">
                  Demo mode — In production, connects to live GPS, ELD, TMS, and financial data.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
