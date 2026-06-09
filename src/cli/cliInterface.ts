import { addItem } from '../services/addItem';
import { listItems } from '../services/listItems';
import { completeItem } from '../services/completeItem';
import { deleteItem } from '../services/deleteItem';
import { editItem } from '../services/editItem';
import { filterItems } from '../services/filterItems';
import { searchItems } from '../services/searchItems';
import { sortItems } from '../services/sortItems';
import { readItems, writeItems } from '../services/jsonPersistence';
import { getStatistics } from '../services/statistics';
import { logger } from '../utils/logger';

export function cliInterface(args: string[]): void {
  if (args.length === 0) {
    logger.info('No command provided. Use --help for usage.');
    return;
  }

  const command = args[0];
  const commandArgs = args.slice(1);

  switch (command) {
    case 'add':
      logger.info('Add command received');
      break;
    case 'list':
      logger.info('List command received');
      break;
    case 'complete':
      logger.info('Complete command received');
      break;
    case 'delete':
      logger.info('Delete command received');
      break;
    case 'edit':
      logger.info('Edit command received');
      break;
    case 'filter':
      logger.info('Filter command received');
      break;
    case 'search':
      logger.info('Search command received');
      break;
    case 'sort':
      logger.info('Sort command received');
      break;
    case 'stats':
      logger.info('Statistics command received');
      break;
    default:
      logger.error(`Unknown command: ${command}`);
  }
}
