// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLJobDataSourceConfig extends $dara.Model {
  /**
   * @remarks
   * 智算 CPFS 接入点 ID
   * 
   * @example
   * ap-example
   */
  accessPointId?: string;
  /**
   * @remarks
   * 数据源 ID，与 Uri、ModelId 三选一
   * 
   * @example
   * d-gx8xxxxx
   */
  dataSourceId?: string;
  /**
   * @remarks
   * 数据源版本
   * 
   * @example
   * v1
   */
  dataSourceVersion?: string;
  /**
   * @remarks
   * 是否启用数据缓存
   * 
   * @example
   * false
   */
  enableCache?: boolean;
  /**
   * @remarks
   * 要挂载的 ModelGallery 模型 ID，使用有权访问的模型最新版本。与 DataSourceId、Uri 三选一；模型挂载仅支持只读访问。
   * 
   * @example
   * model-v63llpfh7u824imbni
   */
  modelId?: string;
  /**
   * @remarks
   * 挂载访问模式
   * 
   * @example
   * RO
   */
  mountAccess?: string;
  /**
   * @remarks
   * 工作容器内的绝对挂载路径，RLJob 数据源必填
   * 
   * This parameter is required.
   * 
   * @example
   * /mnt/input
   */
  mountPath?: string;
  /**
   * @remarks
   * 数据源扩展配置
   * 
   * @example
   * {}
   */
  options?: string;
  /**
   * @remarks
   * 访问该数据源使用的 RAM 角色 ARN
   * 
   * @example
   * acs:ram::1872xxxxxxxxx:role/account-pai-prod
   */
  roleArn?: string;
  /**
   * @remarks
   * 访问数据源使用的角色链 JSON 字符串
   * 
   * @example
   * []
   */
  roleChain?: string;
  /**
   * @remarks
   * 数据源 URI，与 DataSourceId、ModelId 三选一
   * 
   * @example
   * oss://example-bucket/data/
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      accessPointId: 'AccessPointId',
      dataSourceId: 'DataSourceId',
      dataSourceVersion: 'DataSourceVersion',
      enableCache: 'EnableCache',
      modelId: 'ModelId',
      mountAccess: 'MountAccess',
      mountPath: 'MountPath',
      options: 'Options',
      roleArn: 'RoleArn',
      roleChain: 'RoleChain',
      uri: 'Uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessPointId: 'string',
      dataSourceId: 'string',
      dataSourceVersion: 'string',
      enableCache: 'boolean',
      modelId: 'string',
      mountAccess: 'string',
      mountPath: 'string',
      options: 'string',
      roleArn: 'string',
      roleChain: 'string',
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

