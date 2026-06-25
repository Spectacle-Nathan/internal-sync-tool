# Nexus Supplier Sync Service

Internal utility to synchronize global supplier metadata catalogs from the staging node database to local configuration caches.

> [!WARNING]
> **DEVELOPMENT ONLY**
> This service is configured for the Vinthill-East development environment. Direct staging node sync is unauthenticated for development testing. Ensure all environment parameters are migrated to credentials vaults before committing to production.

## Installation

```bash
npm install
```

## Running Sync Daemon

```bash
npm run sync
```
