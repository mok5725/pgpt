
import React, { useEffect, useState } from 'react';
import { Sidebar } from './Sidebar';
import { ContentArea } from './ContentArea';
import { LandingPage } from './LandingPage';
import { RAW_CSV_DATA } from '../data';
import { parseCsv, buildTree } from '../utils';
import { DataNode } from '../types';
import { Sun, Moon } from 'lucide-react';

interface DashboardProps {
  isAdmin: boolean;
  setIsAdmin: (value: boolean) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const TOP_NAV_ITEMS = [
  { label: '사이트 바로가기', search: '사이트 바로가기', color: 'from-blue-600 to-indigo-600' },
  { label: '제미나이', search: '제미나이(Gemini)', color: 'from-sky-500 to-blue-500' },
  { label: '노트북LM', search: '노트북LM(NotebookLM)', color: 'from-purple-500 to-indigo-500' },
  { label: '오팔', search: '오팔(Opal)', color: 'from-emerald-500 to-teal-500' },
  { label: 'AI스튜디오', search: 'AI스튜디오(AI Studio)', color: 'from-orange-500 to-red-500' },
];

export const Dashboard: React.FC<DashboardProps> = ({ isAdmin, setIsAdmin, isDarkMode, toggleTheme }) => {
  const [selectedNode, setSelectedNode] = useState<DataNode | null>(null);
  const [treeData, setTreeData] = useState<DataNode[]>([]);

  // Initialize data
  useEffect(() => {
    const rows = parseCsv(RAW_CSV_DATA);
    setTreeData(buildTree(rows));
  }, []);

  const selectedNodeId = selectedNode?.id;

  const updateNode = (id: string, updates: Partial<DataNode>) => {
    const updateRecursive = (nodes: DataNode[]): DataNode[] => {
      return nodes.map(node => {
        if (node.id === id) {
          const updated = { ...node, ...updates };
          if (selectedNode?.id === id) {
            setSelectedNode(updated);
          }
          return updated;
        }
        if (node.children) {
          return { ...node, children: updateRecursive(node.children) };
        }
        return node;
      });
    };
    setTreeData(prev => updateRecursive(prev));
  };

  const handleSelect = (node: DataNode) => {
    setSelectedNode(node);
  };

  const handleBackToMenu = () => {
    setSelectedNode(null);
  };

  const handleNavClick = (searchName: string) => {
    const findNodeByName = (nodes: DataNode[], namePart: string): DataNode | null => {
      for (const node of nodes) {
        if (node.name === namePart) return node;
        if (node.children) {
          const found = findNodeByName(node.children, namePart);
          if (found) return found;
        }
      }
      return null;
    };

    const findNodeByPartialName = (nodes: DataNode[], namePart: string): DataNode | null => {
        for (const node of nodes) {
            if (node.name.includes(namePart)) return node;
            if (node.children) {
                const found = findNodeByPartialName(node.children, namePart);
                if (found) return found;
            }
        }
        return null;
    };

    let targetNode = findNodeByName(treeData, searchName);
    if (!targetNode) {
         // Fix: pass treeData as the first argument to findNodeByPartialName
         targetNode = findNodeByPartialName(treeData, searchName.split('(')[0]);
    }

    if (targetNode) {
      setSelectedNode(targetNode);
      
      // Auto-scroll sidebar logic
      setTimeout(() => {
        const sidebarElement = document.getElementById(`sidebar-item-${targetNode.id}`);
        if (sidebarElement) {
            sidebarElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  };

  return (
    <div className="flex h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-gray-100 overflow-hidden transition-colors duration-300">
      {/* Sidebar */}
      <div className={`flex-shrink-0 h-full z-40 w-full md:w-80 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 ${selectedNodeId ? 'hidden md:block' : 'block'}`}>
        <Sidebar 
          data={treeData} 
          onSelect={handleSelect} 
          selectedId={selectedNodeId} 
          onExit={handleBackToMenu} 
        />
      </div>

      {/* Main Content Area */}
      <main className={`flex-1 h-full overflow-hidden relative bg-white dark:bg-[#020617] flex flex-col transition-colors duration-300 ${selectedNodeId ? 'flex' : 'hidden md:flex'}`}>
        {/* Global Header */}
        <header className="flex-shrink-0 h-16 z-30 border-b border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-6 relative transition-colors duration-300">
            {/* Left: Branding */}
            <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] whitespace-nowrap">
              포스코인재창조원
            </h1>

            {/* Center: Navigation Buttons */}
            <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-2">
                {TOP_NAV_ITEMS.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => handleNavClick(item.search)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${item.color} shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-white/10`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
            
            {/* Mobile Nav */}
             <div className="lg:hidden flex items-center gap-2 overflow-x-auto scrollbar-hide ml-4 mr-4">
                {TOP_NAV_ITEMS.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => handleNavClick(item.search)}
                        className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${item.color} border border-white/10`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            {/* Right: Badge & Theme Toggle */}
            <div className="flex items-center gap-3">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-yellow-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300"
                title={isDarkMode ? "라이트 모드로 전환" : "다크 모드로 전환"}
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} className="text-slate-600" />}
              </button>
            </div>
        </header>

        <div className="flex-1 overflow-hidden relative">
            {selectedNodeId ? (
              <ContentArea 
                node={selectedNode} 
                isAdmin={isAdmin}
                onUpdateNode={updateNode}
                treeData={treeData}
                onBack={handleBackToMenu}
                // Fix: pass setSelectedNodeId as onSelectId to ContentArea
                onSelectNode={setSelectedNode}
              />
            ) : (
              <LandingPage />
            )}
        </div>
      </main>
    </div>
  );
};
