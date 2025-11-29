---
title: Archived — Retrieval-Augmented Chat
sidebar_label: 'Archived — RAG Chat'
draft: true
---

## Retrieval-Augmented Chat (RAG)

This short page provides a local setup guide for the Retrieval-Augmented Chat demo used by the book. It is intended for developers who want to prototype how a knowledge base can be connected to a chat interface with retrieval for context.

### Overview
The RAG pattern uses an embedding store and a retriever to fetch relevant passages, then uses a language model to generate answers augmented by these passages.

### Local Setup (Developer)
1. Create an embeddings index (e.g., using FAISS or a cloud vector DB)
2. Provide a `docs` or `assets` dataset with a small set of passages.
3. Run the local chat server and retriever.

This page is a placeholder — expand it as needed with code samples and deployment instructions.
