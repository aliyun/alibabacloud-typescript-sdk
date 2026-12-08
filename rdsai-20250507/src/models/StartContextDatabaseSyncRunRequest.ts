// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartContextDatabaseSyncRunRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotence token.
   * 
   * @example
   * sync-connection-20260923-001
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether the run is a dry run.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether to force a resynchronization. Default value: false. If set to true, the system skips the change comparison between the source document and the local synchronization snapshot, and re-exports and uploads writable documents, which consumes the export quota of the source platform. The knowledge base document status check is not skipped. This parameter takes effect only for the current run. Retries of failed runs do not inherit this flag. This parameter has no actual effect when DryRun is set to true. This parameter is involved in idempotence verification. Changing the Force value for the same ClientToken returns an idempotence conflict error.
   */
  force?: boolean;
  /**
   * @remarks
   * The job ID, which is a system-generated UUID.
   * 
   * This parameter is required.
   * 
   * @example
   * 550e8400-e29b-41d4-a716-446655440000
   */
  jobId?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ws-as1llqmkol****
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      force: 'Force',
      jobId: 'JobId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      force: 'boolean',
      jobId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

