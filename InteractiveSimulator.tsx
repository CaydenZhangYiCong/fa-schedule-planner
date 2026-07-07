/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, Bot, User, Check, Table, Sparkles, 
  RefreshCw, CheckCircle2, MessageSquare, AlertCircle, Play
} from 'lucide-react';
import { Task, ChatMessage } from '../types';

const INITIAL_TASKS: Task[] = [
  {
    id: "TASK-102",
    name: "Cayden",
    classGroup: "E65C",
    module: "C240 SQL",
    urgency: "High",
    type: "Academic",
    dueDate: "Tomorrow",
    description: "C240 SQL Lab assignment"
  },
  {
    id: "TASK-103",
    name: "Cayden",
    classGroup: "E65C",
    module: "Tennis",
    urgency: "High",
    type: "Sports",
    dueDate: "Friday",
    description: "Pro Circuit Tennis Training"
  },
  {
    id: "TASK-104",
    name: "Marcus",
    classGroup: "E65C",
    module: "C210 Java",
    urgency: "Medium",
    type: "Academic",
    dueDate: "In 3 Days",
    description: "Java Programming Lab 3"
  }
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "bot",
    text: "👋 Welcome to the AI Schedule Planner! Hit one of the prompt templates below or type a natural schedule update to see me parse it live into the central Google Sheets matrix.",
    timestamp: new Date(Date.now() - 30000)
  }
];

