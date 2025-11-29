import { AddNoteToBudgetCommand } from '../domain/add-note.command';

/**
 * Lightweight example handler that demonstrates consuming
 * an `AddNoteToBudgetCommand` and performing a side-effect.
 *
 * This is intentionally simple and logs the payload; replace with
 * a real implementation when wiring into application services.
 */
export class AddNoteHandler {
  /**
   * Handles the command. Current implementation logs the command details.
   * @param command - Command carrying note details
   */
  async execute(command: AddNoteToBudgetCommand): Promise<void> {
    console.log(
      `Adding note to budget ${command.budgetId}: ${command.content} by ${command.createdBy} at ${command.createdAt}`
    );
  }
}
