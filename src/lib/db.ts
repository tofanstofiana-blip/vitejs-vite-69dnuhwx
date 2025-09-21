import {
  db,
  DB_ID,
  COLL_DOCS,
  COLL_REFS,
  COLL_RUBRIC_TEACHER,
  COLL_RUBRIC_PRINCIPAL,
  storage,
  BUCKET_EVIDENCE,
} from './appwrite';
import { ID, Query, Permission, Role } from 'appwrite';

export type TeachDoc = {
  userId: string;
  role: string;
  level: string;
  dateISO: string;
  classname?: string;
  className?: string;
  topic: string;
  goals: string;
  materials: string;
  hasDocs: boolean;
  fileIds?: string[];
  periodKey: string;
  periodLabel: string;
};
export type Reflection = {
  userId: string;
  role: string;
  level: string;
  dateISO: string;
  sessionTitle: string;
  rating: number;
  notes: string;
  periodKey: string;
  periodLabel: string;
};
export type RubricScores = { [key: string]: number };
export type RubricTeacher = {
  evaluatorId: string;
  teacherName: string;
  level: string;
  dateISO: string;
  periodKey: string;
  periodLabel: string;
  scores: RubricScores;
  avg: number;
  notes?: string;
};
export type RubricPrincipal = {
  evaluatorId: string;
  principalName: string;
  level: string;
  dateISO: string;
  periodKey: string;
  periodLabel: string;
  scores: RubricScores;
  avg: number;
  notes?: string;
};

function userPerms(userId: string) {
  return [
    Permission.read(Role.user(userId)),
    Permission.write(Role.user(userId)),
    Permission.update(Role.user(userId)),
    Permission.delete(Role.user(userId)),
  ];
}

// ---------- Teach Docs ----------
export async function addTeachDoc(payload: TeachDoc, ownerId: string) {
  return db.createDocument(
    DB_ID,
    COLL_DOCS,
    ID.unique(),
    payload,
    userPerms(ownerId)
  );
}
export async function listTeachDocs(userId: string) {
  return db.listDocuments(DB_ID, COLL_DOCS, [
    Query.equal('userId', userId),
    Query.orderDesc('$createdAt'),
  ]);
}

// ---------- Reflections ----------
export async function addReflection(payload: Reflection, ownerId: string) {
  return db.createDocument(
    DB_ID,
    COLL_REFS,
    ID.unique(),
    payload,
    userPerms(ownerId)
  );
}
export async function listReflections(userId: string) {
  return db.listDocuments(DB_ID, COLL_REFS, [
    Query.equal('userId', userId),
    Query.orderDesc('$createdAt'),
  ]);
}

// ---------- Rubric ----------
export async function addRubricTeacher(
  payload: RubricTeacher,
  ownerId: string
) {
  return db.createDocument(
    DB_ID,
    COLL_RUBRIC_TEACHER,
    ID.unique(),
    { ...payload, scores: JSON.stringify(payload.scores) },
    userPerms(ownerId)
  );
}
export async function listRubricTeacher(teacherName: string) {
  return db.listDocuments(DB_ID, COLL_RUBRIC_TEACHER, [
    Query.equal('teacherName', teacherName),
    Query.orderAsc('dateISO'),
  ]);
}

export async function addRubricPrincipal(
  payload: RubricPrincipal,
  ownerId: string
) {
  return db.createDocument(
    DB_ID,
    COLL_RUBRIC_PRINCIPAL,
    ID.unique(),
    { ...payload, scores: JSON.stringify(payload.scores) },
    userPerms(ownerId)
  );
}
export async function listRubricPrincipal(principalName: string) {
  return db.listDocuments(DB_ID, COLL_RUBRIC_PRINCIPAL, [
    Query.equal('principalName', principalName),
    Query.orderAsc('dateISO'),
  ]);
}

// ---------- Storage ----------
export async function uploadEvidence(file: File) {
  if (!BUCKET_EVIDENCE) {
    throw new Error(
      'Bucket evidence belum dikonfigurasi (VITE_BUCKET_EVIDENCE_ID kosong).'
    );
  }
  const res = await storage.createFile(BUCKET_EVIDENCE, ID.unique(), file);
  return res.$id;
}
