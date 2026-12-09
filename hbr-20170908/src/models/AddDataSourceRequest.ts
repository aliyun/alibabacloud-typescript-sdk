// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddDataSourceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the client group used to access the data source.
   * 
   * @example
   * cl-0004i0nlngorvgjpl7ck
   */
  clusterId?: string;
  /**
   * @remarks
   * The connection information of the data source, which describes how to access the data source. Examples:
   * - On-premises NAS data source:
   * {
   *     "dataServerAddresses": [
   *         {
   *             "host": "123.123.123.123",
   *             "port": "8080"
   *         }
   *     ],
   *     "sharePath": "/share",
   *     "mountOptions": "vers=3",
   *     "fileSystemType": "nfs"
   * }
   * - CPFS for AI data source:
   * {"vpcMountTarget":"cpfs-010wn\*\*\*wy-vpc-ta\*\*\*8.cn-shanghai.cpfs.aliyuncs.com","sharePath":"/"}
   * - Other large-scale file system data source:
   * {"path":"/mnt"}
   * 
   * @example
   * {
   *     "dataServerAddresses": [
   *         {
   *             "host": "123.123.123.123",
   *             "port": "8080"
   *         }
   *     ],
   *     "sharePath": "/share",
   *     "mountOptions": "vers=3",
   *     "fileSystemType": "nfs"
   * }
   */
  connectionInfo?: string;
  /**
   * @remarks
   * The access credential for the data source. This parameter is required for on-premises NAS data sources that use the SMB protocol, OSS protocol-compatible data sources, and S3 protocol-compatible data sources. Examples:
   * - On-premises NAS data source (SMB protocol):
   * {
   *     "mountUsername": "\*\*\*\*\*",
   *     "mountPassword": "\*\*\*\*\*"
   * }
   * - OSS protocol-compatible data source or S3 protocol-compatible data source:
   * {
   *     "accessKeyId": "\*\*\*\*\*",
   *     "accessKeySecret": "\*\*\*\*\*"
   * }
   * 
   * @example
   * {
   *     "mountUsername": "*****",
   *     "mountPassword": "*****"
   * }
   */
  credential?: string;
  /**
   * @remarks
   * The name of the data source.
   * 
   * This parameter is required.
   * 
   * @example
   * MyLocalNas
   */
  dataSourceName?: string;
  /**
   * @remarks
   * The type of the data source.
   * 
   * This parameter is required.
   * 
   * @example
   * COMMON_NAS
   */
  dataSourceType?: string;
  /**
   * @remarks
   * The filter that specifies the files to be excluded. This parameter is used only for data source analysis in the archiving feature. Do not use this parameter in other scenarios.
   * 
   * @example
   * ["/home/alice/log"]
   */
  exclude?: string;
  /**
   * @remarks
   * The filter that specifies the files to be included. This parameter is used only for data source analysis in the archiving feature. Do not use this parameter in other scenarios.
   * 
   * @example
   * ["/home/alice", "/home/bob"]
   */
  include?: string;
  /**
   * @remarks
   * The index level. This parameter is used only for data source analysis in the archiving feature. Do not use this parameter in other scenarios. Valid values:
   * - OFF: No index is created.
   * - META: metadata index
   * - ALL: full-text index (deprecated)
   * 
   * @example
   * META
   */
  indexLevel?: string;
  /**
   * @remarks
   * The data source analysis options. This parameter is used only for data source analysis in the archiving feature. Do not use this parameter in other scenarios.
   * 
   * @example
   * {}
   */
  options?: string;
  /**
   * @remarks
   * The list of paths for data source analysis. This parameter is used only for data source analysis in the archiving feature. Do not use this parameter in other scenarios.
   */
  path?: string[];
  /**
   * @remarks
   * The execution cycle. This parameter is used only for data source analysis in the archiving feature. Do not use this parameter in other scenarios. Format: I{startTime}{interval}. This indicates that a task is executed at an interval of {interval} starting from {startTime}. startTime: the start time, which is a UNIX timestamp in seconds. interval: an ISO 8601 time interval. For example, PT1H indicates an interval of one hour, and P1D indicates an interval of one day.
   * 
   * @example
   * I|1729493847|P1D
   */
  schedule?: string;
  /**
   * @remarks
   * The throttling limit. This parameter is used only for data source analysis in the archiving feature. Do not use this parameter in other scenarios.
   * 
   * @example
   * 6:21:10240
   */
  speedLimit?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      connectionInfo: 'ConnectionInfo',
      credential: 'Credential',
      dataSourceName: 'DataSourceName',
      dataSourceType: 'DataSourceType',
      exclude: 'Exclude',
      include: 'Include',
      indexLevel: 'IndexLevel',
      options: 'Options',
      path: 'Path',
      schedule: 'Schedule',
      speedLimit: 'SpeedLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      connectionInfo: 'string',
      credential: 'string',
      dataSourceName: 'string',
      dataSourceType: 'string',
      exclude: 'string',
      include: 'string',
      indexLevel: 'string',
      options: 'string',
      path: { 'type': 'array', 'itemType': 'string' },
      schedule: 'string',
      speedLimit: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.path)) {
      $dara.Model.validateArray(this.path);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

