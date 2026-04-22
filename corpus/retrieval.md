# Retrieval

## Definition
Retrieval is the process of finding the most relevant document chunks for a given query.

## How Retrieval Works
1. Convert query into an embedding
2. Compare with stored embeddings
3. Return top-k most similar results

## Top-K Retrieval
- Returns the top K most relevant chunks
- Common default is 3–5 results

## Importance in RAG
- Determines what context the model sees
- Directly affects answer quality

## Challenges
- Irrelevant chunks reduce accuracy
- Poor embeddings lead to bad matches

## Summary
Retrieval selects the most relevant information from stored data to help generate accurate answers.