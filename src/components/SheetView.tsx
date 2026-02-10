"use client";

import React, { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSheetStore } from "@/lib/store";
import { TopicCard } from "./TopicCard";
import { Plus, Search, Filter, BookOpen, CheckCircle2, BarChart3, Target, Bookmark } from "lucide-react";

export function SheetView() {
  const {
    sheetName,
    topics,
    isFollowing,
    toggleFollow,
    searchQuery,
    filterDifficulty,
    setSearchQuery,
    setFilterDifficulty,
    addTopic,
    reorderTopics,
  } = useSheetStore();

  const [newTopicName, setNewTopicName] = useState("");
  const [showAddTopic, setShowAddTopic] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = topics.findIndex((t) => t.id === active.id);
    const newIndex = topics.findIndex((t) => t.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) {
      reorderTopics(oldIndex, newIndex);
    }
  };

  const handleAddTopic = () => {
    const name = newTopicName.trim();
    if (!name) return;
    addTopic(name);
    setNewTopicName("");
    setShowAddTopic(false);
  };

  // Compute stats
  const totalQuestions = topics.reduce(
    (acc, t) => acc + t.subTopics.reduce((a, st) => a + st.questions.length, 0),
    0
  );
  const completedQuestions = topics.reduce(
    (acc, t) =>
      acc +
      t.subTopics.reduce(
        (a, st) => a + st.questions.filter((q) => q.isCompleted).length,
        0
      ),
    0
  );
  const easyCount = topics.reduce(
    (acc, t) => acc + t.subTopics.reduce((a, st) => a + st.questions.filter((q) => q.difficulty === "Easy").length, 0),
    0
  );
  const mediumCount = topics.reduce(
    (acc, t) => acc + t.subTopics.reduce((a, st) => a + st.questions.filter((q) => q.difficulty === "Medium").length, 0),
    0
  );
  const hardCount = topics.reduce(
    (acc, t) => acc + t.subTopics.reduce((a, st) => a + st.questions.filter((q) => q.difficulty === "Hard").length, 0),
    0
  );
  const progressPercent = totalQuestions > 0 ? Math.round((completedQuestions / totalQuestions) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      {/* Header */}
      <div className="pt-10 pb-8">
        {/* Title area */}
        <div className="flex items-center gap-4 mb-2">
          <div className="flex items-center justify-center w-11 h-11 rounded-2xl glass glow-purple">
            <BookOpen className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight gradient-text">{sheetName}</h1>
              <p className="text-sm text-white/35 tracking-wide">{topics.length} topics &middot; {totalQuestions} questions</p>
            </div>
          </div>

          {/* Follow Button */}
          <div className="mt-4">
            <button
              onClick={toggleFollow}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isFollowing
                  ? "bg-white/10 text-white/70 border border-white/15 hover:bg-white/15"
                  : "bg-orange-500 text-white hover:bg-orange-600"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isFollowing ? "" : "fill-current"}`} />
              {isFollowing ? "Following" : "Follow"}
            </button>
          </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
          <div className="glass glass-hover rounded-2xl p-4 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-3.5 h-3.5 text-purple-400/60" />
              <span className="text-[11px] font-medium text-white/40 uppercase tracking-widest">Total</span>
            </div>
            <span className="text-2xl font-semibold text-white glow-text">{totalQuestions}</span>
          </div>
          <div className="glass glass-hover rounded-2xl p-4 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400/60" />
              <span className="text-[11px] font-medium text-white/40 uppercase tracking-widest">Solved</span>
            </div>
            <span className="text-2xl font-semibold text-white glow-text">{completedQuestions}</span>
          </div>
          <div className="glass glass-hover rounded-2xl p-4 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-3.5 h-3.5 text-indigo-400/60" />
              <span className="text-[11px] font-medium text-white/40 uppercase tracking-widest">Progress</span>
            </div>
            <span className="text-2xl font-semibold text-white glow-text">{progressPercent}%</span>
          </div>
          <div className="glass glass-hover rounded-2xl p-4 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-3.5 h-3.5 text-violet-400/60" />
              <span className="text-[11px] font-medium text-white/40 uppercase tracking-widest">Difficulty</span>
            </div>
            <div className="flex gap-3 mt-0.5">
              <span className="text-sm text-emerald-400 font-semibold">{easyCount}<span className="text-white/20 ml-0.5 text-xs">E</span></span>
              <span className="text-sm text-amber-400 font-semibold">{mediumCount}<span className="text-white/20 ml-0.5 text-xs">M</span></span>
              <span className="text-sm text-red-400 font-semibold">{hardCount}<span className="text-white/20 ml-0.5 text-xs">H</span></span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-5 flex items-center gap-4">
          <div className="flex-1 bg-white/5 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-purple-500/70 to-indigo-500/50 h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-medium text-white/30 whitespace-nowrap tracking-wide">
            {completedQuestions}/{totalQuestions}
          </span>
        </div>

        {/* Divider */}
        <div className="relative mt-8 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent">
          <div className="absolute right-0 top-[-2px] w-[5px] h-[5px] bg-purple-400/30 rounded-full" />
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 glass-input rounded-xl text-sm text-white placeholder:text-white/25 focus:outline-none transition-all"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="pl-10 pr-10 py-2.5 glass-input rounded-xl text-sm text-white/70 focus:outline-none transition-all appearance-none cursor-pointer"
          >
            <option value="" className="bg-[#0a0f1e]">All Difficulties</option>
            <option value="Easy" className="bg-[#0a0f1e]">Easy</option>
            <option value="Medium" className="bg-[#0a0f1e]">Medium</option>
            <option value="Hard" className="bg-[#0a0f1e]">Hard</option>
          </select>
        </div>
      </div>

      {/* Topics */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={topics.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {topics.map((topic, index) => (
              <TopicCard
                key={topic.id}
                topic={topic}
                index={index}
                searchQuery={searchQuery}
                filterDifficulty={filterDifficulty}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Add Topic */}
      {showAddTopic ? (
        <div className="mt-4 p-4 glass-strong rounded-2xl animate-fade-in">
          <div className="flex gap-2">
            <input
              autoFocus
              type="text"
              placeholder="Enter topic name..."
              value={newTopicName}
              onChange={(e) => setNewTopicName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddTopic()}
              className="flex-1 px-3.5 py-2.5 glass-input rounded-xl text-sm text-white placeholder:text-white/25 focus:outline-none"
            />
            <button
              onClick={handleAddTopic}
              className="px-5 py-2.5 glass-button text-white text-sm font-medium rounded-xl active:scale-[0.98] transition-all"
            >
              Add
            </button>
            <button
              onClick={() => { setShowAddTopic(false); setNewTopicName(""); }}
              className="px-4 py-2.5 glass text-white/50 text-sm font-medium rounded-xl hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddTopic(true)}
          className="mt-4 w-full flex items-center justify-center gap-2 py-3.5 border border-dashed border-white/10 rounded-2xl text-white/30 hover:border-purple-500/30 hover:text-purple-400/60 hover:bg-white/[0.02] transition-all font-medium text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Topic
        </button>
      )}

      {/* Bottom spacing */}
      <div className="h-12" />
    </div>
  );
}
