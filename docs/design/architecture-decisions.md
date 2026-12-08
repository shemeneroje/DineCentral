# Architecture Decision Records

## ADR-001: Multi-tenant shared database
Decision: use one PostgreSQL database with tenant-scoped rows.
Trade-off: simpler operations, but tenant isolation must be enforced consistently.

## ADR-002: Modular monolith
Decision: one FastAPI deployment with separated routers, services and repositories.
Trade-off: simpler deployment than microservices, with clear internal module boundaries.

## ADR-003: UTC timestamps and restaurant timezones
Decision: persist UTC timestamps and use each restaurant's IANA timezone for local scheduling.
