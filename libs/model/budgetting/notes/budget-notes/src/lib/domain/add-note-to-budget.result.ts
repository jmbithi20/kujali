/**
 * Result returned by the add-note operation.
 * Contains a success flag and an optional user-facing message.
 */
export class AddNoteToBudgetResult {
  /**
   * @param success - True when the add-note operation succeeded
   * @param message - Optional message with details or error information
   */
  constructor(public success: boolean, public message?: string) {}
}
