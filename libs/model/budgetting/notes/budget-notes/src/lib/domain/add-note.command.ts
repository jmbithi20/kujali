/**
 * Command used to request adding a note to a budget.
 *
 * Instances of this class are simple DTOs carrying the necessary data
 * for handlers that implement the add-note behavior.
 */
export class AddNoteToBudgetCommand {
  /**
   * @param budgetId - Identifier of the budget to attach the note to
   * @param content - The textual content of the note
   * @param createdBy - User id or name who created the note
   * @param createdAt - Timestamp when the note was created
   */
  constructor(
    public readonly budgetId: string,
    public readonly content: string,
    public readonly createdBy: string,
    public readonly createdAt: Date
  ) {}
}
