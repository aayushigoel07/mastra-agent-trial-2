# Observability

## Definition
Mastra’s observability system provides visibility into agent runs, workflows, tool calls, and model interactions. It helps you understand what your application is doing and why.

## Core Components

### Tracing
- Records every operation as a timeline of spans
- Captures inputs, outputs, token usage, and timing
- Forms the foundation of observability

### Logging
- Stores structured log entries
- Automatically linked to traces
- Helps debug issues with context

### Metrics
- Derived automatically from traces
- Includes duration, token usage, and cost
- Requires no additional instrumentation

## When to Use Observability
- Debug unexpected agent behavior
- Monitor latency and performance
- Track token usage and cost
- Diagnose workflow failures
- Compare performance after changes

## How It Works

### Traces and Spans
- Each action creates a span
- Spans are grouped into traces
- Traces show the full lifecycle of a request

### Metrics Generation
- Metrics are extracted automatically from spans
- Includes timing and resource usage
- Powers dashboards in Mastra Studio

### Log Correlation
- Logs are linked to traces using IDs
- Includes trace ID and span ID
- Enables easy navigation between logs and traces

## Correlation
All observability signals share:
- Trace ID
- Span ID
- Entity type and name

This allows linking metrics, logs, and traces together.

## Setup
To enable observability:
- Install required packages
- Configure observability in the Mastra instance
- Use a storage backend for data persistence

## Storage
Different storage systems support different features:
- Traces and logs work with most backends
- Metrics require specialized storage (OLAP systems)

Examples:
- DuckDB for development
- ClickHouse for production

## Exporters
Observability data can be sent to:
- Local storage for development
- Cloud-based systems for monitoring

## Security
Sensitive data is automatically filtered:
- API keys
- Tokens
- Passwords

## Use Cases
- Debugging agent decisions
- Monitoring system performance
- Analyzing cost and usage
- Improving system reliability

## Summary
Observability in Mastra combines tracing, logging, and metrics to provide a complete view of system behavior, enabling debugging, monitoring, and optimization.