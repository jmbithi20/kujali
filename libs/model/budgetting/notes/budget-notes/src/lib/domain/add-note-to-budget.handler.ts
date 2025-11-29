// libs/models/budgetting/budget-notes/src/lib/domain/add-note-to-budget.handler.ts

import { IcommandHandler } from '../domain/command-handler.interface';
import { AddNoteToBudgetCommand } from './add-note.command';
import { AddNoteToBudgetResult } from './add-note-to-budget.result';
import { DataAccessService } from './data-access.service';

/**
 * Handler that processes `AddNoteToBudgetCommand` requests.
 *
 * Responsibilities:
 * - Validate incoming command data
 * - Calls the data access layer to persist the note
 * - Returns an `AddNoteToBudgetResult` describing success or failure
 */
export class AddNoteToBudgetHandler
  implements IcommandHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult>
{
  /**
   * @param dataAccessService - Lightweight abstraction over persistence.
   */
  constructor(private dataAccessService: DataAccessService) {}

  /**
   * Executes the add-note command.
   * Performs a simple validation and delegates persistence to the repository.
   * @param command - Command containing the budget id, content and creator info
   * @returns AddNoteToBudgetResult indicating whether the operation succeeded
   */
  async execute(
    command: AddNoteToBudgetCommand
  ): Promise<AddNoteToBudgetResult> {
    // Basic validation
    if (!command.content || command.content.trim().length === 0) {
      return new AddNoteToBudgetResult(false, 'Note content cannot be empty.');
    }

    try {
      // Adds the note using the data access service
      await this.dataAccessService
        .getRepository()
        .addNote(
          command.budgetId,
          command.content,
          command.createdBy,
          command.createdAt
        );
      return new AddNoteToBudgetResult(true, 'Note added successfully.');
    } catch (error) {
      // Logs and return a failure result; the real implementation may
      // enriches the message or surface error details for diagnostics.
      console.error('Error adding note:', error);
      return new AddNoteToBudgetResult(false, 'Failed to add note.');
    }
  }
}
