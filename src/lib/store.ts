import { create } from "zustand";
import { Topic, SubTopic, Question, SheetData } from "./types";
import { sampleData } from "./sample-data";

let nextId = 100;
function genId(prefix: string) {
  return `${prefix}-${++nextId}`;
}

interface SheetStore extends SheetData {
  isFollowing: boolean;
  toggleFollow: () => void;
  searchQuery: string;
  filterDifficulty: string;
  setSearchQuery: (q: string) => void;
  setFilterDifficulty: (d: string) => void;

  // Topics
  addTopic: (name: string) => void;
  editTopic: (topicId: string, name: string) => void;
  deleteTopic: (topicId: string) => void;
  reorderTopics: (oldIndex: number, newIndex: number) => void;

  // Sub-topics
  addSubTopic: (topicId: string, name: string) => void;
  editSubTopic: (topicId: string, subTopicId: string, name: string) => void;
  deleteSubTopic: (topicId: string, subTopicId: string) => void;
  reorderSubTopics: (topicId: string, oldIndex: number, newIndex: number) => void;

  // Questions
  addQuestion: (topicId: string, subTopicId: string, question: Omit<Question, "id">) => void;
  editQuestion: (topicId: string, subTopicId: string, questionId: string, question: Partial<Question>) => void;
  deleteQuestion: (topicId: string, subTopicId: string, questionId: string) => void;
  toggleQuestion: (topicId: string, subTopicId: string, questionId: string) => void;
  toggleFavorite: (topicId: string, subTopicId: string, questionId: string) => void;
  updateNotes: (topicId: string, subTopicId: string, questionId: string, notes: string) => void;
  reorderQuestions: (topicId: string, subTopicId: string, oldIndex: number, newIndex: number) => void;
}

function arrayMove<T>(arr: T[], from: number, to: number): T[] {
  const result = [...arr];
  const [removed] = result.splice(from, 1);
  result.splice(to, 0, removed);
  return result;
}

export const useSheetStore = create<SheetStore>((set) => ({
  ...sampleData,
  isFollowing: false,
  toggleFollow: () => set((s) => ({ isFollowing: !s.isFollowing })),
  searchQuery: "",
  filterDifficulty: "",

  setSearchQuery: (q) => set({ searchQuery: q }),
  setFilterDifficulty: (d) => set({ filterDifficulty: d }),

  addTopic: (name) =>
    set((s) => ({
      topics: [...s.topics, { id: genId("topic"), name, subTopics: [] }],
    })),

  editTopic: (topicId, name) =>
    set((s) => ({
      topics: s.topics.map((t) => (t.id === topicId ? { ...t, name } : t)),
    })),

  deleteTopic: (topicId) =>
    set((s) => ({
      topics: s.topics.filter((t) => t.id !== topicId),
    })),

  reorderTopics: (oldIndex, newIndex) =>
    set((s) => ({ topics: arrayMove(s.topics, oldIndex, newIndex) })),

  addSubTopic: (topicId, name) =>
    set((s) => ({
      topics: s.topics.map((t) =>
        t.id === topicId
          ? { ...t, subTopics: [...t.subTopics, { id: genId("sub"), name, questions: [] }] }
          : t
      ),
    })),

  editSubTopic: (topicId, subTopicId, name) =>
    set((s) => ({
      topics: s.topics.map((t) =>
        t.id === topicId
          ? {
              ...t,
              subTopics: t.subTopics.map((st) => (st.id === subTopicId ? { ...st, name } : st)),
            }
          : t
      ),
    })),

  deleteSubTopic: (topicId, subTopicId) =>
    set((s) => ({
      topics: s.topics.map((t) =>
        t.id === topicId
          ? { ...t, subTopics: t.subTopics.filter((st) => st.id !== subTopicId) }
          : t
      ),
    })),

  reorderSubTopics: (topicId, oldIndex, newIndex) =>
    set((s) => ({
      topics: s.topics.map((t) =>
        t.id === topicId ? { ...t, subTopics: arrayMove(t.subTopics, oldIndex, newIndex) } : t
      ),
    })),

  addQuestion: (topicId, subTopicId, question) =>
    set((s) => ({
      topics: s.topics.map((t) =>
        t.id === topicId
          ? {
              ...t,
              subTopics: t.subTopics.map((st) =>
                st.id === subTopicId
                  ? { ...st, questions: [...st.questions, { ...question, id: genId("q") }] }
                  : st
              ),
            }
          : t
      ),
    })),

  editQuestion: (topicId, subTopicId, questionId, updates) =>
    set((s) => ({
      topics: s.topics.map((t) =>
        t.id === topicId
          ? {
              ...t,
              subTopics: t.subTopics.map((st) =>
                st.id === subTopicId
                  ? {
                      ...st,
                      questions: st.questions.map((q) =>
                        q.id === questionId ? { ...q, ...updates } : q
                      ),
                    }
                  : st
              ),
            }
          : t
      ),
    })),

  deleteQuestion: (topicId, subTopicId, questionId) =>
    set((s) => ({
      topics: s.topics.map((t) =>
        t.id === topicId
          ? {
              ...t,
              subTopics: t.subTopics.map((st) =>
                st.id === subTopicId
                  ? { ...st, questions: st.questions.filter((q) => q.id !== questionId) }
                  : st
              ),
            }
          : t
      ),
    })),

    toggleQuestion: (topicId, subTopicId, questionId) =>
      set((s) => ({
        topics: s.topics.map((t) =>
          t.id === topicId
            ? {
                ...t,
                subTopics: t.subTopics.map((st) =>
                  st.id === subTopicId
                    ? {
                        ...st,
                        questions: st.questions.map((q) =>
                          q.id === questionId ? { ...q, isCompleted: !q.isCompleted } : q
                        ),
                      }
                    : st
                ),
              }
            : t
        ),
      })),

    toggleFavorite: (topicId, subTopicId, questionId) =>
      set((s) => ({
        topics: s.topics.map((t) =>
          t.id === topicId
            ? {
                ...t,
                subTopics: t.subTopics.map((st) =>
                  st.id === subTopicId
                    ? {
                        ...st,
                        questions: st.questions.map((q) =>
                          q.id === questionId ? { ...q, isFavorited: !q.isFavorited } : q
                        ),
                      }
                    : st
                ),
              }
            : t
        ),
      })),

    updateNotes: (topicId, subTopicId, questionId, notes) =>
      set((s) => ({
        topics: s.topics.map((t) =>
          t.id === topicId
            ? {
                ...t,
                subTopics: t.subTopics.map((st) =>
                  st.id === subTopicId
                    ? {
                        ...st,
                        questions: st.questions.map((q) =>
                          q.id === questionId ? { ...q, notes } : q
                        ),
                      }
                    : st
                ),
              }
            : t
        ),
      })),

  reorderQuestions: (topicId, subTopicId, oldIndex, newIndex) =>
    set((s) => ({
      topics: s.topics.map((t) =>
        t.id === topicId
          ? {
              ...t,
              subTopics: t.subTopics.map((st) =>
                st.id === subTopicId
                  ? { ...st, questions: arrayMove(st.questions, oldIndex, newIndex) }
                  : st
              ),
            }
          : t
      ),
    })),
}));
