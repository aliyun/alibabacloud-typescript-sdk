// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LanceTableTask extends $dara.Model {
  /**
   * @example
   * regression/child
   */
  branch?: string;
  /**
   * @example
   * clg-lance-0123456789abcdef0123456789abcdef
   */
  catalogId?: string;
  compactEnabled?: boolean;
  /**
   * @remarks
   * JSON object，键和值均为字符串；未配置时返回空对象 {}。
   */
  config?: { [key: string]: string };
  /**
   * @example
   * 1
   */
  configVersion?: number;
  /**
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  deploymentId?: string;
  due?: boolean;
  indexEnabled?: boolean;
  /**
   * @example
   * 3600
   */
  intervalSeconds?: number;
  /**
   * @example
   * default
   */
  namespaceName?: string;
  /**
   * @example
   * 1704070800000
   */
  nextRunAt?: number;
  /**
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @example
   * documents
   */
  tableName?: string;
  /**
   * @example
   * oss://example-bucket/path/documents.lance
   */
  tableUri?: string;
  /**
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

