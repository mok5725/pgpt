
import React, { useState, useEffect } from 'react';
import { Copy, CheckCircle, ExternalLink, Save, ImageIcon, Loader2, ChevronLeft, Terminal, Globe, Sparkles, Info, ArrowRight, Zap, Palette, Code, Briefcase, LayoutGrid, BookOpen, Youtube, Github, Music, Mic, Layers, Video, Triangle, Box, Eraser, Smartphone, Laptop, Cpu, Activity, Download, FileText, AlertTriangle } from 'lucide-react';
import { DataNode } from '../types';

interface ContentAreaProps {
  node: DataNode | null;
  isAdmin: boolean;
  onUpdateNode: (id: string, updates: Partial<DataNode>) => void;
  treeData: DataNode[];
  onBack?: () => void;
  onSelectNode?: (node: DataNode | null) => void;
}

interface LinkConfig {
  url: string;
  label?: string;
}

// Google Logo Component
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
    <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
      <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z" />
      <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z" />
      <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.734 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z" />
      <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.799 L -6.734 42.379 C -8.804 40.439 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z" />
    </g>
  </svg>
);

const SHORTCUT_URL_MAP: Record<string, string> = {
  '구글': 'https://www.google.com',
  '재미나이': 'https://gemini.google.com',
  '제미나이': 'https://gemini.google.com',
  '노트북LM': 'https://notebooklm.google.com',
  'AI스튜디오': 'https://aistudio.google.com',
  '오팔': 'https://opal.google',
  'FLOW': 'https://labs.google/fx/ko/tools/flow',
  '스티치': 'https://stitch.withgoogle.com/',
  '믹스보드': 'https://labs.google.com/mixboard/welcome',
  '비즈': 'https://workspace.google.com/products/vids',
  '유튜브': 'https://www.youtube.com',
  '구글어스': 'https://earth.google.com/web',
  '그록': 'https://grok.com',
  '다글로': 'https://daglo.ai/home',
  '깃허브': 'https://github.com',
  '버셀': 'https://vercel.com',
  '수노': 'https://suno.com'
};

const CATEGORY_LINKS: Record<string, LinkConfig> = {
  '제미나이': { url: 'https://gemini.google.com', label: '제미나이 바로가기' },
  '노트북LM': { url: 'https://notebooklm.google.com', label: '노트북LM 바로가기' },
  'AI스튜디오': { url: 'https://aistudio.google.com', label: 'AI스튜디오 바로가기' },
  '오팔': { url: 'https://opal.google', label: '오팔 바로가기' },
  '스티치': { url: 'https://stitch.withgoogle.com', label: '스티치 바로가기' },
};

const SITE_METADATA: Record<string, { icon: any, color: string, darkColor: string, hoverBorder: string }> = {
    '구글': { icon: GoogleIcon, color: 'text-blue-500', darkColor: 'dark:text-blue-400', hoverBorder: 'hover:border-blue-500' },
    '재미나이': { icon: Sparkles, color: 'text-indigo-500', darkColor: 'dark:text-indigo-400', hoverBorder: 'hover:border-indigo-500' },
    '제미나이': { icon: Sparkles, color: 'text-indigo-500', darkColor: 'dark:text-indigo-400', hoverBorder: 'hover:border-indigo-500' },
    '노트북LM': { icon: BookOpen, color: 'text-purple-500', darkColor: 'dark:text-purple-400', hoverBorder: 'hover:border-purple-500' },
    'AI스튜디오': { icon: Code, color: 'text-orange-500', darkColor: 'dark:text-orange-400', hoverBorder: 'hover:border-orange-500' },
    'FLOW': { icon: Video, color: 'text-blue-500', darkColor: 'dark:text-blue-400', hoverBorder: 'hover:border-blue-500' },
    '오팔': { icon: Zap, color: 'text-emerald-500', darkColor: 'dark:text-emerald-400', hoverBorder: 'hover:border-emerald-500' },
    '스티치': { icon: Palette, color: 'text-pink-500', darkColor: 'dark:text-pink-400', hoverBorder: 'hover:border-pink-500' },
    '믹스보드': { icon: Layers, color: 'text-cyan-500', darkColor: 'dark:text-cyan-400', hoverBorder: 'hover:border-cyan-500' },
    '비즈': { icon: Video, color: 'text-violet-500', darkColor: 'dark:text-violet-400', hoverBorder: 'hover:border-violet-500' },
    '유튜브': { icon: Youtube, color: 'text-red-500', darkColor: 'dark:text-red-400', hoverBorder: 'hover:border-red-500' },
    '구글어스': { icon: Globe, color: 'text-blue-600', darkColor: 'dark:text-blue-500', hoverBorder: 'hover:border-blue-600' },
    '그록': { icon: Terminal, color: 'text-slate-600', darkColor: 'dark:text-slate-400', hoverBorder: 'hover:border-slate-500' },
    '다글로': { icon: Mic, color: 'text-indigo-600', darkColor: 'dark:text-indigo-500', hoverBorder: 'hover:border-indigo-600' },
    '깃허브': { icon: Github, color: 'text-slate-800', darkColor: 'dark:text-white', hoverBorder: 'hover:border-slate-600' },
    '버셀': { icon: Triangle, color: 'text-black', darkColor: 'dark:text-white', hoverBorder: 'hover:border-white' },
    '메타': { icon: Box, color: 'text-blue-600', darkColor: 'dark:text-blue-400', hoverBorder: 'hover:border-blue-400' },
    '워터마크': { icon: Eraser, color: 'text-gray-500', darkColor: 'dark:text-gray-400', hoverBorder: 'hover:border-gray-500' },
    '수노': { icon: Music, color: 'text-amber-500', darkColor: 'dark:text-amber-400', hoverBorder: 'hover:border-amber-500' },
};

