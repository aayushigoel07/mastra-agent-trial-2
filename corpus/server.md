# Server Overview

## Definition
Mastra runs as an HTTP server that exposes agents, workflows, and other functionality as API endpoints. It handles request routing, middleware, authentication, and streaming responses.

## Architecture
Mastra uses Hono as its underlying HTTP server framework. When you build a Mastra app, it generates a Hono-based server inside the `.mastra` directory.

## Core Features
- API endpoints for agents and workflows
- Custom API routes and middleware
- Authentication support
- Request context for dynamic behavior
- Streaming responses with data redaction

## Configuration
The server is configured in the Mastra constructor using a server object.

Key options include:
- Port (default: 4111 or environment variable)
- Host (default: localhost)

## Middleware
Middleware allows you to:
- Authenticate users
- Log requests
- Handle CORS
- Inject request-specific context

## Custom API Routes
You can extend the server with custom endpoints that interact with agents, tools, and workflows.

## Request Context
Request context allows passing dynamic values to agents and tools during runtime, enabling more flexible behavior.

## Server Adapters
Mastra can run with different server frameworks:
- Hono (default)
- Express
- Custom adapters

## Client SDK
Mastra provides a client SDK for interacting with agents, workflows, and tools from frontend or backend applications.

## Authentication
Supports multiple authentication providers, including:
- JWT
- Clerk
- Supabase
- Firebase
- Auth0
- WorkOS

## REST API
Mastra automatically exposes REST endpoints for all registered components.

- OpenAPI specification provides endpoint details
- Swagger UI allows interactive testing

## Streaming and Security
- Supports streaming responses
- Automatically redacts sensitive data such as:
  - System prompts
  - Tool definitions
  - API keys

## OpenAI-Compatible APIs
Mastra provides OpenAI-compatible routes:
- Responses API
- Conversations API

Features include:
- Streaming
- Tool calling
- Conversation memory
- Model override per request

## Limitations
- Some features are experimental
- OpenAPI and Swagger are disabled in production by default

## Summary
Mastra’s server provides a flexible and secure HTTP layer for exposing AI agents, workflows, and tools, with support for customization, authentication, and real-time streaming.