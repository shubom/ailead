const { ChromaClient } = require('chromadb');
const logger = require('../utils/logger');

// Initialize Chroma Client
// In Docker, this would be 'http://chroma:8000'
const client = new ChromaClient({
    path: process.env.CHROMA_URL || "http://localhost:8000"
});

/**
 * Memory Service using ChromaDB for Long-term RAG
 */
const memoryService = {
  /**
   * Store interaction in Vector DB
   */
  store: async (orgId, dealId, text, metadata = {}) => {
    try {
      const collectionName = `org_${orgId}`;
      let collection;
      
      try {
        collection = await client.getCollection({ name: collectionName });
      } catch (e) {
        collection = await client.createCollection({ name: collectionName });
      }

      await collection.add({
        ids: [`${dealId}_${Date.now()}`],
        metadatas: [{ ...metadata, dealId, orgId, timestamp: new Date().toISOString() }],
        documents: [text],
      });

      logger.info(`Memory stored in ChromaDB for Org: ${orgId}`);
    } catch (error) {
      logger.error(`ChromaDB Store Error: ${error.message}`);
    }
  },

  /**
   * Retrieve relevant context using Semantic Search
   */
  retrieve: async (orgId, queryText, limit = 3) => {
    try {
      const collectionName = `org_${orgId}`;
      const collection = await client.getCollection({ name: collectionName });
      
      const results = await collection.query({
        queryTexts: [queryText],
        nResults: limit,
      });

      // Combine relevant documents into a context string
      return results.documents[0].join('\n---\n');
    } catch (error) {
      logger.error(`ChromaDB Retrieve Error (likely no collection yet): ${error.message}`);
      return ""; // Fallback to no context
    }
  }
};

module.exports = memoryService;
