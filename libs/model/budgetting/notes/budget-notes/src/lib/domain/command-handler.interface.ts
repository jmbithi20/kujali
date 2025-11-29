/**
 * Generic interface for command handlers.
 *
 * Tcommand: Type of the command object the handler accepts.
 * TResult: Type returned by the handler when executing the command (defaults to `void`).
 */
export interface IcommandHandler<Tcommand, TResult = void> {
  /**
   * Executes the provided command and return a result or void.
   * @param command - The command object containing required data for the operation.
   */
  execute(command: Tcommand): Promise<TResult>;
}
