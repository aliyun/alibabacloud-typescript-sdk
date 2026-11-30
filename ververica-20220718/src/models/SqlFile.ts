// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SqlFile extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to run the query script in batch mode.
   * 
   * @deprecated
   */
  batchMode?: string;
  /**
   * @remarks
   * The description of the query script file.
   * 
   * @example
   * Order data query script
   */
  description?: string;
  /**
   * @remarks
   * The name of the query script. This field is required when you create a SqlFile.
   * 
   * @example
   * orders-query
   */
  name?: string;
  /**
   * @remarks
   * The name of the project workspace.
   * 
   * @example
   * test-flink-bigdata-default
   */
  namespace?: string;
  /**
   * @remarks
   * The ID of the parent folder. This field is required when you create a SqlFile.
   * 
   * @example
   * 95c0787c-408f-4e1f-88ba-ef0a84a2c2ee
   */
  parentId?: string;
  /**
   * @remarks
   * The session cluster used to run the query script. This field is required when you create a SqlFile.
   * 
   * @example
   * test-session
   */
  sessionClusterName?: string;
  /**
   * @remarks
   * The unique ID of the query script file.
   * 
   * @example
   * sql-f-abc123xyz
   */
  sqlFileId?: string;
  /**
   * @remarks
   * The SQL script. This field is required when you create a SqlFile.
   * 
   * @example
   * SELECT * FROM orders;
   */
  sqlScript?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 710d6a64d8****
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      batchMode: 'batchMode',
      description: 'description',
      name: 'name',
      namespace: 'namespace',
      parentId: 'parentId',
      sessionClusterName: 'sessionClusterName',
      sqlFileId: 'sqlFileId',
      sqlScript: 'sqlScript',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchMode: 'string',
      description: 'string',
      name: 'string',
      namespace: 'string',
      parentId: 'string',
      sessionClusterName: 'string',
      sqlFileId: 'string',
      sqlScript: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

