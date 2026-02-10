"use client";

import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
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
import { Topic } from "@/lib/types";
import { useSheetStore } from "@/lib/store";
import { SubTopicSection } from "./SubTopicSection";
import {
  GripVertical,
  ChevronDown,
  ChevronRight,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
} from "lucide-react";

interface TopicCardProps {
  topic: Topic;
  index: number;
  searchQuery: string;
  filterDifficulty: string;
}

export function TopicCard({ topic, index, searchQuery, filterDifficulty }: TopicCardProps) {
  const { editTopic, deleteTopic, addSubTopic, reorderSubTopics } = useSheetStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(topic.name);
  const [showAddSub, setShowAddSub] = useState(false);
  const [newSubName, setNewSubName] = useState("");

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: topic.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleSubDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = topic.subTopics.findIndex((st) => st.id === active.id);
    const newIdx = topic.subTopics.findIndex((st) => st.id === over.id);
    if (oldIdx !== -1 && newIdx !== -1) {
      reorderSubTopics(topic.id, oldIdx, newIdx);
    }
  };

  const handleSaveEdit = () => {
    const name = editName.trim();
    if (name) editTopic(topic.id, name);
    setIsEditing(false);
  };

  const handleAddSub = () => {
    const name = newSubName.trim();
    if (!name) return;
    addSubTopic(topic.id, name);
    setNewSubName("");
    setShowAddSub(false);
  };

  const totalQs = topic.subTopics.reduce((a, st) => a + st.questions.length, 0);
  const doneQs = topic.subTopics.reduce(
    (a, st) => a + st.questions.filter((q) => q.isCompleted).length,
    0
  );
  const topicProgress = totalQs > 0 ? Math.round((doneQs / totalQs) * 100) : 0;

  const hasMatchingContent = () => {
    if (!searchQuery && !filterDifficulty) return true;
    return topic.subTopics.some((st) =>
      st.questions.some((q) => {
        const matchesSearch = !searchQuery || q.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDiff = !filterDifficulty || q.difficulty === filterDifficulty;
        return matchesSearch && matchesDiff;
      })
    );
  };

  if (!hasMatchingContent()) return null;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="glass glass-hover rounded-2xl overflow-hidden transition-all duration-300 animate-fade-in"
    >
        {/* Topic Header */}
        <div
          className="flex items-center gap-3 px-4 py-3.5 group cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <button
            {...attributes}
            {...listeners}
            onClick={(e) => e.stopPropagation()}
            className="cursor-grab active:cursor-grabbing p-1 text-white/15 hover:text-white/40 rounded transition-colors"
            title="Drag to reorder"
          >
            <GripVertical className="w-4 h-4" />
          </button>

          <div className="p-1 text-white/25">
            {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </div>

        {/* Topic number */}
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-300 text-xs font-medium">
            {String(index + 1).padStart(2, "0")}
          </span>

        {isEditing ? (
          <div className="flex items-center gap-2 flex-1">
            <input
              autoFocus
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSaveEdit();
                if (e.key === "Escape") setIsEditing(false);
              }}
              className="flex-1 px-3 py-1.5 bg-white/[0.06] border border-white/15 rounded-md text-sm text-white focus:outline-none focus:border-white/30"
            />
            <button onClick={handleSaveEdit} className="p-1.5 text-emerald-400 hover:bg-emerald-400/10 rounded-md transition-colors">
              <Check className="w-4 h-4" />
            </button>
            <button onClick={() => setIsEditing(false)} className="p-1.5 text-white/30 hover:bg-white/5 rounded-md transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 flex items-center gap-3 min-w-0">
              <span className="text-sm font-medium text-white/90 truncate">
                {topic.name}
              </span>
              <span className="text-[11px] font-medium text-white/30 bg-white/5 px-2 py-0.5 rounded-md whitespace-nowrap">
                {doneQs}/{totalQs}
              </span>
            </div>

            {/* Mini progress bar */}
            <div className="hidden sm:flex items-center gap-2 w-24">
              <div className="flex-1 bg-white/5 rounded-full h-1 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500/60 to-indigo-500/40 h-full rounded-full transition-all duration-500"
                    style={{ width: `${topicProgress}%` }}
                  />
              </div>
              <span className="text-[10px] font-medium text-white/20 w-7 text-right">{topicProgress}%</span>
            </div>

              <button
                onClick={(e) => { e.stopPropagation(); setEditName(topic.name); setIsEditing(true); }}
                className="p-1.5 text-white/10 hover:text-white/50 hover:bg-white/5 rounded-md opacity-0 group-hover:opacity-100 transition-all"
                title="Edit topic"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm(`Delete topic "${topic.name}" and all its contents?`)) {
                    deleteTopic(topic.id);
                  }
                }}
                className="p-1.5 text-white/10 hover:text-red-400 hover:bg-red-400/10 rounded-md opacity-0 group-hover:opacity-100 transition-all"
                title="Delete topic"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
          </>
        )}
      </div>

      {/* Sub-topics */}
      {isOpen && (
        <div className="px-4 pb-4 animate-slide-down">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleSubDragEnd}
          >
            <SortableContext
              items={topic.subTopics.map((st) => st.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {topic.subTopics.map((subTopic) => (
                  <SubTopicSection
                    key={subTopic.id}
                    topicId={topic.id}
                    subTopic={subTopic}
                    searchQuery={searchQuery}
                    filterDifficulty={filterDifficulty}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          {showAddSub ? (
            <div className="mt-3 flex gap-2 animate-fade-in">
              <input
                autoFocus
                type="text"
                placeholder="Sub-topic name..."
                value={newSubName}
                onChange={(e) => setNewSubName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddSub()}
                className="flex-1 px-3 py-2 bg-white/[0.04] border border-white/10 rounded-md text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-white/20"
              />
                <button onClick={handleAddSub} className="px-4 py-2 glass-button text-white text-sm font-medium rounded-xl hover:bg-white/90 transition-colors">
                  Add
                </button>
              <button
                onClick={() => { setShowAddSub(false); setNewSubName(""); }}
                className="px-3 py-2 bg-white/5 text-white/40 text-sm rounded-md hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAddSub(true)}
              className="mt-3 flex items-center gap-1.5 text-xs font-medium text-white/20 hover:text-white/50 transition-colors py-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Sub-topic
            </button>
          )}
        </div>
      )}
    </div>
  );
}
