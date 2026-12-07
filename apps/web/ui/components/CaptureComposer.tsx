import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown, ArrowUp, X, Sparkles
} from 'lucide-react';
import { ItemType, BrainItem, AreaHierarchy } from '../types';

interface CaptureComposerProps {
  onCapture: (newItem: Omit<BrainItem, 'id' | 'createdAt'>, runAI: boolean) => Promise<void>;
  hierarchy: AreaHierarchy[];
  activeTab?: string;
  onUpdateHierarchy?: (newHierarchy: AreaHierarchy[]) => void;
  item?: BrainItem | null;
}

export default function CaptureComposer({ onCapture, hierarchy, activeTab, onUpdateHierarchy, item }: CaptureComposerProps) {
  const [content, setContent] = useState('');
  const [assignment, setAssignment] = useState<'now' | 'later'>('later');
  const [type, setType] = useState<ItemType>('Task');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);

  useEffect(() => {
    if (activeTab === 'Habits') {
      setType('Habit');
    } else {
      setType('Task');
    }
  }, [activeTab]);

  // Categorization state
  const [areaId, setAreaId] = useState('');
  const [projectId, setProjectId] = useState('');
  const [subProjectId, setSubProjectId] = useState('');

  // Modal selector state
  const [activeMenuType, setActiveMenuType] = useState<'Area' | 'Project' | 'SubProject' | null>(null);
  const [newItemName, setNewItemName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Tags state
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  // AI loading and status
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(true);

  const currentItemIdRef = useRef<string | null>(null);

  // Synchronize with external item if passed
  useEffect(() => {
    if (item && item.id !== currentItemIdRef.current) {
      currentItemIdRef.current = item.id;
      setContent(item.content || '');
      setType(item.type || 'Task');
      setTags(item.tags ? [...item.tags] : []);
      setTagInput('');
      setAreaId(item.areaId || '');
      setProjectId(item.projectId || '');
      setSubProjectId(item.subProjectId || '');
      setAssignment('now');
    } else if (!item && currentItemIdRef.current !== null) {
      currentItemIdRef.current = null;
      setContent('');
      setTags([]);
      setTagInput('');
      setAreaId('');
      setProjectId('');
      setSubProjectId('');
      setAssignment('later');
    }
    // `item` is read throughout this effect; the currentItemIdRef guard makes
    // re-running it idempotent, so depending on the object cannot loop.
  }, [item]);

  // IDs are the source of truth.  Derived options can therefore never cross a
  // parent boundary, even when names happen to be duplicated.
  const currentAreaNode = hierarchy.find(a => a.id === areaId);
  const currentProjectNode = currentAreaNode?.projects.find(p => p.id === projectId);
  const area = currentAreaNode?.name ?? '';
  const project = currentProjectNode?.name ?? '';
  const subProject = currentProjectNode?.subProjects.find(sp => sp.id === subProjectId)?.name ?? '';
  const areasList = hierarchy;
  const projectsList = currentAreaNode?.projects ?? [];
  const subProjectsList = currentProjectNode?.subProjects ?? [];

  const handleOpenMenu = (menuType: 'Area' | 'Project' | 'SubProject') => {
    setActiveMenuType(menuType);
  };

  const handleSelectOption = (value: { id?: string }) => {
    if (!value.id) return;
    if (activeMenuType === 'Area') {
      setAreaId(value.id);
      setProjectId('');
      setSubProjectId('');
    } else if (activeMenuType === 'Project') {
      setProjectId(value.id);
      setSubProjectId('');
    } else if (activeMenuType === 'SubProject') {
      setSubProjectId(value.id);
    }
    setActiveMenuType(null);
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const newTag = tagInput.trim();
      if (newTag && !tags.includes(newTag)) {
        setTags(current => [...current, newTag]);
      }
      setTagInput('');
    }
  };

  const handleCreateAreaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const name = newItemName.trim();
    if (hierarchy.some(a => a.name.toLowerCase() === name.toLowerCase())) {
      setErrorMsg('Area already exists.');
      return;
    }
    const updated = [...hierarchy, { name, projects: [] }];
    if (onUpdateHierarchy) {
      await onUpdateHierarchy(updated);
    }
    setAreaId('');
    setProjectId('');
    setSubProjectId('');
    setNewItemName('');
    setErrorMsg('');
    setActiveMenuType(null);
  };

  const handleCreateProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const name = newItemName.trim();
    const currentArea = currentAreaNode;
    if (currentArea?.projects.some(p => p.name.toLowerCase() === name.toLowerCase())) {
      setErrorMsg('Project already exists.');
      return;
    }
    const updated = hierarchy.map(a => {
      if (a.id === areaId) {
        return {
          ...a,
          projects: [...a.projects, { id: '', name, subProjects: [] }]
        };
      }
      return a;
    });
    if (onUpdateHierarchy) {
      await onUpdateHierarchy(updated);
    }
    setProjectId('');
    setSubProjectId('');
    setNewItemName('');
    setErrorMsg('');
    setActiveMenuType(null);
  };

  const handleCreateSubProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const name = newItemName.trim();
    const currentProj = currentProjectNode;
    if (currentProj?.subProjects.some(sp => sp.name.toLowerCase() === name.toLowerCase())) {
      setErrorMsg('Subproject already exists.');
      return;
    }
    const updated = hierarchy.map(a => {
      if (a.id === areaId) {
        return {
          ...a,
          projects: a.projects.map(p => {
            if (p.id === projectId) {
              return {
                ...p,
                subProjects: [...p.subProjects, { id: '', name }]
              };
            }
            return p;
          })
        };
      }
      return a;
    });
    if (onUpdateHierarchy) {
      await onUpdateHierarchy(updated);
    }
    setSubProjectId('');
    setNewItemName('');
    setErrorMsg('');
    setActiveMenuType(null);
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(current => current.filter(t => t !== tagToRemove));
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!content.trim()) return;

    if (assignment === 'now' && !areaId && type !== 'Habit') {
      alert("Please select at least an Area to assign now.");
      return;
    }

    if (type === 'Habit') {
      // Habits only belong to an Area or standalone
      setProjectId('');
      setSubProjectId('');
    } else {
      if (projectId && !currentProjectNode) {
        setProjectId('');
        setSubProjectId('');
        return;
      }
      if (subProjectId && !currentProjectNode?.subProjects.some(sp => sp.id === subProjectId)) {
        setSubProjectId('');
        return;
      }
    }

    setIsAnalyzing(true);
    try {
      const pendingTag = tagInput.trim();
      const finalTags = (pendingTag && !tags.includes(pendingTag)) ? [...tags, pendingTag] : tags;

      await onCapture({
        content: content.trim(),
        type,
        assignment,
        areaId: assignment === 'now' ? areaId : undefined,
        projectId: assignment === 'now' ? projectId : undefined,
        subProjectId: assignment === 'now' ? subProjectId || undefined : undefined,
        area: assignment === 'now' ? area : undefined,
        project: assignment === 'now' ? project : undefined,
        subProject: assignment === 'now' ? subProject : undefined,
        tags: finalTags,
        completed: type === 'Task' ? false : undefined
      }, aiEnabled);

      // Reset
      setContent('');
      setTags([]);
      setTagInput('');
      setAreaId('');
      setProjectId('');
      setSubProjectId('');
    } catch (err) {
      console.error("Submit Capture Error:", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div id="tour-capture-composer" className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[92%] max-w-2xl z-40">
      {/* Action Switching & Contextual Pills */}
      <div className="flex flex-col gap-2 mb-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Assign Now vs Later Toggle */}
            <div id="tour-assign-controls" className="flex bg-pill/90 backdrop-blur-sm rounded-full p-0.5 shadow-sm border border-border h-[35px] items-center">
              <button
                type="button"
                onClick={() => setAssignment('now')}
                className={`px-3.5 py-1 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer h-[31px] flex items-center justify-center ${assignment === 'now'
                    ? 'bg-pill-active text-pill-active-text shadow-sm'
                    : 'text-textSecondary hover:text-textPrimary'
                  }`}
              >
                Assign now
              </button>
              <button
                type="button"
                onClick={() => setAssignment('later')}
                className={`px-3.5 py-1 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer h-[31px] flex items-center justify-center ${assignment === 'later'
                    ? 'bg-pill-active text-pill-active-text shadow-sm'
                    : 'text-textSecondary hover:text-textPrimary'
                  }`}
              >
                Assign later
              </button>
            </div>

            {/* Type Selector Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowTypeDropdown(!showTypeDropdown)}
                className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 bg-pill/90 backdrop-blur-sm rounded-full text-xs font-semibold text-textSecondary hover:bg-pill transition-colors shadow-sm cursor-pointer h-[31px]"
              >
                <span>{type}</span>
                <ChevronDown size={20} className="text-textSecondary" />
              </button>

              {showTypeDropdown && (
                <div className="absolute left-0 bottom-10 mb-1 bg-surface border border-border shadow-xl rounded-xl p-1 z-50 w-28">
                  {(['Task', 'Idea', 'Note', 'Journal', 'Habit'] as ItemType[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setType(t);
                        setShowTypeDropdown(false);
                      }}
                      className="w-full text-left px-3 py-1.5 hover:bg-surfaceSecondary rounded-lg text-xs font-medium text-textPrimary transition-colors cursor-pointer"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* AI Auto-Analyze Switch */}
            <button
              type="button"
              onClick={() => setAiEnabled(!aiEnabled)}
              className={`flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors shadow-sm cursor-pointer h-[31px] ${aiEnabled
                  ? 'bg-pill-active text-pill-active-text hover:opacity-90'
                  : 'bg-pill text-textSecondary hover:opacity-90'
                }`}
              title="Toggle DeepSeek Auto-Tag & Auto-Categorization"
            >
              <Sparkles size={20} className={aiEnabled ? 'text-yellow-400' : 'text-textSecondary'} />
              <span>AI {aiEnabled ? 'Active' : 'Off'}</span>
            </button>
          </div>

          {/* Hierarchical Context Selection (Only visible when 'Assign now' is active) */}
          {assignment === 'now' && (
            <div className="flex gap-1.5 overflow-x-auto hide-scrollbar">
              <div className="flex bg-pill/90 backdrop-blur-sm rounded-full p-0.5 shadow-sm border border-border h-[35px] items-center">
                <button
                  type="button"
                  onClick={() => handleOpenMenu('Area')}
                  className={`px-3.5 py-1 text-xs font-semibold rounded-full hover:opacity-90 transition-all cursor-pointer h-[31px] flex items-center justify-center ${area ? 'bg-pill-active text-pill-active-text shadow-sm' : 'text-textSecondary/75'
                    }`}
                >
                  {area || 'Area'}
                </button>
                {type !== 'Habit' && (
                  <button
                    type="button"
                    onClick={() => handleOpenMenu('Project')}
                    className={`px-3.5 py-1 text-xs font-semibold rounded-full hover:opacity-90 transition-all cursor-pointer h-[31px] flex items-center justify-center ${project ? 'bg-pill-active text-pill-active-text shadow-sm' : 'text-textSecondary/75'
                      }`}
                  >
                    {project || 'Project'}
                  </button>
                )}
                {type !== 'Habit' && project && subProjectsList.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleOpenMenu('SubProject')}
                    className={`px-3.5 py-1 text-xs font-semibold rounded-full hover:opacity-90 transition-all cursor-pointer h-[31px] flex items-center justify-center ${subProject ? 'bg-pill-active text-pill-active-text shadow-sm' : 'text-textSecondary/75'
                      }`}
                  >
                    {subProject || 'Subproject (Optional)'}
                  </button>
                )}
                {type !== 'Habit' && project && subProjectsList.length === 0 && (
                  <button
                    type="button"
                    onClick={() => handleOpenMenu('SubProject')}
                    className="px-3 py-1 text-xs font-medium rounded-full hover:opacity-90 transition-all cursor-pointer h-[31px] flex items-center justify-center text-textSecondary/60 hover:text-textPrimary"
                    title="Add an optional subproject"
                  >
                    + Add subproject
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Input Container */}
      <form
        onSubmit={handleSubmit}
        className="bg-surface rounded-[24px] shadow-2xl p-2 transition-all focus-within:ring-2 focus-within:ring-accent border border-border"
      >
        <div className="relative flex flex-col">
          {/* Main Textarea */}
          <textarea
            id="capture-input"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            className="w-full bg-transparent border-none focus:ring-0 text-base md:text-lg p-4 pb-2 resize-none placeholder:text-textMuted/60 min-h-[96px] text-textPrimary outline-none"
            placeholder={
              isAnalyzing
                ? "DeepSeek is analyzing your thought..."
                : `Capture a ${type.toLowerCase()} idea... (Shift+Enter for new line)`
            }
            rows={3}
            disabled={isAnalyzing}
          />

          {/* Tags and Send Row */}
          <div className="flex items-center justify-between p-2 pt-1 flex-wrap gap-2">
            {/* Tags Container */}
            <div className="flex flex-wrap items-center gap-1.5 max-w-[80%]">
              {tags.map((tag) => (
                <div
                  key={tag}
                  className="flex items-center gap-1 px-2.5 py-1 bg-surfaceSecondary hover:opacity-90 rounded-lg text-xs text-textSecondary border border-border transition-colors animate-fade-in"
                >
                  <span className="text-[11px] font-medium">{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:bg-red-100 dark:hover:bg-red-950/20 rounded-full p-0.5 cursor-pointer"
                  >
                    <X size={20} className="text-textSecondary" />
                  </button>
                </div>
              ))}

              {/* Inline Tag Input */}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder="+ Tag..."
                className="bg-transparent border-none focus:ring-0 text-xs px-2 py-1 max-w-[80px] text-textSecondary outline-none font-medium placeholder:text-textMuted/50"
              />
            </div>

            {/* Submit Arrow Button */}
            <button
              type="submit"
              disabled={!content.trim() || isAnalyzing}
              className={`w-11 h-11 bg-pill-active text-pill-active-text rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 shrink-0 cursor-pointer ${(!content.trim() || isAnalyzing) ? 'opacity-40 cursor-not-allowed scale-100' : ''
                }`}
            >
              {isAnalyzing ? (
                <Sparkles size={20} className="animate-pulse text-yellow-400" />
              ) : (
                <ArrowUp size={20} />
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Dynamic Popover Modal Selection Menu */}
      {activeMenuType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => {
              setActiveMenuType(null);
              setNewItemName('');
              setErrorMsg('');
            }}
          />
          {/* Modal Card */}
          <div className="relative z-10 bg-surface w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-border animate-scale-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs uppercase tracking-widest font-bold text-textSecondary">
                Select {activeMenuType}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActiveMenuType(null);
                  setNewItemName('');
                  setErrorMsg('');
                }}
                className="p-1 hover:bg-surfaceSecondary rounded-full transition-colors cursor-pointer text-textSecondary"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-1 max-h-[40vh] overflow-y-auto hide-scrollbar">
              {activeMenuType === 'Area' && (
                <>
                  {areasList.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectOption(option)}
                      className="w-full text-left px-4 py-3 hover:bg-surfaceSecondary rounded-xl text-sm font-medium text-textPrimary transition-colors cursor-pointer"
                    >
                      {option.name}
                    </button>
                  ))}
                  {areasList.length === 0 && (
                    <div className="text-xs text-textSecondary/60 text-center py-6 font-medium">
                      No Areas yet.
                    </div>
                  )}
                  <form onSubmit={handleCreateAreaSubmit} className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="New Area Name..."
                        value={newItemName}
                        onChange={(e) => setNewItemName(e.target.value)}
                        className="flex-1 bg-surfaceSecondary border border-border text-xs px-3 py-2 rounded-xl outline-none text-textPrimary focus:ring-1 focus:ring-accent"
                      />
                      <button type="submit" className="bg-pill-active text-pill-active-text px-3 py-2 rounded-xl text-xs font-semibold hover:opacity-90 cursor-pointer">
                        + Create
                      </button>
                    </div>
                    {errorMsg && <p className="text-[10px] text-red-500 font-medium px-1">{errorMsg}</p>}
                  </form>
                </>
              )}

              {activeMenuType === 'Project' && (
                <>
                  {!area ? (
                    <div className="text-xs text-textSecondary/60 text-center py-6 font-medium">
                      Select an Area first.
                    </div>
                  ) : (
                    <>
                      {projectsList.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectOption(option)}
                          className="w-full text-left px-4 py-3 hover:bg-surfaceSecondary rounded-xl text-sm font-medium text-textPrimary transition-colors cursor-pointer"
                        >
                          {option.name}
                        </button>
                      ))}
                      {projectsList.length === 0 && (
                        <div className="text-xs text-textSecondary/60 text-center py-6 font-medium">
                          No Projects yet.
                        </div>
                      )}
                      <form onSubmit={handleCreateProjectSubmit} className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="New Project Name..."
                            value={newItemName}
                            onChange={(e) => setNewItemName(e.target.value)}
                            className="flex-1 bg-surfaceSecondary border border-border text-xs px-3 py-2 rounded-xl outline-none text-textPrimary focus:ring-1 focus:ring-accent"
                          />
                          <button type="submit" className="bg-pill-active text-pill-active-text px-3 py-2 rounded-xl text-xs font-semibold hover:opacity-90 cursor-pointer">
                            + Create
                          </button>
                        </div>
                        {errorMsg && <p className="text-[10px] text-red-500 font-medium px-1">{errorMsg}</p>}
                      </form>
                    </>
                  )}
                </>
              )}

              {activeMenuType === 'SubProject' && (
                <>
                  {!project ? (
                    <div className="text-xs text-textSecondary/60 text-center py-6 font-medium">
                      Select a Project first.
                    </div>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setSubProjectId('');
                          setActiveMenuType(null);
                        }}
                        className={`w-full text-left px-4 py-2.5 hover:bg-surfaceSecondary rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          !subProjectId ? 'bg-surfaceSecondary text-accent' : 'text-textSecondary italic'
                        }`}
                      >
                        None (Optional)
                      </button>
                      {subProjectsList.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleSelectOption(option)}
                          className="w-full text-left px-4 py-3 hover:bg-surfaceSecondary rounded-xl text-sm font-medium text-textPrimary transition-colors cursor-pointer"
                        >
                          {option.name}
                        </button>
                      ))}
                      {subProjectsList.length === 0 && (
                        <div className="text-xs text-textSecondary/70 text-center py-4 font-medium">
                          No subprojects yet.
                          <span className="block text-[11px] text-textSecondary/50 mt-0.5">Organise this project further</span>
                        </div>
                      )}
                      <form onSubmit={handleCreateSubProjectSubmit} className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="New Subproject Name..."
                            value={newItemName}
                            onChange={(e) => setNewItemName(e.target.value)}
                            className="flex-1 bg-surfaceSecondary border border-border text-xs px-3 py-2 rounded-xl outline-none text-textPrimary focus:ring-1 focus:ring-accent"
                          />
                          <button type="submit" className="bg-pill-active text-pill-active-text px-3 py-2 rounded-xl text-xs font-semibold hover:opacity-90 cursor-pointer">
                            + Add subproject
                          </button>
                        </div>
                        {errorMsg && <p className="text-[10px] text-red-500 font-medium px-1">{errorMsg}</p>}
                      </form>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
