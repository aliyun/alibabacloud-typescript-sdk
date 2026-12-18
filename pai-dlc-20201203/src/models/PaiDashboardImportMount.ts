// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PaiDashboardImportMount extends $dara.Model {
  /**
   * @remarks
   * The dataset ID of the current workspace.
   * 
   * @example
   * d-example
   */
  dataSourceId?: string;
  /**
   * @remarks
   * The storage type.
   * 
   * @example
   * nas
   */
  dataSourceType?: string;
  /**
   * @remarks
   * The dataset version.
   * 
   * @example
   * v2
   */
  dataSourceVersion?: string;
  /**
   * @remarks
   * The container mount identifier.
   * 
   * @example
   * a1b2c3d4e5f6
   */
  id?: string;
  /**
   * @remarks
   * The read-only container path assigned by the platform.
   * 
   * @example
   * /mnt/imports/a1b2c3d4e5f6
   */
  mountPath?: string;
  /**
   * @remarks
   * The RAM role ARN used for OSS mounting.
   * 
   * @example
   * acs:ram::1234567890123456:role/oss-readonly
   */
  roleArn?: string;
  /**
   * @remarks
   * The subdirectory relative to the dataset root directory.
   * 
   * @example
   * experiments/2026
   */
  sourceSubPath?: string;
  /**
   * @remarks
   * The direct mount URI of the read-only import directory.
   * 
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