export default function InteractiveSimulator() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [botStatusMessage, setBotStatusMessage] = useState<string | null>(null);
  const [newlyAddedId, setNewlyAddedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'chat' | 'sheet'>('chat');

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsgId = `msg-user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsBotTyping(true);
    setBotStatusMessage('⚡ AI analyzing natural language NLP structure...');

    // Trigger processing lifecycle
    setTimeout(() => {
      setBotStatusMessage('📦 Syncing parsed entities to centralized Google Sheets matrix...');
      
      setTimeout(() => {
        processInputAndReply(text);
      }, 1500);
    }, 1200);
  };

  const processInputAndReply = (text: string) => {
    const lowerText = text.toLowerCase();
    
    // Command type check
    const isQueryCommand = lowerText.includes('list') || 
                           lowerText.includes('what due') || 
                           lowerText.includes('what work') || 
                           lowerText.includes('assignments left') || 
                           lowerText.includes('how many');

    if (isQueryCommand) {
      // Return a dynamic summary
      let filtered = tasks;
      let replyText = '';
      
      if (lowerText.includes('c240')) {
        filtered = tasks.filter(t => t.module.toLowerCase().includes('c240'));
        if (filtered.length > 0) {
          replyText = `📊 **Outstanding C240 Assignments:**\n\n` + 
            filtered.map((t, idx) => `${idx + 1}. **${t.description}** [${t.urgency} Urgency] - Due ${t.dueDate}`).join('\n') +
            `\n\nKeep focused, Cayden! You still have these academic deliverables under control.`;
        } else {
          replyText = `✅ No outstanding assignments found for **C240** in the Google Sheets database!`;
        }
      } else {
        replyText = `📋 **Current Integrated Schedule Overview for Cayden (Class E65C):**\n\n` +
          tasks.map(t => {
            const icon = t.type === 'Sports' ? '🎾' : '📚';
            const urgencyBadge = t.urgency === 'High' ? '🔴 [HIGH]' : '🟡 [MED]';
            return `${icon} **${t.module}**: ${t.description} (${urgencyBadge})\n   ↳ Due: *${t.dueDate}*`;
          }).join('\n\n') +
          `\n\n🔋 *Maintain physical performance. Ensure a minimum of 7-8 hours sleep tonight.*`;
      }

      const botMsg: ChatMessage = {
        id: `msg-bot-${Date.now()}`,
        sender: 'bot',
        text: replyText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
      setIsBotTyping(false);
      setBotStatusMessage(null);
    } else {
      // Log new task parse
      // Attempt generic extraction, fallback to Cayden values
      let urgency: 'High' | 'Medium' | 'Low' = 'Medium';
      if (lowerText.includes('high') || lowerText.includes('critical') || lowerText.includes('sql')) {
        urgency = 'High';
      } else if (lowerText.includes('low') || lowerText.includes('chill')) {
        urgency = 'Low';
      }

      let type: 'Academic' | 'Sports' | 'Personal' = 'Academic';
      if (lowerText.includes('tennis') || lowerText.includes('training') || lowerText.includes('sports') || lowerText.includes('workout')) {
        type = 'Sports';
      } else if (lowerText.includes('sleep') || lowerText.includes('chill') || lowerText.includes('hangout')) {
        type = 'Personal';
      }

      let classGroup = 'E65C';
      const classMatch = text.match(/class\s+([A-Za-z0-9]+)/i);
      if (classMatch) {
        classGroup = classMatch[1].toUpperCase();
      }

      let studentName = 'Cayden';
      const nameMatch = text.match(/I am\s+([A-Za-z]+)/i) || text.match(/name is\s+([A-Za-z]+)/i);
      if (nameMatch) {
        studentName = nameMatch[1];
      }

      let moduleName = 'General';
      if (lowerText.includes('c240') || lowerText.includes('sql')) {
        moduleName = 'C240 SQL';
      } else if (lowerText.includes('tennis') || lowerText.includes('court') || lowerText.includes('training')) {
        moduleName = 'Tennis';
      } else if (lowerText.includes('c210') || lowerText.includes('java')) {
        moduleName = 'C210 Java';
      } else if (lowerText.includes('c228')) {
        moduleName = 'C228 Web';
      }

      let dueDate = 'Tomorrow';
      if (lowerText.includes('tomorrow')) {
        dueDate = 'Tomorrow';
      } else if (lowerText.includes('friday')) {
        dueDate = 'This Friday';
      } else if (lowerText.includes('monday')) {
        dueDate = 'Next Monday';
      } else {
        const dueMatch = text.match(/due\s+([A-Za-z0-9 ]+)/i);
        if (dueMatch) dueDate = dueMatch[1];
      }

      let description = 'New scheduled task';
      if (lowerText.includes('sql lab') || lowerText.includes('sql')) {
        description = 'C240 SQL Lab assignment';
      } else if (lowerText.includes('tennis training')) {
        description = 'Pro Circuit Tennis Training';
      } else {
        // extract something
        description = text.split('.')[0].replace(/log a/i, '').replace(/high urgency/i, '').trim();
        if (description.length > 50) description = description.substring(0, 47) + '...';
      }

      const newTaskId = `TASK-${Math.floor(100 + Math.random() * 900)}`;
      const newTask: Task = {
        id: newTaskId,
        name: studentName,
        classGroup,
        module: moduleName,
        urgency,
        type,
        dueDate,
        description
      };

      setTasks(prev => [newTask, ...prev]);
      setNewlyAddedId(newTaskId);

      // Bot reply
      const botReply = `✅ **Task Parsed & Synced Successfully!**\n\n👤 **Name:** ${studentName}\n🏫 **Class:** ${classGroup}\n📚 **Module:** ${moduleName}\n🚨 **Urgency:** ${urgency}\n📅 **Due Date:** ${dueDate}\n\nI have successfully recorded this into row **#${tasks.length + 15}** of your centralized Google Sheet matrix. Your athlete-student score remains balanced! 🎾🏋️‍♂️`;

      const botMsg: ChatMessage = {
        id: `msg-bot-${Date.now()}`,
        sender: 'bot',
        text: botReply,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      setIsBotTyping(false);
      setBotStatusMessage(null);

      // Remove row flash highlight after 4 seconds
      setTimeout(() => {
        setNewlyAddedId(null);
      }, 4000);
    }
  };

  const handleQuickTemplate = (template: string) => {
    handleSendMessage(template);
  };

  const resetSimulator = () => {
    setTasks(INITIAL_TASKS);
    setMessages(INITIAL_MESSAGES);
    setInputText('');
    setIsBotTyping(false);
    setBotStatusMessage(null);
    setNewlyAddedId(null);
  };

  return (
    <div id="interactive-demo" className="relative w-full max-w-6xl mx-auto px-4 py-16 scroll-mt-24">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-900/40 border border-blue-500/30 text-blue-400 text-xs font-mono font-semibold tracking-wide uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" /> Live Sandbox Simulation
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
          Test Drive the AI Interface
        </h2>
        <p className="mt-3 text-neutral-400 max-w-2xl mx-auto text-sm md:text-base font-sans">
          See the scheduling magic live. Click any of the pre-composed statements below or type your own routine to watch the NLP engine extract, classify, and sync data instantly.
        </p>
      </div>

      {/* Quick templates wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
        <button
          onClick={() => handleQuickTemplate("Log a High urgency C240 SQL Lab assignment due tomorrow. I am Cayden from class E65C.")}
          className="flex flex-col items-start p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-blue-500/50 hover:bg-neutral-900 transition-all text-left group"
        >
          <div className="flex items-center gap-2 text-xs font-mono text-blue-400 font-semibold mb-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            High Urgency Academic
          </div>
          <p className="text-xs text-neutral-300 italic line-clamp-2">
            "Log a High urgency C240 SQL Lab assignment due tomorrow. I am Cayden from class E65C."
          </p>
          <div className="mt-3 flex items-center gap-1 text-xs text-blue-500 font-medium group-hover:text-blue-400">
            <Play className="w-3 h-3 fill-current" /> Run Template
          </div>
        </button>

        <button
          onClick={() => handleQuickTemplate("Log a High urgency Pro Circuit Tennis Training session due Friday. I am Cayden from class E65C.")}
          className="flex flex-col items-start p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-blue-500/50 hover:bg-neutral-900 transition-all text-left group"
        >
          <div className="flex items-center gap-2 text-xs font-mono text-blue-400 font-semibold mb-2">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Sports Performance Commitment
          </div>
          <p className="text-xs text-neutral-300 italic line-clamp-2">
            "Log a High urgency Pro Circuit Tennis Training session due Friday. I am Cayden from class E65C."
          </p>
          <div className="mt-3 flex items-center gap-1 text-xs text-blue-500 font-medium group-hover:text-blue-400">
            <Play className="w-3 h-3 fill-current" /> Run Template
          </div>
        </button>

        <button
          onClick={() => handleQuickTemplate("List my outstanding tasks for Cayden.")}
          className="flex flex-col items-start p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 hover:border-blue-500/50 hover:bg-neutral-900 transition-all text-left group"
        >
          <div className="flex items-center gap-2 text-xs font-mono text-blue-400 font-semibold mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Natural Language Query
          </div>
          <p className="text-xs text-neutral-300 italic line-clamp-2">
            "List my outstanding tasks for Cayden."
          </p>
          <div className="mt-3 flex items-center gap-1 text-xs text-blue-500 font-medium group-hover:text-blue-400">
            <Play className="w-3 h-3 fill-current" /> Run Template
          </div>
        </button>
      </div>

      {/* Tabs for mobile layout toggle */}
      <div className="flex md:hidden bg-neutral-900 p-1.5 rounded-lg mb-4 border border-neutral-800">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-2 text-xs font-display font-semibold rounded-md transition-all ${activeTab === 'chat' ? 'bg-blue-600 text-white shadow-lg' : 'text-neutral-400'}`}
        >
          📱 Chat Interface (Telegram Bot)
        </button>
        <button
          onClick={() => setActiveTab('sheet')}
          className={`flex-1 py-2 text-xs font-display font-semibold rounded-md transition-all ${activeTab === 'sheet' ? 'bg-blue-600 text-white shadow-lg' : 'text-neutral-400'}`}
        >
          📊 Sheets Matrix (Central DB)
        </button>
      </div>

      {/* Main split dashboard mockup */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-neutral-900/30 border border-neutral-800/80 rounded-2xl p-4 md:p-6 backdrop-blur-sm shadow-2xl relative overflow-hidden">
        {/* Absolute header row for controls */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-600" />
        
        {/* Left Side: Mock Telegram Chatbot (5 Cols on Large Screen) */}
        <div className={`md:col-span-5 flex flex-col h-[520px] bg-neutral-950 rounded-xl border border-neutral-800 overflow-hidden shadow-inner ${activeTab === 'chat' ? 'block' : 'hidden md:flex'}`}>
          {/* Bot Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-neutral-900 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-neutral-950 rounded-full" />
              </div>
              <div>
                <div className="text-xs font-mono text-neutral-400 font-semibold tracking-wider">CZYC AI BOT</div>
                <div className="text-[10px] text-emerald-400 font-mono font-medium">● ACTIVE INTEGRATION</div>
              </div>
            </div>
            <button 
              onClick={resetSimulator}
              className="px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-700 border border-neutral-700/60 text-[10px] text-neutral-400 font-mono flex items-center gap-1 transition-all"
              title="Reset Sandbox"
            >
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Chat Bubble Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 font-sans text-sm scrollbar-thin">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-neutral-800 text-neutral-300' : 'bg-blue-600/20 text-blue-400 border border-blue-500/20'}`}>
                  {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                {/* Bubble content */}
                <div className={`p-3 rounded-xl leading-relaxed whitespace-pre-wrap ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-neutral-900 border border-neutral-800 text-neutral-100 rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Simulated Bot Typing Activity */}
            {isBotTyping && (
              <div className="flex gap-2 max-w-[85%] mr-auto">
                <div className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/20 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-neutral-900 border border-neutral-800 p-3 rounded-xl rounded-tl-none text-neutral-400 flex flex-col gap-1">
                  <div className="flex gap-1 items-center">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  {botStatusMessage && (
                    <div className="text-[10px] font-mono text-blue-400 mt-1 animate-pulse">
                      {botStatusMessage}
                    </div>
                  )}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat input box */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="p-3 bg-neutral-900 border-t border-neutral-800 flex items-center gap-2"
          >
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. Log high urgency SQL quiz next Friday..."
              className="flex-1 bg-neutral-950 text-neutral-100 placeholder-neutral-500 border border-neutral-800 focus:border-blue-500 focus:outline-none rounded-lg px-3 py-2 text-xs font-sans transition-all"
            />
            <button 
              type="submit"
              disabled={!inputText.trim() || isBotTyping}
              className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-800 disabled:text-neutral-600 text-white font-semibold transition-all shadow-md shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Right Side: Mock Centralized Google Sheets Matrix Dashboard (7 Cols) */}
        <div className={`md:col-span-7 flex flex-col h-[520px] bg-neutral-950 rounded-xl border border-neutral-800 overflow-hidden shadow-inner ${activeTab === 'sheet' ? 'block' : 'hidden md:flex'}`}>
          {/* Sheet Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-emerald-950/20 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-emerald-600/20 rounded-md border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Table className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-mono font-bold text-neutral-300">czyc_central_matrix.xlsx</h3>
                <p className="text-[10px] text-neutral-500 font-mono">Live Google Sheets Syncing Active</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              CONNECTED
            </div>
          </div>

          {/* Table Area */}
          <div className="flex-1 overflow-auto scrollbar-thin">
            <table className="w-full text-left border-collapse text-xs font-mono text-neutral-300">
              <thead>
                <tr className="bg-neutral-900/80 border-b border-neutral-800 text-neutral-400 uppercase tracking-wider text-[10px] sticky top-0 z-10">
                  <th className="py-2.5 px-3">ID</th>
                  <th className="py-2.5 px-3">Student</th>
                  <th className="py-2.5 px-3">Class</th>
                  <th className="py-2.5 px-3">Module</th>
                  <th className="py-2.5 px-3">Urgency</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Due Date</th>
                  <th className="py-2.5 px-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                <AnimatePresence initial={false}>
                  {tasks.map((task) => {
                    const isNew = task.id === newlyAddedId;
                    return (
                      <motion.tr
                        key={task.id}
                        initial={isNew ? { backgroundColor: 'rgba(59, 130, 246, 0.4)', opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
                        animate={isNew ? { backgroundColor: 'rgba(59, 130, 246, 0.05)', opacity: 1, y: 0 } : { backgroundColor: 'rgba(0,0,0,0)', opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className={`hover:bg-neutral-900/40 transition-colors ${isNew ? 'border-l-2 border-l-blue-500' : ''}`}
                      >
                        <td className="py-3 px-3 font-bold text-neutral-400 text-[11px] whitespace-nowrap">
                          {task.id}
                        </td>
                        <td className="py-3 px-3 font-semibold text-neutral-200 whitespace-nowrap">
                          {task.name}
                        </td>
                        <td className="py-3 px-3 text-neutral-400 whitespace-nowrap">
                          {task.classGroup}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                            task.module.toLowerCase().includes('tennis') 
                              ? 'bg-blue-950 border border-blue-800 text-blue-300' 
                              : 'bg-indigo-950 border border-indigo-800 text-indigo-300'
                          }`}>
                            {task.module}
                          </span>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            task.urgency === 'High' 
                              ? 'bg-red-950/60 text-red-400 border border-red-900/60' 
                              : task.urgency === 'Medium'
                                ? 'bg-amber-950/60 text-amber-400 border border-amber-900/60'
                                : 'bg-neutral-800 text-neutral-400 border border-neutral-700'
                          }`}>
                            {task.urgency}
                          </span>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap text-[10px] text-neutral-400">
                          {task.type}
                        </td>
                        <td className="py-3 px-3 text-cyan-400 font-semibold whitespace-nowrap">
                          {task.dueDate}
                        </td>
                        <td className="py-3 px-3 text-neutral-300 max-w-[200px] truncate" title={task.description}>
                          {task.description}
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Database Info footer */}
          <div className="bg-neutral-900/80 px-4 py-3 border-t border-neutral-800 text-[11px] text-neutral-400 font-mono flex items-center justify-between">
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Rows populated: {tasks.length} total entries</span>
            </div>
            <div className="text-neutral-500">
              Last update: Just now
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
