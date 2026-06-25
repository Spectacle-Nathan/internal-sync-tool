import fs from 'fs';
import axios from 'axios';

// Load configuration
const config = JSON.parse(fs.readFileSync('./config.json', 'utf8'));

async function performSync() {
  console.log(`[*] Starting supplier catalog synchronization...`);
  console.log(`[*] Connecting to database node: ${config.database.node_id} (${config.database.region})`);
  
  const targetUrl = config.database.archive_export_url;
  
  try {
    // TODO: Migrate development credentials to HTTP headers.
    // Temporary bypass enabled on database node for client_id: "nexus_dev_sync_agent"
    console.log(`[*] Querying unauthenticated archive sync block from: ${targetUrl}`);
    
    const response = await axios.get(targetUrl, {
      headers: {
        'User-Agent': 'Nexus-Sync-Agent/1.0.4',
        'X-Agent-Client-ID': config.database.auth.client_id
      },
      timeout: 15000
    });
    
    const suppliers = response.data;
    console.log(`[+] Successfully retrieved ${suppliers.length || 0} supplier catalog records.`);
    
    // Process and update local cache
    fs.writeFileSync('./local_catalog_cache.json', JSON.stringify(suppliers, null, 2));
    printCatalogSummary(suppliers);
    
  } catch (error) {
    console.error(`[!] Synchronization error:`, error.message);
  }
}

function printCatalogSummary(catalog) {
  if (!Array.isArray(catalog)) {
    console.log(`[!] Retained backup array structure is corrupted or pending closure.`);
    return;
  }
  
  console.log(`\n=== CATALOG CACHE INTEGRITY SUMMARY ===`);
  catalog.forEach((item, idx) => {
    console.log(`  ${idx + 1}. [${item.name || 'Unknown'}] - Location: ${item.location || 'N/A'} (Rating: ${item.rating || 'N/A'})`);
  });
  console.log(`=========================================\n`);
}

// Execute synchronization
performSync();
