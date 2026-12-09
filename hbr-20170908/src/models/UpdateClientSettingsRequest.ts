// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateClientSettingsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to send alerts for partially completed jobs. This parameter takes effect only for local file backup and ECS File Backup Standard Edition.
   * 
   * @example
   * false
   */
  alertOnPartialComplete?: boolean;
  /**
   * @remarks
   * The ID of the backup client.
   * 
   * This parameter is required.
   * 
   * @example
   * c-*********************
   */
  clientId?: string;
  /**
   * @remarks
   * The type of the data plane access point. Valid values:
   * * **PUBLIC**: public network
   * * **VPC**: VPC
   * * **CLASSIC**: classic network
   * 
   * @example
   * VPC
   */
  dataNetworkType?: string;
  /**
   * @remarks
   * The data plane proxy settings. Valid values:
   * * **DISABLE**: Disables the proxy.
   * * **USE_CONTROL_PROXY** (default): Uses the same configuration as the control plane.
   * * **CUSTOM**: Uses a custom configuration (HTTP protocol).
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
  maxCpuCore?: number;
  /**
   * @remarks
   * The maximum memory that the client can use, in bytes. This parameter is supported only in version 2.13.0 and later.
   * 
   * @example
   * 4096
   */
  maxMemory?: number;
  /**
   * @remarks
   * The number of concurrent workers for a single backup job. A value of 0 indicates no limit.
   * 
   * @example
   * 1
   */
  maxWorker?: number;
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
   * Abc******xyz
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
   * The ID of the resource group.
   * 
   * @example
   * rg-*********************
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Specifies whether to use HTTPS to transmit data plane data. Valid values:
   * - true: Uses HTTPS for transmission.
   * - false: Uses HTTP for transmission.
   * 
   * @example
   * false
   */
  useHttps?: boolean;
  /**
   * @remarks
   * The ID of the backup vault. This parameter is required for legacy clients.
   * 
   * @example
   * v-*********************
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      alertOnPartialComplete: 'AlertOnPartialComplete',
      clientId: 'ClientId',
      dataNetworkType: 'DataNetworkType',
      dataProxySetting: 'DataProxySetting',
      maxCpuCore: 'MaxCpuCore',
      maxMemory: 'MaxMemory',
      maxWorker: 'MaxWorker',
      proxyHost: 'ProxyHost',
      proxyPassword: 'ProxyPassword',
      proxyPort: 'ProxyPort',
      proxyUser: 'ProxyUser',
      resourceGroupId: 'ResourceGroupId',
      useHttps: 'UseHttps',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertOnPartialComplete: 'boolean',
      clientId: 'string',
      dataNetworkType: 'string',
      dataProxySetting: 'string',
      maxCpuCore: 'number',
      maxMemory: 'number',
      maxWorker: 'number',
      proxyHost: 'string',
      proxyPassword: 'string',
      proxyPort: 'number',
      proxyUser: 'string',
      resourceGroupId: 'string',
      useHttps: 'boolean',
      vaultId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

