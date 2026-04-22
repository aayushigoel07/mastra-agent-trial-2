# Workspaces

## Definition
A Mastra workspace provides agents with a persistent environment to store files and execute commands. It enables interaction with the filesystem, running shell commands, and accessing indexed content.

## Key Features
- File storage (read, write, list, delete, copy, move, search)
- Command execution through a sandbox
- Semantic code inspection using language servers (LSP)
- Search capabilities (BM25, vector, hybrid)
- Reusable skills for agents

## When to Use Workspaces
Use a workspace when an agent needs:
- Access to local or cloud files
- Ability to run shell commands
- Code inspection capabilities
- Indexed search over content
- Reusable skill instructions

## How Workspaces Work
When a workspace is assigned to an agent:
- Mastra automatically provides relevant tools
- The agent can interact with files and execute commands
- Only configured features are exposed as tools

## Workspace Configuration

### Filesystem + Sandbox (Local)
- Provides both file operations and command execution
- Files written are immediately accessible to commands
- Best for local development

### Filesystem Only
- Allows file operations only
- No command execution

### Sandbox Only
- Allows command execution only
- No file tools

### Mounts + Sandbox
- Connects cloud storage to a sandbox
- Enables access to external storage systems
- Supports multiple storage providers

## Global vs Agent-Level Workspaces

### Global Workspace
- Set at the Mastra instance level
- Shared across all agents

### Agent-Level Workspace
- Defined per agent
- Overrides the global workspace

## Tool Configuration
Workspace tools can be configured to control behavior:

- Enable or disable tools
- Require approval before execution
- Enforce read-before-write for safety
- Customize tool names
- Limit output size

## Dynamic Tool Behavior
Tool settings can change based on context:
- Enable or disable tools dynamically
- Require approval for sensitive actions
- Adjust behavior based on request conditions

## Read-Before-Write Safety
- Prevents overwriting files without reading them first
- Ensures agents work with up-to-date content
- Detects external file changes before writing

## Output Handling
- Limits tool output to avoid exceeding model limits
- Truncates large outputs automatically
- Removes unnecessary formatting (e.g., terminal colors)

## Initialization
Workspaces can be initialized manually when needed:
- Creates required directories
- Prepares sandbox environment
- Sets up indexing if configured

## Use Cases
- Agents that modify or read files
- Development assistants that run commands
- Code analysis tools
- Systems requiring persistent state

## Summary
Workspaces extend agent capabilities by providing structured access to files, command execution, and advanced tooling, enabling more complex and interactive workflows.