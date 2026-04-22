# MCP Overview

## Definition
Mastra supports the Model Context Protocol (MCP), an open standard for connecting AI agents to external tools and resources. It acts as a universal plugin system, allowing agents to call tools regardless of language or hosting environment.

## Key Concepts
- MCP enables agents to access external tools and data
- Works across different programming languages and environments
- Can be used to both consume and expose tools

## MCP Classes

### MCPClient
The MCPClient connects to one or more MCP servers and allows agents to:
- Access tools
- Retrieve resources
- Use prompts
- Handle elicitation requests

### MCPServer
The MCPServer exposes Mastra components to external systems, including:
- Agents
- Tools
- Workflows
- Prompts and resources

## Installing MCP
To use MCP in a project, install the package:
npm install @mastra/mcp@latest


## Configuring MCPClient
MCPClient connects to external servers using either:
- A command (for local servers)
- A URL (for remote servers)

Each server must define one of these.

## Using MCPClient with an Agent
Agents can use MCP tools by calling:

- `listTools()` → loads tools at initialization
- These tools are then available for the agent to use during execution

## Tool Approval
MCP allows requiring human approval before executing tools:
- Set `requireToolApproval: true`
- Can also define dynamic approval logic per request

## Configuring MCPServer
MCPServer exposes your Mastra app to external systems:
- Makes agents, tools, and workflows accessible
- Works over HTTP(S)
- Can be used by any MCP-compatible client

## Registering MCPServer
To make an MCP server available, register it in the Mastra instance:
- Add it under `mcpServers` in the main configuration

## Static vs Dynamic Tools

### Static Tools
- Loaded using `listTools()`
- Configuration is fixed
- Best for single-user or CLI setups

### Dynamic Tools
- Loaded using `listToolsets()`
- Configuration can change per user/request
- Useful for multi-user applications

## Use Cases
- Connecting agents to external APIs (e.g., weather, Wikipedia)
- Building plugin-like systems for AI agents
- Sharing tools and agents across systems

## Summary
MCP enables seamless integration between agents and external tools by providing a standardized interface for communication, discovery, and execution.