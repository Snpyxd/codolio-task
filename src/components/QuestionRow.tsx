"use client";

import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Question } from "@/lib/types";
import { useSheetStore } from "@/lib/store";
import { QuestionForm } from "./QuestionForm";
import {
  GripVertical,
  ExternalLink,
  Pencil,
  Trash2,
  CheckCircle2,
  Circle,
  Star,
  StickyNote,
  X,
  Check,
} from "lucide-react";

const difficultyConfig: Record<string, { classes: string }> = {
  Easy: { classes: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
  Medium: { classes: "text-amber-400 bg-amber-400/10 border-amber-400/20" },
  Hard: { classes: "text-red-400 bg-red-400/10 border-red-400/20" },
};

interface QuestionRowProps {
  topicId: string;
  subTopicId: string;
  question: Question;
}

export function QuestionRow({ topicId, subTopicId, question }: QuestionRowProps) {
  const { toggleQuestion, deleteQuestion, toggleFavorite, updateNotes, isFollowing } = useSheetStore();
  const [isEditing, setIsEditing] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [notesValue, setNotesValue] = useState(question.notes);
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
    useSortable({ id: question.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  if (isEditing) {
    return (
      <div ref={setNodeRef} style={style}>
        <QuestionForm
          topicId={topicId}
          subTopicId={subTopicId}
          question={question}
          onClose={() => setIsEditing(false)}
        />
      </div>
    );
  }

  const diff = difficultyConfig[question.difficulty] ?? difficultyConfig.Medium;
  const maxVisibleTags = 2;
  const visibleTags = question.tags.slice(0, maxVisibleTags);
  const remainingTags = question.tags.length - maxVisibleTags;

  const handleSaveNotes = () => {
    updateNotes(topicId, subTopicId, question.id, notesValue);
    setShowNotes(false);
  };

    return (
        <div ref={setNodeRef} style={style}>
          <div
            className={`grid items-center px-4 py-3 rounded-xl group transition-all duration-200 ${
              question.isCompleted
                ? "bg-white/[0.01] opacity-50"
                : "bg-white/[0.02] hover:bg-white/[0.05] hover:shadow-[0_2px_12px_rgba(139,92,246,0.06)]"
            }`}
            style={{ gridTemplateColumns: "20px 28px minmax(0, 1fr) 28px 80px 32px 220px 28px 28px 48px", gap: "0 12px" }}
          >
            {/* Drag handle */}
            <button
              {...attributes}
              {...listeners}
              className="cursor-grab active:cursor-grabbing p-0.5 text-white/8 hover:text-white/25 opacity-0 group-hover:opacity-100 transition-opacity"
              title="Drag to reorder"
            >
              <GripVertical className="w-3.5 h-3.5" />
            </button>

            {/* Completion toggle */}
            <button
              onClick={() => requireFollow(() => toggleQuestion(topicId, subTopicId, question.id))}
              title={question.isCompleted ? "Mark incomplete" : "Mark complete"}
            >
              {question.isCompleted ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <Circle className="w-5 h-5 text-emerald-600 hover:text-emerald-400 transition-colors" />
              )}
            </button>

            {/* Title */}
            <span
              className={`text-sm truncate ${
                question.isCompleted ? "line-through text-white/25" : "text-white/80"
              }`}
            >
              {question.title}
            </span>

            {/* Problem link */}
            {question.link ? (
              <a
                href={question.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 text-white/30 hover:text-white/70 rounded transition-colors"
                title={`Open on ${question.platform}`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span />
            )}

            {/* Difficulty */}
            <span className={`text-xs font-bold text-center ${
              question.difficulty === "Easy" ? "text-emerald-400" :
              question.difficulty === "Medium" ? "text-amber-400" :
              "text-red-400"
            }`}>
              {question.difficulty}
            </span>

            {/* YouTube video link */}
            {question.videoLink ? (
              <a
                href={question.videoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded transition-colors hover:bg-red-500/10 justify-self-center"
                title="Watch video explanation"
              >
                <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            ) : (
              <span />
            )}

            {/* Tags */}
            <div className="hidden lg:flex items-center gap-1.5">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-0.5 rounded bg-white/[0.06] text-white/50 border border-white/[0.08] font-medium whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
              {remainingTags > 0 && (
                <span className="text-xs px-2 py-0.5 rounded bg-white/[0.04] text-white/30 border border-white/[0.06] font-medium">
                  +{remainingTags}
                </span>
              )}
            </div>

            {/* Favorite toggle */}
            <button
              onClick={() => requireFollow(() => toggleFavorite(topicId, subTopicId, question.id))}
              className={`p-1 rounded transition-colors ${
                question.isFavorited
                  ? "text-yellow-400"
                  : "text-yellow-400/40 hover:text-yellow-400/70"
              }`}
              title={question.isFavorited ? "Remove from favorites" : "Add to favorites"}
            >
              <Star className={`w-4 h-4 ${question.isFavorited ? "fill-current" : ""}`} />
            </button>

            {/* Notes toggle */}
            <button
              onClick={() => requireFollow(() => { setShowNotes(!showNotes); setNotesValue(question.notes); })}
              className={`p-1 rounded transition-colors ${
                question.notes
                  ? "text-purple-400/60 hover:text-purple-400"
                  : "text-white/20 hover:text-white/50"
              }`}
              title={question.notes ? "View notes" : "Add notes"}
            >
              <StickyNote className="w-4 h-4" />
            </button>

            {/* Edit & Delete (show on hover) */}
            <div className="flex items-center gap-0.5">
              <button
                onClick={() => requireFollow(() => setIsEditing(true))}
                className="p-1 text-white/8 hover:text-white/40 rounded opacity-0 group-hover:opacity-100 transition-all"
                title="Edit question"
              >
                <Pencil className="w-3 h-3" />
              </button>
              <button
                onClick={() => requireFollow(() => deleteQuestion(topicId, subTopicId, question.id))}
                className="p-1 text-white/8 hover:text-red-400 rounded opacity-0 group-hover:opacity-100 transition-all"
                title="Delete question"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </div>

      {/* Notes panel */}
      {showNotes && (
        <div className="mx-3 mt-1 mb-2 p-3 glass-strong rounded-xl animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-white/40">Notes</span>
            <div className="flex gap-1">
              <button
                onClick={handleSaveNotes}
                className="p-1 text-emerald-400 hover:bg-emerald-400/10 rounded transition-colors"
                title="Save notes"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setShowNotes(false)}
                className="p-1 text-white/30 hover:bg-white/5 rounded transition-colors"
                title="Close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <textarea
            value={notesValue}
            onChange={(e) => setNotesValue(e.target.value)}
            placeholder="Add your notes here..."
            className="w-full px-3 py-2 bg-white/[0.04] border border-white/10 rounded-lg text-sm text-white/70 placeholder:text-white/20 focus:outline-none focus:border-white/20 resize-none min-h-[60px]"
            rows={3}
          />
        </div>
        )}

        {/* Follow prompt toast */}
        {showFollowPrompt && (
          <div className="mx-3 mt-1 mb-2 px-3 py-2 bg-orange-500/15 border border-orange-500/30 rounded-lg text-xs text-orange-400 font-medium animate-fade-in">
            Please follow this sheet first to interact with questions.
          </div>
        )}
    </div>
  );
}
