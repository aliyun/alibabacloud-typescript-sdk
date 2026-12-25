// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PaiDashboardImportMountInput extends $dara.Model {
  /**
   * @remarks
   * 与 Uri 二选一。
   * 
   * @example
   * d-example
   */
  dataSourceId?: string;
  /**
   * @remarks
   * 仅适用于 DataSourceId。
   * 
   * @example
   * v2
   */
  dataSourceVersion?: string;
  /**
   * @remarks
   * 12 位小写十六进制字符串。可省略，更换来源、版本、子目录或角色时使用新标识。
   * 
   * @example
   * a1b2c3d4e5f6
   */
  id?: string;
  /**
   * @remarks
   * 仅适用于 OSS 数据集 ID 或 oss:// 直挂地址。请指定同一账号下已授权的角色。工作空间策略要求指定角色时必填。
   * 
   * @example
   * acs:ram::1234567890123456:role/oss-readonly
   */
  roleArn?: string;
  /**
   * @remarks
   * 仅适用于 DataSourceId。省略时挂载整个数据集目录。
   * 
   * @example
   * experiments/2026
   */
  sourceSubPath?: string;
  /**
   * @remarks
   * 与 DataSourceId 二选一。支持 nas://、oss://、cpfs:// 和 bmcpfs://。将目录写在 URI 中，勿包含密钥、签名或查询参数。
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

