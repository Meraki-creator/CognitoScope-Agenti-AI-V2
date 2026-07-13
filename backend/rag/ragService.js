import "dotenv/config";

import fs from "fs/promises";
import path from "path";

import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GEMINI_API_KEY,
  model: "gemini-embedding-001",
});

  

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 500,
  chunkOverlap: 100,
});
let vectorStore = null;

  export async function loadKnowledge() {
  const knowledgePath = path.join(
    process.cwd(),
    "knowledge"
  );

  const files = await fs.readdir(knowledgePath);

  const texts = [];

  for (const file of files) {
    if (!file.endsWith(".md")) continue;

    const content = await fs.readFile(
      path.join(knowledgePath, file),
      "utf8"
    );

    texts.push({
      file,
      content,
    });
  }

  const documents = [];

for (const text of texts) {
  const chunks = await splitter.createDocuments(
    [text.content],
    [
      {
        source: text.file,
      },
    ]
  );

  documents.push(...chunks);
}

return documents;
}


export async function createVectorStore() {

  if (vectorStore) {
    return vectorStore;
  }

  const documents = await loadKnowledge();

  vectorStore = await MemoryVectorStore.fromDocuments(
    documents,
    embeddings
  );

  

  return vectorStore;
}
export async function getRetriever() {

  const vectorStore =
    await createVectorStore();

  return vectorStore.asRetriever({
    k: 3,
  });

}
export async function retrieveKnowledge(query) {

  const retriever = await getRetriever();

  const docs = await retriever.invoke(query);

  return docs;

}