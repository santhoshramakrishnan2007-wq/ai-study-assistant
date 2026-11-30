import { jsPDF } from 'jspdf';
import type { StudyContent } from '@/types';

const MARGIN = 20;
const PAGE_W = 210; // A4 in mm
const CONTENT_W = PAGE_W - MARGIN * 2;

interface Cursor {
  doc: jsPDF;
  y: number;
}

function ensureSpace(state: Cursor, needed: number): Cursor {
  if (state.y + needed > 280) {
    state.doc.addPage();
    return { doc: state.doc, y: MARGIN };
  }
  return state;
}

function heading(state: Cursor, text: string, size = 16): Cursor {
  state = ensureSpace(state, 16);
  state.doc.setFont('helvetica', 'bold');
  state.doc.setFontSize(size);
  state.doc.setTextColor(30, 41, 59);
  const lines = state.doc.splitTextToSize(text, CONTENT_W);
  state.doc.text(lines, MARGIN, state.y);
  state.y += lines.length * (size * 0.45) + 4;
  return state;
}

function body(
  state: Cursor,
  text: string,
  size = 11,
  r = 71,
  g = 85,
  b = 105
): Cursor {
  state = ensureSpace(state, 10);
  state.doc.setFont('helvetica', 'normal');
  state.doc.setFontSize(size);
  state.doc.setTextColor(r, g, b);
  const lines = state.doc.splitTextToSize(text, CONTENT_W);
  for (const line of lines) {
    state = ensureSpace(state, 7);
    state.doc.text(line, MARGIN, state.y);
    state.y += 5.5;
  }
  state.y += 2;
  return state;
}

function bullet(state: Cursor, text: string, size = 11): Cursor {
  state = ensureSpace(state, 10);
  state.doc.setFont('helvetica', 'normal');
  state.doc.setFontSize(size);
  state.doc.setTextColor(51, 65, 85);
  const lines = state.doc.splitTextToSize(text, CONTENT_W - 6);
  lines.forEach((line: string, i: number) => {
    state = ensureSpace(state, 7);
    if (i === 0) {
      state.doc.setFillColor(37, 99, 235);
      state.doc.circle(MARGIN + 1.5, state.y - 1.3, 1, 'F');
    }
    state.doc.text(line, MARGIN + 6, state.y);
    state.y += 5.5;
  });
  state.y += 1.5;
  return state;
}

export function exportToPdf(topic: string, content: StudyContent) {
  const doc = new jsPDF();
  let state: Cursor = { doc, y: MARGIN };

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(37, 99, 235);
  doc.text(content.notes.title, MARGIN, state.y);
  state.y += 12;
  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184);
  doc.text('Study Notes & Practice Questions', MARGIN, state.y);
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.8);
  doc.line(MARGIN, state.y + 3, PAGE_W - MARGIN, state.y + 3);
  state.y += 12;

  state = heading(state, 'Overview', 14);
  state = body(state, content.notes.definition);

  state = heading(state, 'Key Points', 14);
  for (const point of content.notes.keyPoints) {
    state = bullet(state, point);
  }
  state.y += 3;

  state = heading(state, 'Key Takeaways', 14);
  for (const t of content.notes.takeaways) {
    state = bullet(state, t);
  }
  state.y += 4;

  state = heading(state, 'Practice Questions', 16);
  content.questions.forEach((q, i) => {
    state = heading(state, `Q${i + 1}. ${q.question}`, 11.5);
    if (q.type === 'mcq') {
      const letters = ['A', 'B', 'C', 'D'];
      q.options.forEach((opt, j) => {
        state = body(state, `${letters[j]}) ${opt}`, 10, 100, 116, 139);
      });
    }
    state = body(state, `Answer: ${q.answer}`, 10, 21, 128, 61);
    state.y += 3;
  });

  const filename = `${topic.toLowerCase().replace(/[^a-z0-9]+/gi, '-')}-study-notes.pdf`;
  doc.save(filename);
}
