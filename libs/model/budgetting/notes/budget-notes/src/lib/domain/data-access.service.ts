/**
 * Minimal data access service stub used by handlers in this module.
 *. This stub exists to make the domain code compile and
 * to serve as a lightweight integration/testing seam.
 */
export class DataAccessService {
  /**
   * Returns a repository-like object exposing persistence operations.
   * Current implementation provides a single `addNote` stub.
   */
  getRepository() {
    return {
      // minimal stub for addNote - real implementation should interact with DB
      /**
       * Persists a note for a given budget. This stub resolves it immediately.
       * @param budgetId - Target budget identifier
       * @param content - Note content
       * @param createdBy - Creator identifier
       * @param createdAt - Creation timestamp
       */
      async addNote(
        budgetId: string,
        content: string,
        createdBy: string,
        createdAt: Date
      ) {
        // noop stub: in tests this can be spied on or replaced
        return Promise.resolve();
      },
    };
  }
}
