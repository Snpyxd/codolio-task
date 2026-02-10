import { NextResponse } from "next/server";
import { sampleData } from "@/lib/sample-data";
import { Topic, SubTopic, Question, SheetData } from "@/lib/types";

// In-memory store (no database)
let store: SheetData = JSON.parse(JSON.stringify(sampleData));
let nextId = 1000;

function genId(prefix: string) {
  return `${prefix}-${++nextId}`;
}

// GET /api/sheet - Get full sheet data
export async function GET() {
  return NextResponse.json(store);
}

// POST /api/sheet - Handle all mutations via action field
export async function POST(request: Request) {
  const body = await request.json();
  const { action } = body;

  switch (action) {
    // Topics
    case "addTopic": {
      const topic: Topic = { id: genId("topic"), name: body.name, subTopics: [] };
      store.topics.push(topic);
      return NextResponse.json(topic, { status: 201 });
    }
    case "editTopic": {
      const t = store.topics.find((t) => t.id === body.topicId);
      if (!t) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      t.name = body.name;
      return NextResponse.json(t);
    }
    case "deleteTopic": {
      const idx = store.topics.findIndex((t) => t.id === body.topicId);
      if (idx === -1) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      store.topics.splice(idx, 1);
      return NextResponse.json({ success: true });
    }
    case "reorderTopics": {
      const { oldIndex, newIndex } = body;
      const [removed] = store.topics.splice(oldIndex, 1);
      store.topics.splice(newIndex, 0, removed);
      return NextResponse.json({ success: true });
    }

    // Sub-topics
    case "addSubTopic": {
      const topic = store.topics.find((t) => t.id === body.topicId);
      if (!topic) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      const sub: SubTopic = { id: genId("sub"), name: body.name, questions: [] };
      topic.subTopics.push(sub);
      return NextResponse.json(sub, { status: 201 });
    }
    case "editSubTopic": {
      const topic2 = store.topics.find((t) => t.id === body.topicId);
      if (!topic2) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      const st = topic2.subTopics.find((s) => s.id === body.subTopicId);
      if (!st) return NextResponse.json({ error: "SubTopic not found" }, { status: 404 });
      st.name = body.name;
      return NextResponse.json(st);
    }
    case "deleteSubTopic": {
      const topic3 = store.topics.find((t) => t.id === body.topicId);
      if (!topic3) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      const stIdx = topic3.subTopics.findIndex((s) => s.id === body.subTopicId);
      if (stIdx === -1) return NextResponse.json({ error: "SubTopic not found" }, { status: 404 });
      topic3.subTopics.splice(stIdx, 1);
      return NextResponse.json({ success: true });
    }
    case "reorderSubTopics": {
      const topic4 = store.topics.find((t) => t.id === body.topicId);
      if (!topic4) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      const [removedSt] = topic4.subTopics.splice(body.oldIndex, 1);
      topic4.subTopics.splice(body.newIndex, 0, removedSt);
      return NextResponse.json({ success: true });
    }

    // Questions
    case "addQuestion": {
      const topic5 = store.topics.find((t) => t.id === body.topicId);
      if (!topic5) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      const sub5 = topic5.subTopics.find((s) => s.id === body.subTopicId);
      if (!sub5) return NextResponse.json({ error: "SubTopic not found" }, { status: 404 });
      const q: Question = { id: genId("q"), ...body.question };
      sub5.questions.push(q);
      return NextResponse.json(q, { status: 201 });
    }
    case "editQuestion": {
      const topic6 = store.topics.find((t) => t.id === body.topicId);
      if (!topic6) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      const sub6 = topic6.subTopics.find((s) => s.id === body.subTopicId);
      if (!sub6) return NextResponse.json({ error: "SubTopic not found" }, { status: 404 });
      const qIdx = sub6.questions.findIndex((q) => q.id === body.questionId);
      if (qIdx === -1) return NextResponse.json({ error: "Question not found" }, { status: 404 });
      sub6.questions[qIdx] = { ...sub6.questions[qIdx], ...body.updates };
      return NextResponse.json(sub6.questions[qIdx]);
    }
    case "deleteQuestion": {
      const topic7 = store.topics.find((t) => t.id === body.topicId);
      if (!topic7) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      const sub7 = topic7.subTopics.find((s) => s.id === body.subTopicId);
      if (!sub7) return NextResponse.json({ error: "SubTopic not found" }, { status: 404 });
      const qIdx2 = sub7.questions.findIndex((q) => q.id === body.questionId);
      if (qIdx2 === -1) return NextResponse.json({ error: "Question not found" }, { status: 404 });
      sub7.questions.splice(qIdx2, 1);
      return NextResponse.json({ success: true });
    }
    case "toggleQuestion": {
      const topic8 = store.topics.find((t) => t.id === body.topicId);
      if (!topic8) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      const sub8 = topic8.subTopics.find((s) => s.id === body.subTopicId);
      if (!sub8) return NextResponse.json({ error: "SubTopic not found" }, { status: 404 });
      const q8 = sub8.questions.find((q) => q.id === body.questionId);
      if (!q8) return NextResponse.json({ error: "Question not found" }, { status: 404 });
      q8.isCompleted = !q8.isCompleted;
      return NextResponse.json(q8);
    }
    case "reorderQuestions": {
      const topic9 = store.topics.find((t) => t.id === body.topicId);
      if (!topic9) return NextResponse.json({ error: "Topic not found" }, { status: 404 });
      const sub9 = topic9.subTopics.find((s) => s.id === body.subTopicId);
      if (!sub9) return NextResponse.json({ error: "SubTopic not found" }, { status: 404 });
      const [removedQ] = sub9.questions.splice(body.oldIndex, 1);
      sub9.questions.splice(body.newIndex, 0, removedQ);
      return NextResponse.json({ success: true });
    }

    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
}
