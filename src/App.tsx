import React, { useState, useMemo } from 'react';
import { 
  Network, 
  Map as MapIcon, 
  Play, 
  Info, 
  ArrowRight, 
  Search, 
  Cpu, 
  Zap, 
  Trash2,
  Plus,
  Compass,
  AlertCircle,
  GitBranch,
  Database,
  Terminal,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Edge, ComparisonResults } from './types';
import { compareAlgorithms } from './services/navigationService';
import GraphVisualizer from './components/GraphVisualizer';

const App = () => {
  const [edges, setEdges] = useState<Edge[]>([]);
  const [newEdgeU, setNewEdgeU] = useState('');
  const [newEdgeV, setNewEdgeV] = useState('');
  const [startNode, setStartNode] = useState('');
  const [goalNode, setGoalNode] = useState('');
  const [results, setResults] = useState<ComparisonResults | null>(null);
  const [error, setError] = useState('');

  const graphNodes = useMemo(() => {
    const nodes = new Set<string>();
    edges.forEach(e => {
      nodes.add(e.u);
      nodes.add(e.v);
    });
    return Array.from(nodes).sort();
  }, [edges]);

  const handleAddEdge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEdgeU || !newEdgeV) {
      setError('Both nodes must be specified.');
      return;
    }
    if (newEdgeU === newEdgeV) {
      setError('A node cannot have an edge to itself.');
      return;
    }
    
    // Check for duplicates
    const exists = edges.some(e => 
      (e.u === newEdgeU && e.v === newEdgeV) || 
      (e.u === newEdgeV && e.v === newEdgeU)
    );
    
    if (exists) {
      setError('Edge already exists.');
      return;
    }

    setEdges([...edges, { u: newEdgeU.toUpperCase(), v: newEdgeV.toUpperCase() }]);
    setNewEdgeU('');
    setNewEdgeV('');
    setError('');
  };

  const removeEdge = (index: number) => {
    setEdges(edges.filter((_, i) => i !== index));
    setResults(null);
  };

  const handleRunSearch = () => {
    if (!startNode || !goalNode) {
      setError('Please select start and goal nodes.');
      return;
    }
    if (!graphNodes.includes(startNode) || !graphNodes.includes(goalNode)) {
      setError('Selected nodes must exist in the graph.');
      return;
    }
    
    const res = compareAlgorithms(edges, startNode, goalNode);
    setResults(res);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F3] text-[#1A1A1A] font-sans selection:bg-[#E0FF00]">
      {/* Header */}
      <header className="border-b border-[#D1D1D1] bg-white px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1A1A1A] flex items-center justify-center rounded-sm">
            <Compass className="text-[#E0FF00] w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight uppercase">Smart Nav v1.0</h1>
            <p className="text-[10px] text-[#8E8E8E] font-mono tracking-widest uppercase">Autonomous Graph Exploration System</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-6 text-[11px] font-mono uppercase tracking-wider text-[#8E8E8E]">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#34D399]" /> Status: Operational
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Input & Graph Management */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Edge Builder */}
          <section className="bg-white border border-[#D1D1D1] shadow-sm rounded-sm overflow-hidden">
            <div className="bg-[#1A1A1A] px-4 py-2 flex items-center justify-between">
              <h2 className="text-white text-[11px] font-mono uppercase tracking-widest">Graph Schema Builder</h2>
              <Network className="text-[#E0FF00] w-4 h-4" />
            </div>
            
            <div className="p-6 space-y-6">
              <form onSubmit={handleAddEdge} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-[#8E8E8E]">Node Alpha</label>
                    <input 
                      type="text" 
                      value={newEdgeU}
                      onChange={(e) => setNewEdgeU(e.target.value)}
                      placeholder="e.g. A"
                      className="w-full border border-[#D1D1D1] px-3 py-2 rounded-sm focus:outline-none focus:border-[#1A1A1A] text-sm uppercase"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold text-[#8E8E8E]">Node Beta</label>
                    <input 
                      type="text" 
                      value={newEdgeV}
                      onChange={(e) => setNewEdgeV(e.target.value)}
                      placeholder="e.g. B"
                      className="w-full border border-[#D1D1D1] px-3 py-2 rounded-sm focus:outline-none focus:border-[#1A1A1A] text-sm uppercase"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#1A1A1A] text-white py-2 rounded-sm text-sm font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors"
                >
                  <Plus className="w-4 h-4 text-[#E0FF00]" /> Add Connection
                </button>
              </form>

              {error && (
                <div className="bg-red-50 border border-red-100 text-red-600 text-xs p-3 rounded-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase font-bold text-[#8E8E8E]">Topology Map ({edges.length} edges)</p>
                  <button 
                    onClick={() => { setEdges([]); setResults(null); }}
                    className="text-[10px] uppercase font-bold text-red-500 hover:underline"
                  >
                    Clear All
                  </button>
                </div>
                <div className="border border-[#EBEBEB] rounded-sm overflow-hidden bg-[#F9F9F9]">
                  {edges.length === 0 ? (
                    <div className="h-[250px] flex items-center justify-center text-[#8E8E8E] text-xs italic p-4 text-center">
                      Define edges to generate topology visualization.
                    </div>
                  ) : (
                    <GraphVisualizer 
                      edges={edges} 
                      nodes={graphNodes} 
                      height={250}
                      startNode={startNode}
                      goalNode={goalNode}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Navigation Controls */}
          <section className="bg-white border border-[#D1D1D1] shadow-sm rounded-sm p-6 space-y-6">
            <h2 className="text-[11px] font-mono uppercase tracking-widest font-bold border-b border-[#EBEBEB] pb-2">Mission Configuration</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-[#8E8E8E]">Start Node</label>
                <select 
                  value={startNode}
                  onChange={(e) => setStartNode(e.target.value)}
                  className="w-full border border-[#D1D1D1] px-3 py-2 rounded-sm text-sm"
                >
                  <option value="">Select...</option>
                  {graphNodes.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-[#8E8E8E]">Goal Node</label>
                <select 
                  value={goalNode}
                  onChange={(e) => setGoalNode(e.target.value)}
                  className="w-full border border-[#D1D1D1] px-3 py-2 rounded-sm text-sm"
                >
                  <option value="">Select...</option>
                  {graphNodes.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>

            <button 
              onClick={handleRunSearch}
              className="w-full bg-[#E0FF00] text-[#1A1A1A] py-3 rounded-sm text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#d4f000] shadow-[4px_4px_0px_#1A1A1A] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            >
              <Play className="fill-[#1A1A1A] w-4 h-4" /> Execute Exploration
            </button>
          </section>
        </div>

        {/* Right Column: Visualization & Results */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Main Display Area */}
          <section className="bg-white border border-[#D1D1D1] rounded-sm p-8 min-h-[600px] flex flex-col space-y-6">
            <div className="flex items-center justify-between border-b border-[#EBEBEB] pb-4">
              <div className="flex items-center gap-3">
                <Network className="text-[#1A1A1A] w-6 h-6" />
                <h2 className="text-xl font-black uppercase tracking-tighter italic">Live Topology Workspace</h2>
              </div>
              <div className="flex gap-4 text-[10px] uppercase font-bold text-[#8E8E8E]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#34D399]"/> Start Node</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#FB923C]"/> Goal Node</span>
              </div>
            </div>

            <div className="flex-grow min-h-[400px] bg-[#F9F9F9] border border-[#EBEBEB] rounded-sm overflow-hidden relative">
              {edges.length === 0 ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 space-y-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-[#EBEBEB]">
                    <Plus className="w-8 h-8 text-[#D1D1D1]" />
                  </div>
                  <p className="text-[#8E8E8E] text-sm max-w-xs italic">
                    The workspace is currently empty. Start adding nodes and edges in the left panel to build your diagram.
                  </p>
                </div>
              ) : (
                 <GraphVisualizer 
                   edges={edges} 
                   nodes={graphNodes} 
                   height={500}
                   startNode={startNode}
                   goalNode={goalNode}
                   algorithm={results ? 'bfs' : undefined}
                   path={results?.bfs?.path}
                 />
              )}
            </div>

            {results && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                {/* BFS Results */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border-l-4 border-l-[#34D399] border border-[#D1D1D1] shadow-sm rounded-sm p-6"
                >
                  <h3 className="text-sm font-black uppercase italic tracking-tighter mb-4">BFS Optimization</h3>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-[#8E8E8E]">Length</p>
                      <p className="text-3xl font-black font-mono">{results.bfs.length}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase font-bold text-[#8E8E8E]">Nodes Explored</p>
                      <p className="text-xl font-black font-mono text-[#34D399]">{results.bfs.explored}</p>
                    </div>
                  </div>
                </motion.div>

                {/* DFS Results */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border-l-4 border-l-[#FB923C] border border-[#D1D1D1] shadow-sm rounded-sm p-6"
                >
                  <h3 className="text-sm font-black uppercase italic tracking-tighter mb-4">DFS Exploration</h3>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-[#8E8E8E]">Length</p>
                      <p className="text-3xl font-black font-mono">{results.dfs.length}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase font-bold text-[#8E8E8E]">Nodes Explored</p>
                      <p className="text-xl font-black font-mono text-[#FB923C]">{results.dfs.explored}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </section>

          {results && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* Comparative Analysis */}
              <section className="bg-white border border-[#D1D1D1] rounded-sm overflow-hidden shadow-md">
                <div className="bg-[#1A1A1A] p-4 flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#E0FF00] flex items-center justify-center">
                    <Info className="w-4 h-4 text-[#1A1A1A]" />
                  </div>
                  <h2 className="text-white text-[11px] font-mono uppercase tracking-widest font-bold">Analytical Comparison Summary</h2>
                </div>
                
                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-tight">
                        <Zap className="w-4 h-4 text-[#E0FF00] fill-[#1A1A1A]" /> Navigation Logic
                      </h4>
                      <p className="text-sm text-[#555] leading-relaxed">
                        {results.bfs.length <= results.dfs.length ? (
                          <>
                            <strong className="text-[#1A1A1A]">BFS is optimal.</strong> It accurately identifies the shortest topological path through your custom diagram.
                          </>
                        ) : (
                          <>
                            <strong className="text-[#1A1A1A]">DFS found a non-optimal path.</strong> By following depth-first recursion, it bypassed more efficient connections.
                          </>
                        )}
                      </p>
                    </div>
                    <div className="space-y-4 border-l border-[#EBEBEB] pl-8">
                       <div className="inline-block px-2 py-1 bg-[#1A1A1A] text-[#E0FF00] text-[9px] font-bold uppercase tracking-widest rounded-sm mb-2">
                         Exploration Depth
                       </div>
                       <p className="text-sm font-bold leading-tight uppercase">
                         BFS vs DFS Ratio: {(results.bfs.explored / results.dfs.explored).toFixed(2)}x Intensity
                       </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      </main>

      {/* Footer Info */}
      <footer className="mt-12 border-t border-[#D1D1D1] bg-white p-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <p className="text-[10px] font-mono text-[#8E8E8E] uppercase tracking-widest">© 2026 Navigation Analytics Lab</p>
            <div className="w-1 h-1 rounded-full bg-[#D1D1D1]" />
            <p className="text-[10px] font-mono text-[#8E8E8E] uppercase tracking-widest">Build ID: AIS-NAV-PRJ-2024</p>
          </div>
          <div className="flex gap-4">
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 border border-[#1A1A1A] rounded-sm">Python Native Logic</span>
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-[#1A1A1A] text-[#E0FF00] rounded-sm">AI Engine Powered</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