const getSiteStyle = (name: string) => {
    for (const key in SITE_METADATA) {
        if (name.includes(key)) return SITE_METADATA[key];
    }
    return { icon: Globe, color: 'text-slate-500', darkColor: 'text-slate-400', hoverBorder: 'hover:border-slate-400' };
};

const MAIN_CATEGORIES = [
  '제미나이(Gemini)',
  '노트북LM(NotebookLM)',
  '오팔(Opal)',
  '스티치(Stitch)',
  'AI스튜디오(AI Studio)'
];

// Helper function to render content with markdown-like syntax
const renderContent = (content: string) => {
  if (!content) return null;
  const regex = /(!\[.*?\]\(.*?\))|((?:https?:\/\/|www\.)[^\s]+)|(\*\*.*?\*\*)|(\(.*?\))/g;
  const elements: React.ReactNode[] = [];
  let lastIndex = 0;
  const matches = Array.from(content.matchAll(regex));
  
  if (matches.length === 0) return <span>{content}</span>;

  matches.forEach((match, i) => {
    const start = match.index!;
    const end = start + match[0].length;
    
    if (start > lastIndex) {
      elements.push(<span key={`text-${i}`}>{content.substring(lastIndex, start)}</span>);
    }
    
    const matchText = match[0];
    
    if (matchText.startsWith('![')) {
      const imgMatch = matchText.match(/!\[(.*?)\]\((.*?)\)/);
      if (imgMatch) {
        elements.push(
           <img key={`img-${i}`} src={imgMatch[2]} alt={imgMatch[1]} className="max-w-full h-auto rounded-lg my-4 shadow-lg border border-slate-200 dark:border-slate-700 hover:scale-[1.01] transition-transform" />
        );
      }
    } else if (matchText.startsWith('**')) {
      const text = matchText.substring(2, matchText.length - 2);
      elements.push(
        <span key={`bold-${i}`} className="font-extrabold text-blue-600 dark:text-blue-400 text-xl mx-1 inline-block transform hover:scale-105 transition-transform duration-200">
          {text}
        </span>
      );
    } else if (matchText.startsWith('(') && matchText.endsWith(')')) {
      elements.push(
        <span key={`paren-${i}`} className="font-light opacity-80 text-[0.9em] mx-1">
          {matchText}
        </span>
      );
    } else {
      const url = matchText.startsWith('http') ? matchText : `https://${matchText}`;
      elements.push(
        <a key={`link-${i}`} href={url} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 hover:underline break-all">
          {matchText}
        </a>
      );
    }
    lastIndex = end;
  });
  
  if (lastIndex < content.length) {
    elements.push(<span key="text-end">{content.substring(lastIndex)}</span>);
  }
  return <>{elements}</>;
};

