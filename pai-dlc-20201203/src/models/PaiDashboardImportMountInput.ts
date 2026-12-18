// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PaiDashboardImportMountInput extends $dara.Model {
  /**
   * @remarks
   * This parameter is mutually exclusive with Uri.
   * 
   * @example
   * d-example
   */
  dataSourceId?: string;
  /**
   * @remarks
   * This parameter applies only to DataSourceId.
   * 
   * @example
   * v2
   */
  dataSourceVersion?: string;
  /**
   * @remarks
   * The 12-character lowercase hexadecimal string. This parameter is optional. Use a new identifier when you change the source, version, subdirectory, or role.
   * 
   * @example
   * a1b2c3d4e5f6
   */
  id?: string;
  /**
   * @remarks
   * This parameter applies only to OSS dataset IDs or oss:// inline mount addresses. Specify an authorized role within the same account. This parameter is required if the workspace policy requires you to specify a role.
   * 
   * @example
   * acs:ram::1234567890123456:role/oss-readonly
   */
  roleArn?: string;
  /**
   * @remarks
   * This parameter applies only to DataSourceId. If this parameter is omitted, the entire dataset directory is mounted.
   * 
   * @example
   * experiments/2026
   */
  sourceSubPath?: string;
  /**
   * @remarks
   * This parameter is mutually exclusive with DataSourceId. Supported URI schemes include nas://, oss://, cpfs://, and bmcpfs://. Include the directory in the URI. Do not include keys, signatures, or query parameters.
   * 
   * @example
   * oss://example-bucket.oss-cn-hangzhou-internal.aliyuncs.com/logs/
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      dataSourceId: 'DataSourceId',
      dataSourceVersion: 'DataSourceVersion',
      id: 'Id',
      roleArn: 'RoleArn',
      sourceSubPath: 'SourceSubPath',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSourceId: 'string',
      dataSourceVersion: 'string',
      id: 'string',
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

