# RAG (Retrieval-Augmented Generation)

## Definition
Retrieval-Augmented Generation (RAG) enhances LLM outputs by incorporating relevant context from external data sources. This improves accuracy and ensures responses are grounded in real information.

## Key Features
- Uses external documents as a knowledge source
- Improves factual accuracy
- Reduces hallucination
- Grounds responses in retrieved context

## How RAG Works
RAG follows a multi-step process:

1. Documents are processed and split into smaller chunks  
2. Each chunk is converted into an embedding (a numeric representation)  
3. Embeddings are stored in a vector database  
4. At query time, the system retrieves the most relevant chunks  
5. The LLM generates a response using the retrieved context  

## Document Processing
Documents are prepared before retrieval by:
- Splitting into chunks
- Applying chunking strategies (e.g., recursive, sliding window)
- Adding metadata if needed

This step ensures better retrieval performance.

## Embeddings
Embeddings convert text into vectors (numbers) so similarity can be measured.

- Each chunk becomes an embedding
- Queries are also converted into embeddings
- Similarity is used to find relevant content

## Vector Storage
Embeddings are stored in a vector database for fast retrieval.

Supported options include:
- pgvector
- Pinecone
- Qdrant
- MongoDB

## Retrieval
When a user asks a question:
- The query is embedded
- The system finds the most similar chunks (top-k)
- These chunks are passed to the LLM as context

## Example Workflow
1. Create document  
2. Chunk document  
3. Generate embeddings  
4. Store embeddings in vector database  
5. Query similar chunks at runtime  

## Benefits
- More accurate answers  
- Reduced hallucination  
- Ability to use private or custom data  

## Limitations
- Only as good as the provided documents  
- Requires proper chunking and embedding  
- Cannot answer questions outside the corpus  

## Summary
RAG allows AI systems to answer questions using external knowledge by retrieving relevant information and using it as context for generation.