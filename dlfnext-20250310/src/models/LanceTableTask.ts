// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LanceTableTask extends $dara.Model {
  /**
   * @remarks
   * The Lance branch name. It is empty for the main branch.
   * 
   * @example
   * regression/child
   */
  branch?: string;
  /**
   * @remarks
   * LANCE catalog ID
   * 
   * @example
   * clg-lance-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  /**
   * @remarks
   * Specifies whether periodic small file compaction is enabled.
   */
  compactEnabled?: boolean;
  /**
   * @remarks
   * The JSON object where both keys and values are strings. An empty object {} is returned when not configured.
   * 
   * @example
   * {}
   */
  config?: { [key: string]: string };
  /**
   * @remarks
   * The configuration version. This value must be passed when updating or deleting.
   * 
   * @example
   * 1
   */
  configVersion?: number;
  /**
   * @remarks
   * The Morax job deployment ID. It is empty when the job has not been submitted.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  deploymentId?: string;
  /**
   * @remarks
   * Specifies whether the nextRunAt time has been reached based on the current database time. This does not indicate that the job has started.
   */
  due?: boolean;
  /**
   * @remarks
   * Specifies whether periodic index building is enabled.
   */
  indexEnabled?: boolean;
  /**
   * @remarks
   * The maintenance interval in seconds.
   * 
   * @example
   * 3600
   */
  intervalSeconds?: number;
  /**
   * @remarks
   * The Lance namespace. It is case-sensitive and can be up to 2,048 characters in length. An empty string indicates the root namespace. Multiple levels are separated by $.
   * 
   * @example
   * default
   */
  namespaceName?: string;
  /**
   * @remarks
   * The next allowed scheduling time in Unix epoch milliseconds.
   * 
   * @example
   * 1704070800000
   */
  nextRunAt?: number;
  /**
   * @remarks
   * The execution status. SUSPEND indicates idle, and RUNNING indicates that the job is being submitted or tracked.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The Lance table name. It is case-sensitive and can be up to 2,048 characters in length, excluding the .lance suffix.
   * 
   * @example
   * documents
   */
  tableName?: string;
  /**
   * @remarks
   * The OSS URI of the Lance dataset.
   * 
   * @example
   * oss://example-bucket/path/documents.lance
   */
  tableUri?: string;
  /**
   * @remarks
   * The last update time in Unix epoch milliseconds.
   * 
   * @example
   * 1704067200000
   */
  updatedAt?: number;
  static names(): { [key: string]: string } {
    return {
      branch: 'branch',
      catalogId: 'catalogId',
      compactEnabled: 'compactEnabled',
      config: 'config',
      configVersion: 'configVersion',
      deploymentId: 'deploymentId',
      due: 'due',
      indexEnabled: 'indexEnabled',
      intervalSeconds: 'intervalSeconds',
      namespaceName: 'namespaceName',
      nextRunAt: 'nextRunAt',
      status: 'status',
      tableName: 'tableName',
      tableUri: 'tableUri',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      branch: 'string',
      catalogId: 'string',
      compactEnabled: 'boolean',
      config: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      configVersion: 'number',
      deploymentId: 'string',
      due: 'boolean',
      indexEnabled: 'boolean',
      intervalSeconds: 'number',
      namespaceName: 'string',
      nextRunAt: 'number',
      status: 'string',
      tableName: 'string',
      tableUri: 'string',
      updatedAt: 'number',
    };
  }

  validate() {
    if(this.config) {
      $dara.Model.validateMap(this.config);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