// Reusable Prompt Card Component
const PromptCard: React.FC<{ 
  prompt: string; 
  isAdmin: boolean; 
  title?: string;
  onUpdate?: (val: string) => void;
  onInsertImage?: () => void;
  onSave?: () => void;
}> = ({ prompt, isAdmin, title = "PROMPT", onUpdate, onInsertImage, onSave }) => {
  const [copyState, setCopyState] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleCopy = async () => {
    if (!prompt) return;
    try {
      setCopyState('loading');
      await navigator.clipboard.writeText(prompt);
      setTimeout(() => {
        setCopyState('success');
        setTimeout(() => setCopyState('idle'), 2000);
      }, 500);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      setCopyState('idle');
    }
  };

  return (
    <div className="relative group bg-white dark:bg-[#0B0F19] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden mt-4 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 bg-slate-50/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 backdrop-blur-sm transition-colors duration-300">
        <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 shadow-[0_0_10px_rgba(99,102,241,0.1)]">
              <Sparkles size={18} className="text-indigo-600 dark:text-indigo-400 fill-indigo-400/20" />
            </div>
            <span className="font-bold text-slate-700 dark:text-slate-300 tracking-wide text-sm md:text-base font-mono uppercase">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          {isAdmin ? (
            <>
              <button onClick={onInsertImage} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 transition-all"><ImageIcon size={14} /></button>
              <button onClick={onSave} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-lg"><Save size={14} /><span>저장</span></button>
            </>
          ) : (
            <button 
              onClick={handleCopy} 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 border ${
                copyState === 'success' 
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
              disabled={copyState === 'loading'}
            >
              {copyState === 'loading' ? <Loader2 size={14} className="animate-spin" /> : copyState === 'success' ? <><CheckCircle size={14} /><span>복사완료</span></> : <><Copy size={14} /><span>복사하기</span></>}
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 bg-white dark:bg-[#0B0F19] transition-colors duration-300">
        {isAdmin && onUpdate ? (
          <textarea 
            value={prompt} 
            onChange={(e) => onUpdate(e.target.value)} 
            className="w-full h-[300px] bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-200 p-4 rounded-xl border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none font-mono text-sm leading-relaxed" 
            spellCheck={false} 
            placeholder="프롬프트를 입력하세요..." 
          />
        ) : (
          <div className="text-base md:text-lg leading-relaxed text-slate-800 dark:text-slate-200 font-normal whitespace-pre-wrap font-sans selection:bg-indigo-500/30">
            {renderContent(prompt)}
          </div>
        )}
      </div>
    </div>
  );
};

const ImageWindow: React.FC<{ src: string; alt?: string }> = ({ src, alt = "Example" }) => (
  <div className="relative group bg-white dark:bg-[#0B0F19] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden mt-6 transition-colors duration-300">
     <div className="flex items-center justify-between px-5 py-4 bg-slate-50/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 backdrop-blur-sm transition-colors duration-300">
        <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
              <ImageIcon size={18} className="text-emerald-600 dark:text-emerald-400 fill-emerald-400/20" />
            </div>
            <span className="font-bold text-slate-700 dark:text-slate-300 tracking-wide text-sm md:text-base font-mono uppercase">EXAMPLE IMAGE</span>
        </div>
     </div>
     <div className="p-2 bg-slate-100 dark:bg-black/20">
        <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-900">
           <img src={src} alt={alt} className="w-full h-auto object-contain max-h-[600px] hover:scale-[1.02] transition-transform duration-500" />
        </div>
     </div>
  </div>
);

const PromptEngineeringGuide: React.FC = () => (
    <div className="w-full bg-white dark:bg-[#0B0F19] rounded-xl p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center mb-10">
         <h2 className="text-4xl md:text-5xl font-black text-[#1e293b] dark:text-white mb-3 relative inline-block">
            <span className="relative z-10">프롬프트 <span className="text-[#4f46e5] dark:text-[#818cf8] underline decoration-wavy decoration-pink-500 underline-offset-4">엔지니어링</span></span>
         </h2>
         <div className="w-24 h-1 bg-slate-800 dark:bg-white mx-auto my-6 rounded-full opacity-10"></div>
         <p className="text-lg md:text-xl font-bold text-slate-700 dark:text-slate-300 break-keep">
            특별한 규칙은 없지만, 체계적인 질문을 통해 양질의 답변을 얻을 수 있음
         </p>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-6 md:gap-0">
         {[
           { char: '역', title: '역할', desc: ['GPT가 연기할 역할', '또는 대상(청자)'] },
           { char: '상', title: '상황', desc: ['왜 이런 지시를 하는지?', '맥락, 사전 지식, 참조'] },
           { char: '지', title: '지시', desc: ['조건, 가이드라인'] },
           { char: '출', title: '출력 형태', desc: ['예시, 포맷'] }
         ].map((item, idx, arr) => (
           <React.Fragment key={idx}>
              <div className="flex flex-col items-center flex-1 min-w-[140px] max-w-[200px] group hover:-translate-y-2 transition-transform duration-300">
                 <div className="text-7xl md:text-8xl font-black text-black dark:text-white mb-4 drop-shadow-xl">{item.char}</div>
                 <div className="bg-[#0f172a] text-white font-bold py-3 w-full rounded-lg text-xl mb-4 text-center shadow-[0_4px_10px_rgba(0,0,0,0.3)]">{item.title}</div>
                 <div className="text-left w-full px-2 space-y-1 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800/50 h-full">
                    {item.desc.map((line, i) => (
                       <p key={i} className="text-sm font-semibold text-slate-600 dark:text-slate-400 leading-tight word-break-keep">
                          - {line}
                       </p>
                    ))}
                 </div>
              </div>
              {idx < arr.length - 1 && (
                 <div className="flex flex-col items-center justify-center h-full pt-4 md:pt-20 px-2 md:px-4">
                     <span className="text-red-600 text-5xl font-black transform hover:scale-125 transition-transform">+</span>
                 </div>
              )}
           </React.Fragment>
         ))}
      </div>
    </div>
);

export const ContentArea: React.FC<ContentAreaProps> = ({ node, isAdmin, onUpdateNode, treeData, onBack, onSelectNode }) => {
  const [editPrompt, setEditPrompt] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editName, setEditName] = useState('');

  useEffect(() => {
    if (node) {
      setEditPrompt(node.prompt || '');
      setEditDescription(node.description || '');
      setEditName(node.name);
    }
  }, [node]);

  const handleSave = () => {
    if (!node) return;
    onUpdateNode(node.id, {
      name: editName,
      prompt: editPrompt,
      description: editDescription
    });
    alert('저장되었습니다.');
  };

  const handleInsertImage = () => {
    const url = window.prompt("이미지 URL을 입력하세요:");
    if (url) {
      setEditPrompt(prev => prev + `\n\n![Image](${url})`);
    }
  };

  const renderEcosystem = (description: string) => {
    const sections: { title: string; desc: string; items: { name: string; desc: string }[] }[] = [];
    const lines = description.split('\n');
    let currentSection: any = null;
    let currentItem: any = null;

    lines.forEach(line => {
      const cleanLine = line.trim();
      if (!cleanLine) return;

      if (cleanLine.match(/^\d+\.\s/) && !cleanLine.match(/^\d+-\d+\.\s/)) {
        currentSection = {
          title: cleanLine,
          desc: '',
          items: []
        };
        sections.push(currentSection);
      } else if (cleanLine.match(/^\d+-\d+\.\s/)) {
        if (currentSection) {
          currentItem = {
            name: cleanLine.replace(/^\d+-\d+\.\s*/, ''),
            desc: ''
          };
          currentSection.items.push(currentItem);
        }
      } else {
        if (currentItem) {
          currentItem.desc += (currentItem.desc ? ' ' : '') + cleanLine;
        } else if (currentSection) {
          currentSection.desc += (currentSection.desc ? ' ' : '') + cleanLine;
        }
      }
    });

    const getIconForSection = (title: string) => {
      if (title.includes('Smart Work')) return Laptop;
      if (title.includes('Creative')) return Palette;
      if (title.includes('개발자')) return Cpu;
      return Zap;
    };

    return (
      <div className="space-y-12 mt-10">
        {sections.map((section, idx) => {
          const Icon = getIconForSection(section.title);
          return (
            <div key={idx} className="animate-in fade-in slide-in-from-bottom-6 duration-700" style={{ animationDelay: `${idx * 150}ms` }}>
              <div className="flex items-center gap-4 mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500/20 blur-lg rounded-full animate-pulse" />
                  <div className="relative p-4 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-xl text-blue-400">
                    <Icon size={32} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    {section.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">{section.desc}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((item, itemIdx) => {
                  const itemPureName = item.name.split('(')[0].trim();
                  const targetUrl = SHORTCUT_URL_MAP[itemPureName] || SHORTCUT_URL_MAP[item.name];
                  
                  return (
                    <a 
                      key={itemIdx} 
                      href={targetUrl || '#'} 
                      target={targetUrl ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      onClick={(e) => !targetUrl && e.preventDefault()}
                      className={`group relative bg-white dark:bg-[#0B0F19] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ${targetUrl ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight size={18} className="text-blue-500" />
                      </div>
                      <div className="flex flex-col h-full">
                         <h4 className="text-lg font-black text-blue-600 dark:text-blue-400 mb-3 leading-tight group-hover:underline decoration-2 underline-offset-4">
                           {item.name}
                         </h4>
                         <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                           {item.desc}
                         </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderMultiContentGallery = (items: { title: string; description: string; prompt: string; image?: string }[]) => {
    return (
      <div className="grid grid-cols-1 gap-12 mt-4">
        {items.map((item, idx) => (
          <div key={idx} className="animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${idx * 100}ms` }}>
            <div className="mb-4">
               <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
                 <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
                 {item.title}
               </h3>
               <div className="pl-5 text-slate-600 dark:text-slate-400 text-base mb-4">
                 {renderContent(item.description.replace(item.title, '').trim())}
               </div>
            </div>
            {item.prompt && <PromptCard prompt={item.prompt} isAdmin={false} />}
            {item.image && <ImageWindow src={item.image} />}
          </div>
        ))}
      </div>
    );
  };

  const renderAllCurationItems = (parentNode: DataNode) => {
    if (!parentNode.children) return null;
    
    return (
      <div className="space-y-12">
        {parentNode.children.map((category) => {
          const items = category.multiContent && category.multiContent.length > 0 
            ? category.multiContent 
            : (category.prompt ? [{ title: category.name, description: category.description || '', prompt: category.prompt, image: category.image }] : []);

          if (items.length === 0) return null;

          return (
            <div key={category.id} className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 pl-3 border-l-4 border-blue-500 flex items-center gap-3">
                {category.name}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="group relative bg-slate-100/50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/50 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col h-full"
                  >
                    <div className="p-5 flex-1">
                      {item.image && (
                        <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700/50">
                          <img src={item.image} alt={item.title} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                      )}
                      <div className="flex flex-col gap-2 mb-3">
                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-white leading-snug">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-4">
                        {item.description.replace(item.title, '').trim()}
                      </p>
                    </div>
                    
                    <div className="bg-white/50 dark:bg-slate-900/50 px-5 py-3 border-t border-slate-200 dark:border-slate-800/50 flex justify-between items-center group/btn cursor-pointer" onClick={() => navigator.clipboard.writeText(item.prompt)}>
                      <span className="text-xs font-mono text-slate-500 group-hover/btn:text-blue-600 dark:group-hover/btn:text-blue-400 transition-colors">COPY PROMPT</span>
                      <Copy size={14} className="text-slate-600 group-hover/btn:text-blue-600 dark:group-hover/btn:text-blue-400 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderSiteShortcuts = (text: string) => {
    const shortcuts = text.split('\n').map(line => {
      const cleanLine = line.trim();
      if (!cleanLine) return null;
      let name = cleanLine.replace(/^\d+\.\s*/, '');
      let url = '';
      const urlMatch = cleanLine.match(/:\s*(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
      if (urlMatch) {
        url = urlMatch[1];
        name = name.split(':')[0].trim();
      } else {
        const lookupName = name.split('(')[0].trim();
        url = SHORTCUT_URL_MAP[lookupName] || SHORTCUT_URL_MAP[name] || '';
      }
      if (url && !url.startsWith('http')) url = 'https://' + url;
      return { name, url, original: cleanLine };
    }).filter(Boolean);

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-10">
        {shortcuts.map((item, idx) => {
          if (!item) return null;
          const { icon: Icon, color, darkColor, hoverBorder } = getSiteStyle(item.name);
          
          return (
            <a
              key={idx}
              href={item.url || '#'}
              target={item.url ? "_blank" : undefined}
              rel="noopener noreferrer"
              className={`group relative flex items-center p-4 rounded-xl border transition-all duration-300 overflow-hidden
                ${item.url 
                    ? `bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 ${hoverBorder}` 
                    : 'bg-slate-50 dark:bg-slate-900/30 border-slate-200 dark:border-slate-800 opacity-60 cursor-default'}`}
              onClick={(e) => !item.url && e.preventDefault()}
            >
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />

              <div className="flex items-center gap-4 w-full z-10">
                <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 font-mono text-xs font-bold">
                    {idx + 1}
                </div>
                
                <div className={`p-2 rounded-lg bg-slate-50 dark:bg-slate-900 shadow-sm ring-1 ring-slate-100 dark:ring-slate-800 ${color} ${darkColor}`}>
                    <Icon size={24} />
                </div>

                <div className="flex flex-col min-w-0 flex-1">
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-white transition-colors truncate">
                    {item.name}
                  </h3>
                  {item.url && (
                    <p className="text-xs text-slate-400 dark:text-slate-500 truncate font-mono group-hover:text-blue-500/70 dark:group-hover:text-blue-400/70 transition-colors">
                        {new URL(item.url).hostname}
                    </p>
                  )}
                </div>
                
                {item.url && <ExternalLink size={16} className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" />}
              </div>
            </a>
          );
        })}
      </div>
    );
  };

  if (!node) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-100 dark:from-slate-900/50 via-white dark:via-black to-white dark:to-black z-0 transition-colors duration-300" />
        <div className="absolute bottom-16 left-8 md:left-16 z-20 pointer-events-none select-none">
          <div className="mb-4 flex items-center gap-3 animate-in slide-in-from-bottom-4 fade-in duration-1000 delay-500 opacity-0 fill-mode-forwards">
             <div className="px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-md">
               <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase flex items-center gap-2">
                 <Sparkles size={12} /> Interactive Guide
               </span>
             </div>
          </div>
          <div className="space-y-1">
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter drop-shadow-2xl animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-700 opacity-0 fill-mode-forwards leading-[0.9]">POSCO<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-500">WX BASICS</span></h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl font-light tracking-[0.3em] pl-1 pt-4 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-1000 opacity-0 fill-mode-forwards border-t border-slate-300 dark:border-slate-800/50 mt-4 inline-block">AI TRANSFORMATION</p>
          </div>
        </div>
        <div className="absolute top-8 right-8 z-20 pointer-events-none opacity-20"><Globe className="w-32 h-32 text-slate-300 dark:text-slate-500 animate-[spin_60s_linear_infinite]" strokeWidth={0.5} /></div>
        <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
      </div>
    );
  }

  // View: Download Confirmation Page
  if (node.id === 'download-confirmation') {
    return (
      <div className="flex-1 h-full overflow-y-auto p-4 md:p-12 scrollbar-hide bg-transparent">
        <div className="max-w-4xl mx-auto flex flex-col items-center justify-center min-h-full space-y-10 animate-in zoom-in-95 duration-700">
           <div className="w-32 h-32 bg-indigo-600/10 dark:bg-indigo-400/10 rounded-full flex items-center justify-center border border-indigo-600/20 shadow-2xl shadow-indigo-500/20">
              <FileText size={64} className="text-indigo-600 dark:text-indigo-400" />
           </div>
           
           <div className="text-center space-y-6">
              <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tight">교안 다운로드</h1>
              <p className="text-slate-600 dark:text-slate-400 text-xl font-medium max-w-xl mx-auto leading-relaxed">
                아래 버튼을 클릭하면 <span className="text-blue-600 dark:text-blue-400 font-bold">교안(강의자료) pdf 보기</span>로 연결됩니다.
              </p>
           </div>
           
           <div className="flex flex-col gap-8 w-full max-w-sm items-center">
              <a 
                href={node.prompt}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-10 py-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:via-indigo-500 hover:to-violet-500 text-white rounded-2xl font-black text-2xl shadow-2xl shadow-indigo-500/40 transition-all hover:scale-105 hover:-translate-y-1 w-full"
              >
                <Download size={28} />
                <span>지금 다운로드</span>
              </a>
              
              <div className="flex items-center gap-3 px-8 py-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-2xl animate-pulse">
                <AlertTriangle className="text-red-500 flex-shrink-0" size={24} />
                <span className="text-red-600 dark:text-red-400 font-black text-lg tracking-tight">
                  * 본 자료의 무단 배포를 금합니다.
                </span>
              </div>
           </div>
        </div>
      </div>
    );
  }

  // Unified Design for Main Categories (Gemini, NotebookLM, Opal, Stitch, AI Studio)
  if (MAIN_CATEGORIES.some(cat => node.name.includes(cat))) {
    const url = node.prompt?.startsWith('http') ? node.prompt : `https://${node.prompt}`;
    const pureName = node.name.split('(')[0].trim();
    
    // Clean description: remove the service name if it repeats at the start
    let displayDesc = node.description || '';
    const cleanPrefix = (text: string, prefix: string) => {
        if (text.toLowerCase().startsWith(prefix.toLowerCase())) {
            let res = text.substring(prefix.length).trim();
            if (res.startsWith(':') || res.startsWith('-') || res.startsWith('(')) {
                res = res.replace(/^[:\-()\s]+/, '').trim();
            }
            return res;
        }
        return text;
    };
    displayDesc = cleanPrefix(displayDesc, pureName);
    displayDesc = cleanPrefix(displayDesc, node.name);

    return (
      <div className="flex-1 h-full overflow-y-auto p-4 md:p-12 scrollbar-hide bg-transparent">
        <div className="max-w-6xl mx-auto space-y-0 animate-in slide-in-from-bottom-6 duration-700">
           
           {onBack && (
              <button onClick={onBack} className="md:hidden mb-4 flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors group">
                <div className="p-1 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-slate-300 dark:group-hover:bg-slate-700"><ChevronLeft size={20} /></div>
                <span className="text-sm font-medium">목록으로</span>
              </button>
            )}

           {/* Custom Header Bar - Service name now inside! */}
           <div className="w-full h-24 bg-gradient-to-r from-slate-800 via-indigo-900 to-slate-800 rounded-t-2xl flex items-center justify-between px-8 shadow-2xl z-10 relative border-b border-indigo-500/30">
               <div className="flex items-center gap-4">
                  <div className="p-2 bg-indigo-500/20 rounded-xl backdrop-blur-md border border-indigo-500/30">
                    <Sparkles size={24} className="text-indigo-300" />
                  </div>
                  <h1 className="text-2xl md:text-4xl font-black text-white tracking-tighter">
                    {pureName}
                  </h1>
               </div>
               
               <a 
                 href={url} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(59,130,246,0.7)] border border-white/20"
               >
                 <ExternalLink size={18} />
                 <span>사이트 바로가기</span>
               </a>
           </div>
  
           {/* Description / Guide Box */}
           <div className="bg-indigo-50 dark:bg-[#1e293b]/60 rounded-b-2xl border border-t-0 border-indigo-100 dark:border-slate-700/50 p-8 md:p-10 shadow-lg backdrop-blur-md">
              <div className="flex items-center gap-2 mb-6">
                 <Info size={20} className="text-indigo-600 dark:text-indigo-400" />
                 <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300 tracking-wide uppercase">Introduction & Guide</span>
              </div>
              
              <div className="text-slate-800 dark:text-slate-200 text-lg leading-relaxed whitespace-pre-wrap font-medium">
                 {renderContent(displayDesc)}
              </div>
           </div>
        </div>
      </div>
    );
  }

  // View: Site Shortcuts
  if (node.name === '사이트 바로가기' && node.prompt) {
    return (
      <div className="flex-1 h-full overflow-y-auto p-4 md:p-12 scrollbar-hide bg-transparent">
        <div className="max-w-6xl mx-auto space-y-6 animate-in slide-in-from-bottom-6 duration-700">
          <header className="border-b border-slate-200 dark:border-slate-700/50 pb-6 relative">
             {onBack && (
              <button onClick={onBack} className="md:hidden mb-4 flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors group">
                <div className="p-1 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-slate-300 dark:group-hover:bg-slate-700"><ChevronLeft size={20} /></div>
                <span className="text-sm font-medium">목록으로</span>
              </button>
            )}
            <div className="flex items-center gap-3">
              <Globe className="text-blue-600 dark:text-blue-400 w-8 h-8 md:w-10 md:h-10" />
              <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 tracking-tight leading-tight">{node.name}</h1>
            </div>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm md:text-base font-medium">아래 목록에서 원하는 AI 도구 및 사이트를 선택하여 바로 이동할 수 있습니다.</p>
          </header>
          {renderSiteShortcuts(node.prompt)}
        </div>
      </div>
    );
  }

  // View: AI Ecosystem Visualization
  if (node.name.includes('Google AI 도구 생태계')) {
    return (
      <div className="flex-1 h-full overflow-y-auto p-4 md:p-12 scrollbar-hide bg-transparent">
        <div className="max-w-6xl mx-auto space-y-12 animate-in slide-in-from-bottom-6 duration-700">
          <header className="border-b border-slate-200 dark:border-slate-700/50 pb-10 relative">
             {onBack && (
              <button onClick={onBack} className="md:hidden mb-4 flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors group">
                <div className="p-1 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-slate-300 dark:group-hover:bg-slate-700"><ChevronLeft size={20} /></div>
                <span className="text-sm font-medium">목록으로</span>
              </button>
            )}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/20">
                    <Sparkles className="text-white w-10 h-10" />
                  </div>
                  <div>
                    <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 tracking-tight leading-tight">Google AI Ecosystem</h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-2">
                       <Activity size={16} /> Google의 AI 생태계를 한눈에 파악할 수 있는 도식도입니다.
                    </p>
                  </div>
                </div>
                
                <button 
                  onClick={() => onSelectNode?.({
                    id: 'download-confirmation',
                    name: '교안 다운로드',
                    children: [],
                    description: '교안(강의자료)을 다운로드하시겠습니까? 아래 버튼을 클릭하면 구글 드라이브로 연결됩니다.',
                    prompt: 'https://drive.google.com/file/d/19bQh11SIUneYKI3LSYB9f4pC-xKZNUz8/view?usp=drive_link'
                  })}
                  className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black transition-all shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1"
                >
                  <Download size={20} />
                  <span>교안 다운로드</span>
                </button>
            </div>
          </header>
          
          <div className="relative">
             <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-500/10 blur-[100px] pointer-events-none" />
             <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-500/5 blur-[120px] pointer-events-none" />
             
             {renderEcosystem(node.description || '')}
          </div>
        </div>
      </div>
    );
  }

  // View: Prompt Curation 15 Types (Parent Node)
  if (node.name.includes('스튜디오 생성을 위한 프롬프트 큐레이션 15종')) {
    return (
      <div className="flex-1 h-full overflow-y-auto p-4 md:p-12 scrollbar-hide bg-transparent">
        <div className="max-w-6xl mx-auto space-y-6 animate-in slide-in-from-bottom-6 duration-700">
          <header className="border-b border-slate-200 dark:border-slate-700/50 pb-6 relative">
             {onBack && (
              <button onClick={onBack} className="md:hidden mb-4 flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors group">
                <div className="p-1 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-slate-300 dark:group-hover:bg-slate-700"><ChevronLeft size={20} /></div>
                <span className="text-sm font-medium">목록으로</span>
              </button>
            )}
            <div className="flex items-center gap-3">
              <LayoutGrid className="text-blue-600 dark:text-blue-400 w-8 h-8 md:w-10 md:h-10" />
              <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 tracking-tight leading-tight">Prompt Curation 15</h1>
            </div>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm md:text-base font-medium">다양한 스타일과 목적에 맞는 15가지 프롬프트 큐레이션 전체 목록입니다.</p>
          </header>
          {renderAllCurationItems(node)}
        </div>
      </div>
    );
  }

  // Leaf node multiContent view
  if (node.multiContent && node.multiContent.length > 1 && node.name !== '구글어스 연동') {
    const isImageUpscaling = node.name === '이미지 업스케일링';

    return (
      <div className="flex-1 h-full overflow-y-auto p-4 md:p-12 scrollbar-hide bg-transparent">
        <div className="max-w-5xl mx-auto space-y-6 animate-in slide-in-from-bottom-6 duration-700">
          <header className="border-b border-slate-200 dark:border-slate-700/50 pb-6 relative">
             {onBack && (
              <button onClick={onBack} className="md:hidden mb-4 flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors group">
                <div className="p-1 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-slate-300 dark:group-hover:bg-slate-700"><ChevronLeft size={20} /></div>
                <span className="text-sm font-medium">목록으로</span>
              </button>
            )}
            <div className="flex items-center gap-3">
              <Terminal className="text-blue-600 dark:text-blue-400 w-8 h-8 md:w-10 md:h-10" />
              <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 tracking-tight leading-tight">{node.name}</h1>
            </div>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm md:text-base font-medium">이 카테고리에는 {node.multiContent.length}개의 프롬프트가 있습니다.</p>
          </header>

          {isImageUpscaling && (
             <div className="mb-8 flex justify-start animate-in fade-in slide-in-from-bottom-4 delay-100">
                <div className="relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-900 w-1/2 shadow-lg">
                   <img src="/images/sample_25.webp" alt="Upscaling Example" className="w-full h-auto object-contain" />
                </div>
             </div>
          )}

          {renderMultiContentGallery(node.multiContent)}
        </div>
      </div>
    );
  }

  // Special Check for '구글어스 연동' to apply the background and custom link box
  const isGoogleEarth = node.name === '구글어스 연동';

  return (
    <div className={`flex-1 h-full overflow-y-auto p-4 md:p-12 scrollbar-hide bg-transparent relative transition-colors duration-500`}>
      {/* Background for Google Earth */}
      {isGoogleEarth && (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
           {/* Base Space Black */}
           <div className="absolute inset-0 bg-[#000000]" />
           {/* Milky Way / Starfield Image */}
           <div 
             className="absolute inset-0 opacity-80 bg-cover bg-center animate-in fade-in duration-1000" 
             style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=80&w=2000')" }} 
           />
           {/* Atmosphere/Earth Horizon Glow at bottom-right */}
           <div className="absolute bottom-[-15%] right-[-10%] w-[120%] h-[50%] rounded-[100%] bg-gradient-to-t from-blue-600/60 via-blue-400/20 to-transparent blur-3xl transform rotate-[-12deg]" />
           {/* Dark Overlay to help text contrast */}
           <div className="absolute inset-0 bg-black/30" />
        </div>
      )}

      <div className="max-w-5xl mx-auto space-y-6 md:space-y-10 animate-in slide-in-from-bottom-6 duration-700 relative z-10">
        <header className={`${isGoogleEarth ? 'border-b border-blue-500/20' : 'border-b border-slate-200 dark:border-slate-700/50'} pb-6 md:pb-8 relative`}>
          {onBack && (
            <button onClick={onBack} className="md:hidden mb-4 flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors group">
              <div className="p-1 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-slate-300 dark:group-hover:bg-slate-700"><ChevronLeft size={20} /></div>
              <span className="text-sm font-medium">목록으로</span>
            </button>
          )}
          
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div className="flex-1">
                <h1 className={`text-3xl md:text-5xl font-black text-transparent bg-clip-text ${isGoogleEarth ? 'bg-gradient-to-r from-blue-100 to-blue-400' : 'bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400'} tracking-tight leading-tight drop-shadow-lg`}>
                   {node.name}
                </h1>
            </div>
          </div>
        </header>

        {isGoogleEarth && (
           <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
             <a 
               href="https://earth.google.com/web/?hl=ko" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group relative block overflow-hidden rounded-[2.5rem] border border-blue-500/30 bg-white/5 backdrop-blur-2xl p-1 shadow-[0_0_50px_rgba(59,130,246,0.2)] transition-all hover:shadow-[0_0_80px_rgba(59,130,246,0.4)] hover:-translate-y-2"
             >
               <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-blue-400/10 opacity-40 group-hover:opacity-80 transition-opacity duration-500"></div>
               <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 px-10 py-12 md:py-16 bg-black/40 rounded-[2.4rem] overflow-hidden border border-white/5">
                 
                 <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                    <div className="relative flex items-center justify-center w-28 h-28 md:w-36 md:h-36 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 rounded-full shadow-[0_0_40px_rgba(59,130,246,0.5)] group-hover:scale-110 group-hover:rotate-6 transition-transform duration-700 overflow-hidden ring-4 ring-white/20">
                       <Globe size={64} className="text-white z-10 animate-pulse" />
                       {/* Radial sheen effect */}
                       <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4)_0%,transparent_70%)] opacity-50 pointer-events-none"></div>
                       {/* Atmospheric glow layer */}
                       <div className="absolute inset-0 bg-blue-400/20 blur-sm opacity-50 animate-pulse pointer-events-none"></div>
                    </div>
                    <div className="text-center md:text-left space-y-3">
                       <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">Google Earth 바로가기</h2>
                       <p className="text-blue-100/70 font-semibold md:text-2xl tracking-tight">KML 파일을 시각화하여 지구를 3D로 탐험하세요.</p>
                    </div>
                 </div>

                 <div className="relative z-10 flex items-center gap-3 px-12 py-5 bg-white text-blue-900 rounded-full font-black text-xl shadow-[0_10px_30px_rgba(255,255,255,0.2)] group-hover:bg-blue-50 transition-all group-hover:scale-105">
                    <span>탐험 시작</span>
                    <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                 </div>
               </div>
             </a>
           </div>
        )}

        {/* Description Section */}
        {!isAdmin && node.description && (
          <div className={`relative group ${isGoogleEarth ? 'bg-black/40 border-blue-500/20 text-blue-100' : 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-500/30'} rounded-xl border overflow-hidden backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-500`}>
             <div className={`flex items-center gap-2 px-4 py-3 border-b ${isGoogleEarth ? 'bg-white/5 border-white/10' : 'bg-indigo-100 dark:bg-indigo-900/40 border-indigo-200 dark:border-indigo-500/20'}`}>
                <Info size={16} className={isGoogleEarth ? "text-blue-400" : "text-indigo-600 dark:text-indigo-400"} />
                <span className={`text-sm font-bold tracking-wide uppercase ${isGoogleEarth ? 'text-blue-200' : 'text-indigo-700 dark:text-indigo-300'}`}>Introduction & Guide</span>
             </div>
             <div className="p-6 md:p-8">
                <div className={`text-lg leading-relaxed whitespace-pre-wrap font-medium ${isGoogleEarth ? 'opacity-90' : 'text-slate-700 dark:text-slate-200'}`}>
                   {renderContent(node.description)}
                </div>
             </div>
          </div>
        )}

        {/* Prompt Section for Google Earth Integration */}
        {isGoogleEarth && node.multiContent && node.multiContent.length > 0 && (
           <div className="space-y-8 mt-10">
              {node.multiContent.map((item, idx) => (
                 <div key={idx} className="animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${idx * 150}ms` }}>
                    <PromptCard 
                      title={item.title}
                      prompt={item.prompt} 
                      isAdmin={false} 
                    />
                    {item.image && <ImageWindow src={item.image} />}
                 </div>
              ))}
           </div>
        )}

        {/* Default content for other pages */}
        {!isGoogleEarth && (node.prompt || node.image) && (
           <>
             {node.prompt && (
               <PromptCard 
                 prompt={isAdmin ? editPrompt : node.prompt}
                 isAdmin={isAdmin}
                 onUpdate={setEditPrompt}
                 onInsertImage={handleInsertImage}
                 onSave={handleSave}
               />
             )}
             {node.image && <ImageWindow src={node.image} />}
           </>
        )}
      </div>
    </div>
  );
};
