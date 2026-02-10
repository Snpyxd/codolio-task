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
import { SubTopic } from "@/lib/types";
import { useSheetStore } from "@/lib/store";
import { QuestionRow } from "./QuestionRow";
import { QuestionForm } from "./QuestionForm";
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

interface SubTopicSectionProps {
  topicId: string;
  subTopic: SubTopic;
  searchQuery: string;
  filterDifficulty: string;
}

export function SubTopicSection({
  topicId,
  subTopic,
  searchQuery,
  filterDifficulty,
}: SubTopicSectionProps) {
  const { editSubTopic, deleteSubTopic, reorderQuestions, isFollowing } = useSheetStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(subTopic.name);
  const [showAddQ, setShowAddQ] = useState(false);
  const [showFollowPrompt, setShowFollowPrompt] = useState(false);

  const requireFollow = (action: () => void) => {
    if (!isFollowing) {
      setShowFollowPrompt(true);
      setTimeout(() => setShowFollowPrompt(false), 2000);
      return;
    }
    action();
  };

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: subTopic.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const handleQuestionDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = subTopic.questions.findIndex((q) => q.id === active.id);
    const newIdx = subTopic.questions.findIndex((q) => q.id === over.id);
    if (oldIdx !== -1 && newIdx !== -1) {
      reorderQuestions(topicId, subTopic.id, oldIdx, newIdx);
    }
  };

  const handleSaveEdit = () => {
    const name = editName.trim();
    if (name) editSubTopic(topicId, subTopic.id, name);
    setIsEditing(false);
  };

  const filteredQuestions = subTopic.questions.filter((q) => {
    const matchesSearch = !searchQuery || q.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDiff = !filterDifficulty || q.difficulty === filterDifficulty;
    return matchesSearch && matchesDiff;
  });

  if ((searchQuery || filterDifficulty) && filteredQuestions.length === 0) return null;

  const doneQs = subTopic.questions.filter((q) => q.isCompleted).length;
  const totalQs = subTopic.questions.length;
  const subProgress = totalQs > 0 ? Math.round((doneQs / totalQs) * 100) : 0;

    return (
      <div ref={setNodeRef} style={style} className="border border-white/[0.06] rounded-xl bg-white/[0.02] backdrop-blur-sm overflow-hidden hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300">
      {/* Sub-topic header */}
      <div className="flex items-center gap-2 px-3 py-2.5 group cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <button
          {...attributes}
          {...listeners}
          onClick={(e) => e.stopPropagation()}
          className="cursor-grab active:cursor-grabbing p-0.5 text-white/10 hover:text-white/30 rounded opacity-0 group-hover:opacity-100 transition-opacity"
          title="Drag to reorder"
        >
          <GripVertical className="w-3.5 h-3.5" />
        </button>

        <div className="p-0.5 text-white/20">
          {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </div>

        {isEditing ? (
          <div className="flex items-center gap-2 flex-1" onClick={(e) => e.stopPropagation()}>
            <input
              autoFocus
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSaveEdit();
                if (e.key === "Escape") setIsEditing(false);
              }}
              className="flex-1 px-2.5 py-1 bg-white/[0.06] border border-white/15 rounded-md text-sm text-white focus:outline-none focus:border-white/30"
            />
            <button onClick={handleSaveEdit} className="p-1 text-emerald-400 hover:bg-emerald-400/10 rounded-md transition-colors">
              <Check className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setIsEditing(false)} className="p-1 text-white/30 hover:bg-white/5 rounded-md transition-colors">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 flex items-center gap-2.5 min-w-0">
              <span className="text-sm font-medium text-white/60 truncate">{subTopic.name}</span>
              <span className="text-[11px] font-medium text-white/20 bg-white/[0.04] px-2 py-0.5 rounded-md whitespace-nowrap">
                {doneQs}/{totalQs}
              </span>
            </div>

            {/* Micro progress */}
            <div className="hidden sm:flex items-center gap-1 mr-1">
              <div className="w-16 bg-white/5 rounded-full h-0.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500/40 to-indigo-500/30 h-full rounded-full transition-all duration-500"
                    style={{ width: `${subProgress}%` }}
                  />
              </div>
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); setEditName(subTopic.name); setIsEditing(true); }}
              className="p-1 text-white/10 hover:text-white/40 hover:bg-white/5 rounded-md opacity-0 group-hover:opacity-100 transition-all"
              title="Edit sub-topic"
            >
              <Pencil className="w-3 h-3" />
            </button>
            <button
              onClick={() => {
                if (confirm(`Delete sub-topic "${subTopic.name}" and all questions?`)) {
                  deleteSubTopic(topicId, subTopic.id);
                }
              }}
              className="p-1 text-white/10 hover:text-red-400 hover:bg-red-400/10 rounded-md opacity-0 group-hover:opacity-100 transition-all"
              title="Delete sub-topic"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </>
        )}
      </div>

      {/* Questions */}
      {isOpen && (
        <div className="px-3 pb-3">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleQuestionDragEnd}
          >
            <SortableContext
              items={filteredQuestions.map((q) => q.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-1">
                {filteredQuestions.map((question) => (
                  <QuestionRow
                    key={question.id}
                    topicId={topicId}
                    subTopicId={subTopic.id}
                    question={question}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          {showAddQ ? (
            <QuestionForm
              topicId={topicId}
              subTopicId={subTopic.id}
              onClose={() => setShowAddQ(false)}
            />
          ) : (
            <button
              onClick={() => requireFollow(() => setShowAddQ(true))}
              className="mt-2 flex items-center gap-1 text-xs font-medium text-white/15 hover:text-white/40 transition-colors py-1"
            >
              <Plus className="w-3 h-3" />
              Add Question
            </button>
          )}

          {/* Follow prompt toast */}
          {showFollowPrompt && (
            <div className="mt-2 px-3 py-2 bg-orange-500/15 border border-orange-500/30 rounded-lg text-xs text-orange-400 font-medium animate-fade-in">
              Please follow this sheet first to interact with questions.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
