// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PaiDashboardImportMount extends $dara.Model {
  /**
   * @example
   * d-example
   */
  dataSourceId?: string;
  /**
   * @example
   * nas
   */
  dataSourceType?: string;
  /**
   * @example
   * v2
   */
  dataSourceVersion?: string;
  /**
   * @example
   * a1b2c3d4e5f6
   */
  id?: string;
  /**
   * @example
   * /mnt/imports/a1b2c3d4e5f6
   */
  mountPath?: string;
  /**
   * @example
   * acs:ram::1234567890123456:role/oss-readonly
   */
  roleArn?: string;
  /**
   * @example
   * experiments/2026
   */
  sourceSubPath?: string;
  /**
   * @example
   * oss://example-bucket.oss-cn-hangzhou-internal.aliyuncs.com/logs/
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      dataSourceType: 'DataSourceType',
      dataSourceVersion: 'DataSourceVersion',
      id: 'Id',
      mountPath: 'MountPath',
      roleArn: 'RoleArn',
      sourceSubPath: 'SourceSubPath',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'string',
      dataSourceType: 'string',
      dataSourceVersion: 'string',
      id: 'string',
      mountPath: 'string',
      roleArn: 'string',
      sourceSubPath: 'string',
      uri: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

