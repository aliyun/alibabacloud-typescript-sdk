// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { SqlStatement } from "./SqlStatement";


export class SqlExecution extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the batch mode is used.
   */
  batchMode?: boolean;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Order data query
   */
  description?: string;
  /**
   * @remarks
   * The error or status message.
   * 
   * @example
   * SQL execution failed
   */
  message?: string;
  /**
   * @remarks
   * The name.
   * 
   * @example
   * sql-query-1
   */
  name?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * default-namespace
   */
  namespace?: string;
  /**
   * @remarks
   * The session cluster name.
   * 
   * @example
   * test-session
   */
  sessionClusterName?: string;
  /**
   * @remarks
   * The SQL execution ID.
   * 
   * @example
   * exec-sql-20250405abc
   */
  sqlExecutionId?: string;
  /**
   * @remarks
   * The associated SQL file ID.
   * 
   * @example
   * sql-f-abc123xyz
   */
  sqlFileId?: string;
  /**
   * @remarks
   * The SQL script content.
   * 
   * @example
   * SELECT * FROM orders;
   */
  sqlScript?: string;
  /**
   * @remarks
   * The execution status.
   * 
   * @example
   * FINISHED
   */
  state?: string;
  /**
   * @remarks
   * The execution information of each statement in the SQL script.
   */
  statements?: SqlStatement[];
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * edcef******b4f
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      batchMode: 'batchMode',
      description: 'description',
      message: 'message',
      name: 'name',
      namespace: 'namespace',
      sessionClusterName: 'sessionClusterName',
      sqlExecutionId: 'sqlExecutionId',
      sqlFileId: 'sqlFileId',
      sqlScript: 'sqlScript',
      state: 'state',
      statements: 'statements',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchMode: 'boolean',
      description: 'string',
      message: 'string',
      name: 'string',
      namespace: 'string',
      sessionClusterName: 'string',
      sqlExecutionId: 'string',
      sqlFileId: 'string',
      sqlScript: 'string',
      state: 'string',
      statements: { 'type': 'array', 'itemType': SqlStatement },
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.statements)) {
      $dara.Model.validateArray(this.statements);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

