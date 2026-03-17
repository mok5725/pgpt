
import React, { useState } from 'react';
import { Folder, FileText, Globe, Sparkles, Book, Zap, Palette, Terminal, Lock, LogOut, X, BookOpen, ExternalLink, Command, Download } from 'lucide-react';
import { DataNode } from '../types';

import { NewMenu } from './NewMenu';

interface SidebarProps {
  data: DataNode[];
  onSelect: (node: DataNode) => void;
  selectedId?: string | null;
  onExit: () => void;
}

interface TreeNodeProps {
  node: DataNode;
  level: number;
  onSelect: (node: DataNode) => void;
  selectedId?: string | null;
  pathNames: string[];
}

const getGrandCategoryIcon = (name: string) => {
  if (name.includes('교안보기')) return BookOpen;
  if (name.includes('플로우')) return Sparkles;
  if (name.includes('여행계획세우기')) return Book;
  if (name.includes('프롬프트') || name.includes('AI 핵심기능') || name.includes('엔지니어링')) return Terminal;
  if (name.includes('전략')) return Zap;
  if (name.includes('에이전트')) return Command;
  if (name.includes('게임')) return Zap;
  if (name.includes('프로젝트')) return Palette;
  return Folder;
};

const TreeNode: React.FC<TreeNodeProps> = ({ node, level, onSelect, selectedId, pathNames }) => {
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = node.id === selectedId;
  const isSiteShortcuts = node.name === '사이트 바로가기';
  const isStepItem = /^[1-5]단계/.test(node.name);

  let Icon = hasChildren ? Folder : FileText;
  if (node.isUrl) Icon = Globe;
  if (isSiteShortcuts) Icon = Command;
  
  if (level === 0 && !isSiteShortcuts) {
    Icon = getGrandCategoryIcon(node.name);
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(node);
  };

  const handleExternalLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (node.prompt) {
      window.open(node.prompt.startsWith('http') ? node.prompt : `https://${node.prompt}`, '_blank');
    }
  };

  let textStyle = "text-slate-600 dark:text-slate-400 font-normal";
  if (level === 0) {
    textStyle = "text-blue-600 dark:text-blue-400 font-bold text-base tracking-wide";
  } else if (level === 1) {
    if (isStepItem) {
      textStyle = "text-slate-700 dark:text-white font-semibold text-sm";
    } else {
      textStyle = "text-emerald-600 dark:text-emerald-400 font-semibold text-sm";
    }
  } else {
    // Level 2 style updated to white for better visibility as requested
    textStyle = "text-slate-700 dark:text-white font-normal text-sm";
  }

  if (isSelected && !isSiteShortcuts) {
    textStyle += " text-blue-900 dark:text-white font-bold";
  } else if (isSelected && isSiteShortcuts) {
    textStyle = "text-white font-bold tracking-wide";
  } else if (isSiteShortcuts) {
    textStyle = "text-white font-bold tracking-wide";
  }

  const showChildren = hasChildren && !isSiteShortcuts;

  const containerClasses = isSiteShortcuts 
    ? `mx-3 my-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 shadow-lg shadow-purple-900/30 border border-white/10 hover:shadow-purple-500/30 hover:scale-[1.02] transition-all duration-300 group cursor-pointer`
    : `flex items-center justify-between py-3 md:py-2 pl-3 pr-2 cursor-pointer transition-colors duration-200 border-l-2 ${isSelected ? 'bg-blue-100 dark:bg-blue-900/40 border-blue-500 dark:border-blue-400' : 'border-transparent hover:bg-slate-200 dark:hover:bg-slate-800'}`;

  return (
    <div className="select-none">
      <div 
        id={`sidebar-item-${node.id}`}
        onClick={handleClick}
        className={containerClasses}
        style={!isSiteShortcuts ? { paddingLeft: `${level * 16 + 12}px` } : undefined}
      >
        <div className={`flex items-center gap-2 overflow-hidden ${isSiteShortcuts ? 'px-4 py-3 w-full' : ''}`}>
          <Icon size={isSiteShortcuts ? 20 : (level === 0 ? 20 : 18)} className={`${isSelected && !isSiteShortcuts ? 'text-blue-600 dark:text-blue-400' : (isSiteShortcuts ? 'text-white group-hover:animate-pulse' : 'text-slate-500 dark:text-slate-500')} flex-shrink-0`} />
          
          <span className={`truncate ${textStyle} ${level === 0 && !isSiteShortcuts ? 'text-lg md:text-base' : 'text-base md:text-sm'}`}>
            {node.name}
          </span>
          {isSiteShortcuts && <ExternalLink size={16} className="ml-auto text-white/70" />}
        </div>

        {!isSiteShortcuts && node.isUrl && (
          <button 
            onClick={handleExternalLinkClick}
            className="p-1 rounded hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex-shrink-0"
            title="새 탭에서 열기"
          >
            <ExternalLink size={14} />
          </button>
        )}
      </div>

      {showChildren && (
        <div className="overflow-hidden">
          {node.children.map(child => (
            <TreeNode 
              key={child.id} 
              node={child} 
              level={level + 1} 
              onSelect={onSelect}
              selectedId={selectedId}
              pathNames={[...pathNames, child.name]}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ data, onSelect, selectedId, onExit }) => {
  const handleDownloadMaterial = () => {
    // Instead of opening link directly, navigate to a confirmation node
    onSelect({
      id: 'download-confirmation',
      name: '교안 다운로드',
      children: [],
      description: '교안(강의자료)을 다운로드하시겠습니까? 아래 버튼을 클릭하면 구글 드라이브로 연결됩니다.',
      prompt: 'https://drive.google.com/file/d/19bQh11SIUneYKI3LSYB9f4pC-xKZNUz8/view?usp=drive_link'
    });
  };

  return (
    <>
      <style>
        {`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e1; /* slate-300 */
            border-radius: 10px;
          }
          .dark .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #334155; /* slate-700 */
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #94a3b8; /* slate-400 */
          }
          .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #475569; /* slate-600 */
          }
        `}
      </style>
      <aside className="w-full h-full bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-20 relative transition-colors duration-300">
        <div 
          onClick={onExit}
          className="p-6 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-10 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group flex-shrink-0"
        >
          <h2 className="text-3xl font-black tracking-tight flex items-center gap-2 group-hover:scale-105 transition-transform duration-300">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-cyan-400 dark:via-blue-400 dark:to-purple-400 drop-shadow-sm dark:drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
              P-GPT
            </span>
          </h2>
          <p className="text-xs font-bold text-slate-500 mt-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">메인 화면으로</p>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          {data.map((node, index) => (
            <React.Fragment key={node.id}>
              <TreeNode 
                node={node} 
                level={0} 
                onSelect={onSelect} 
                selectedId={selectedId}
                pathNames={[node.name]}
              />
            </React.Fragment>
          ))}
          <NewMenu onSelect={onSelect} />
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 flex-shrink-0 transition-colors duration-300">
          <div 
            onClick={handleDownloadMaterial}
            className={`rounded-xl shadow-lg border border-white/10 hover:scale-[1.02] transition-all duration-300 cursor-pointer group
              ${selectedId === 'download-confirmation' 
                ? 'bg-gradient-to-br from-indigo-700 via-indigo-800 to-blue-900 shadow-indigo-900/50 scale-[1.02]' 
                : 'bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 shadow-blue-900/40'}`}
          >
            <div className="flex items-center justify-center gap-2 px-4 py-3 w-full overflow-hidden">
              <BookOpen size={20} className="text-white group-hover:animate-pulse flex-shrink-0" />
              <span className="text-white font-bold tracking-wide truncate text-lg md:text-base">교안 다운로드</span>
              <Download size={16} className="ml-auto text-white/70" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
