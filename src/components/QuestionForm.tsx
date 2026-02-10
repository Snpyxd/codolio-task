"use client";

import React, { useState } from "react";
import { Question } from "@/lib/types";
import { useSheetStore } from "@/lib/store";
import { Check, X, Plus } from "lucide-react";

interface QuestionFormProps {
  topicId: string;
  subTopicId: string;
  question?: Question;
  onClose: () => void;
}

export function QuestionForm({ topicId, subTopicId, question, onClose }: QuestionFormProps) {
  const { addQuestion, editQuestion } = useSheetStore();
  const [title, setTitle] = useState(question?.title ?? "");
  const [difficulty, setDifficulty] = useState<"Easy" | "Medium" | "Hard">(question?.difficulty ?? "Medium");
  const [link, setLink] = useState(question?.link ?? "");
  const [videoLink, setVideoLink] = useState(question?.videoLink ?? "");
  const [platform, setPlatform] = useState(question?.platform ?? "LeetCode");
  const [tags, setTags] = useState<string[]>(question?.tags ?? []);
  const [tagInput, setTagInput] = useState("");

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    if (question) {
      editQuestion(topicId, subTopicId, question.id, {
        title: trimmedTitle,
        difficulty,
        link: link.trim(),
        videoLink: videoLink.trim(),
        platform: platform.trim(),
        tags,
      });
    } else {
      addQuestion(topicId, subTopicId, {
        title: trimmedTitle,
        difficulty,
        link: link.trim(),
        videoLink: videoLink.trim(),
        platform: platform.trim(),
        tags,
        isCompleted: false,
        isFavorited: false,
        notes: "",
      });
    }
    onClose();
  };

  const handleAddTag = () => {
    const t = tagInput.trim();
    if (t && !tags.includes(t)) {
      setTags([...tags, t]);
    }
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const difficultyOptions: Array<{ value: "Easy" | "Medium" | "Hard"; activeColor: string }> = [
    { value: "Easy", activeColor: "border-emerald-400/50 text-emerald-400 bg-emerald-400/10" },
    { value: "Medium", activeColor: "border-amber-400/50 text-amber-400 bg-amber-400/10" },
    { value: "Hard", activeColor: "border-red-400/50 text-red-400 bg-red-400/10" },
  ];

  return (
    <div className="mt-2 p-4 glass-strong rounded-xl space-y-3 animate-fade-in">
      <input
        autoFocus
        type="text"
        placeholder="Question title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        className="w-full px-3 py-2 glass-input rounded-xl text-sm text-white placeholder:text-white/20 focus:outline-none"
      />

      {/* Difficulty selector */}
      <div className="flex gap-2">
        {difficultyOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setDifficulty(opt.value)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
              difficulty === opt.value
                ? opt.activeColor
                : "border-white/8 text-white/25 bg-transparent hover:border-white/15 hover:text-white/40"
            }`}
          >
            {opt.value}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Problem link (URL)"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          className="flex-1 px-3 py-2 glass-input rounded-xl text-sm text-white placeholder:text-white/20 focus:outline-none"
        />
        <input
          type="text"
          placeholder="Platform"
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className="w-28 px-3 py-2 glass-input rounded-xl text-sm text-white placeholder:text-white/20 focus:outline-none"
        />
      </div>

      <input
        type="text"
        placeholder="YouTube video link (URL)"
        value={videoLink}
        onChange={(e) => setVideoLink(e.target.value)}
        className="w-full px-3 py-2 glass-input rounded-xl text-sm text-white placeholder:text-white/20 focus:outline-none"
      />

      {/* Tags */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-lg bg-white/[0.06] text-white/40 border border-white/[0.08]"
            >
              {tag}
              <button onClick={() => removeTag(tag)} className="text-white/20 hover:text-white/60">
                <X className="w-2.5 h-2.5" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add tag..."
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAddTag(); } }}
            className="flex-1 px-3 py-1.5 glass-input rounded-xl text-sm text-white placeholder:text-white/20 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddTag}
            className="flex items-center gap-1 px-3 py-1.5 glass text-white/40 text-xs font-medium rounded-xl hover:bg-white/10 transition-colors"
          >
            <Plus className="w-3 h-3" />
            Tag
          </button>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <button
          onClick={onClose}
          className="flex items-center gap-1.5 px-4 py-2 glass text-white/40 text-sm font-medium rounded-xl hover:bg-white/10 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="flex items-center gap-1.5 px-4 py-2 glass-button text-white text-sm font-medium rounded-xl active:scale-[0.98] transition-all"
        >
          <Check className="w-3.5 h-3.5" />
          {question ? "Save" : "Add"}
        </button>
      </div>
    </div>
  );
}
