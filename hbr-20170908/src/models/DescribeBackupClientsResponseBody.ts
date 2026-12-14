// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBackupClientsResponseBodyClientsSettings extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to trigger an alert for partially completed jobs. This parameter takes effect only for local file backup and ECS File Backup Standard Edition.
   * 
   * @example
   * false
   */
  alertOnPartialComplete?: boolean;
  /**
   * @remarks
   * The type of the data plane access point. Valid values:
   * 
   * - **PUBLIC**: public network
   * - **VPC**: VPC
   * - **CLASSIC**: classic network
   * 
   * @example
   * VPC
   */
  dataNetworkType?: string;
  /**
   * @remarks
   * The data plane proxy settings. Valid values:
   * 
   * - **DISABLE**: do not use a proxy
   * - **USE_CONTROL_PROXY** (default): use the same configuration as the control plane
   * - **CUSTOM**: use custom configuration (HTTP protocol)
   * 
   * @example
   * USE_CONTROL_PROXY
   */
  dataProxySetting?: string;
  /**
   * @remarks
   * The number of CPU cores used by a single backup job. A value of 0 indicates no limit.
   * 
   * @example
   * 1
   */
  maxCpuCore?: string;
  /**
   * @remarks
   * The maximum memory that the client can use. Unit: bytes. This parameter is supported only in version 2.13.0 and later.
   * 
   * @example
   * 0
   */
  maxMemory?: number;
  /**
   * @remarks
   * The number of concurrent workers for a single backup job. A value of 0 indicates no limit.
   * 
   * @example
   * 1
   */
  maxWorker?: string;
  /**
   * @remarks
   * The IP address of the custom data plane proxy server.
   * 
   * @example
   * 192.168.11.100
   */
  proxyHost?: string;
  /**
   * @remarks
   * The password of the custom data plane proxy server.
   * 
   * @example
   * ******
   * 
   * @deprecated
   */
  proxyPassword?: string;
  /**
   * @remarks
   * The port of the custom data plane proxy server.
   * 
   * @example
   * 3128
   */
  proxyPort?: number;
  /**
   * @remarks
   * The username of the custom data plane proxy server.
   * 
   * @example
   * user
   */
  proxyUser?: string;
  /**
   * @remarks
   * Specifies whether to use HTTPS to transmit data plane data. Valid values:
   * - true: HTTPS is used.
   * - false: HTTP is used.
   * 
   * @example
   * false
   */
  useHttps?: string;
  static names(): { [key: string]: string } {
    return {
      alertOnPartialComplete: 'AlertOnPartialComplete',
      dataNetworkType: 'DataNetworkType',
      dataProxySetting: 'DataProxySetting',
      maxCpuCore: 'MaxCpuCore',
      maxMemory: 'MaxMemory',
      maxWorker: 'MaxWorker',
      proxyHost: 'ProxyHost',
      proxyPassword: 'ProxyPassword',
      proxyPort: 'ProxyPort',
      proxyUser: 'ProxyUser',
      useHttps: 'UseHttps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertOnPartialComplete: 'boolean',
      dataNetworkType: 'string',
      dataProxySetting: 'string',
      maxCpuCore: 'string',
      maxMemory: 'number',
      maxWorker: 'string',
      proxyHost: 'string',
      proxyPassword: 'string',
      proxyPort: 'number',
      proxyUser: 'string',
      useHttps: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBackupClientsResponseBodyClientsTags extends $dara.Model {
  /**
   * @remarks
   * The tag key of the vault. Valid values of N: 1 to 20.
   * 
   * - The key cannot start with `aliyun` or `acs:`. 
   * - The key cannot contain `http://` or `https://`.
   * - The key cannot be an empty string.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the vault. Valid values of N: 1 to 20.
   * 
   * - The value cannot start with `aliyun` or `acs:`. 
   * - The value cannot contain `http://` or `https://`.
   * - The value cannot be an empty string.
   * 
   * @example
   * TestValue
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBackupClientsResponseBodyClients extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the client is a hardware monitoring appliance client. Valid values:
   * - true: The client is a hardware monitoring appliance client.
   * - false: The client is not a hardware monitoring appliance client.
   * 
   * @example
   * false
   */
  appliance?: boolean;
  /**
   * @remarks
   * The system architecture of the backup client. This parameter is valid only when **ClientType** is set to **ECS_CLIENT**. Valid values:
   * * **amd64**
   * * **386**
   * 
   * @example
   * amd64
   */
  archType?: string;
  /**
   * @remarks
   * The protection status of the backup client. Valid values:
   * * **UNPROTECTED**: the server is unprotected
   * * **PROTECTED**: the server is protected
   * 
   * @example
   * PROTECTED
   */
  backupStatus?: string;
  /**
   * @remarks
   * The ID of the backup client.
   * 
   * @example
   * c-*********************
   */
  clientId?: string;
  /**
   * @remarks
   * The type of the backup client. A value of **ECS_CLIENT** indicates an ECS file backup client.
   * 
   * @example
   * ECS_CLIENT
   */
  clientType?: string;
  /**
   * @remarks
   * The version number of the backup client.
   * 
   * @example
   * 2.4.5
   */
  clientVersion?: string;
  /**
   * @remarks
   * The time when the backup client was created. The time is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1554347313
   */
  createdTime?: number;
  /**
   * @remarks
   * The hostname of the host where the backup client resides.
   * 
   * @example
   * hostname
   */
  hostname?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * - If the client is an ECS file backup client, this parameter indicates the ECS instance ID.
   * - If the client is a local file backup client, this parameter indicates the hardware fingerprint generated based on system information.
   * 
   * @example
   * i-*********************
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the ECS instance. This parameter is valid only when **ClientType** is set to **ECS_CLIENT**.
   * 
   * @example
   * instancename
   */
  instanceName?: string;
  /**
   * @remarks
   * The time when the last heartbeat was sent from the backup client. The time is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1554347313
   */
  lastHeartBeatTime?: number;
  /**
   * @remarks
   * The latest version number of the backup client.
   * 
   * @example
   * 2.4.5
   */
  maxClientVersion?: string;
  /**
   * @remarks
   * The operating system type of the client. This parameter is valid only when **ClientType** is set to **ECS_CLIENT**. Valid values:
   * * **windows**
   * * **linux**
   * 
   * @example
   * linux
   */
  osType?: string;
  /**
   * @remarks
   * The internal IP address of the ECS instance. This parameter is valid only when **ClientType** is set to **ECS_CLIENT**.
   * 
   * @example
   * 192.168.1.1
   */
  privateIpV4?: string;
  /**
   * @remarks
   * The configuration information of the backup client.
   */
  settings?: DescribeBackupClientsResponseBodyClientsSettings;
  /**
   * @remarks
   * The status of the backup client. Valid values:
   * * **REGISTERED**: registered
   * * **ACTIVATED**: activated
   * * **DEACTIVATED**: deactivated
   * * **INSTALLING**: installing
   * * **INSTALL_FAILED**: installation failed
   * * **NOT_INSTALLED**: not installed
   * * **UPGRADING**: upgrading
   * * **UPGRADE_FAILED**: upgrade failed
   * * **UNINSTALLING**: uninstalling
   * * **UNINSTALL_FAILED**: uninstallation failed
   * * **STOPPED**: client service stopped
   * * **UNKNOWN**: client disconnected
   * 
   * @example
   * ACTIVATED
   */
  status?: string;
  /**
   * @remarks
   * The tag information.
   */
  tags?: DescribeBackupClientsResponseBodyClientsTags[];
  /**
   * @remarks
   * The time when the backup client was updated. The time is a UNIX timestamp. Unit: seconds.
   * 
   * @example
   * 1554347313
   */
  updatedTime?: number;
  /**
   * @remarks
   * The region. This parameter is valid only when **ClientType** is set to **ECS_CLIENT**.
   * 
   * @example
   * cn-hangzhou-f
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      appliance: 'Appliance',
      archType: 'ArchType',
      backupStatus: 'BackupStatus',
      clientId: 'ClientId',
      clientType: 'ClientType',
      clientVersion: 'ClientVersion',
      createdTime: 'CreatedTime',
      hostname: 'Hostname',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      lastHeartBeatTime: 'LastHeartBeatTime',
      maxClientVersion: 'MaxClientVersion',
      osType: 'OsType',
      privateIpV4: 'PrivateIpV4',
      settings: 'Settings',
      status: 'Status',
      tags: 'Tags',
      updatedTime: 'UpdatedTime',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appliance: 'boolean',
      archType: 'string',
      backupStatus: 'string',
      clientId: 'string',
      clientType: 'string',
      clientVersion: 'string',
      createdTime: 'number',
      hostname: 'string',
      instanceId: 'string',
      instanceName: 'string',
      lastHeartBeatTime: 'number',
      maxClientVersion: 'string',
      osType: 'string',
      privateIpV4: 'string',
      settings: DescribeBackupClientsResponseBodyClientsSettings,
      status: 'string',
      tags: { 'type': 'array', 'itemType': DescribeBackupClientsResponseBodyClientsTags },
      updatedTime: 'number',
      zoneId: 'string',
    };
  }

  validate() {
    if(this.settings && typeof (this.settings as any).validate === 'function') {
      (this.settings as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeBackupClientsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The backup clients.
   */
  clients?: DescribeBackupClientsResponseBodyClients[];
  /**
   * @remarks
   * The return code. A value of 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned message. If the request is successful, successful is returned. If the request fails, the corresponding error message is returned.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The number of the page to return. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Minimum value: 1. Maximum value: 99. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - true: The request was successful.
   * - false: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of backup clients that meet the query conditions.
   * 
   * @example
   * 8
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      clients: 'Clients',
      code: 'Code',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clients: { 'type': 'array', 'itemType': DescribeBackupClientsResponseBodyClients },
      code: 'string',
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.clients)) {
      $dara.Model.validateArray(this.clients);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

