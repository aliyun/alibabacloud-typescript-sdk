// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListClusterPluginInfoResponseBodyDataNodePluginInfoList extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * kenerl not support
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * kenerl not support
   */
  errorMsg?: string;
  /**
   * @remarks
   * Indicates whether the plugin is installed. Valid values:
   * - **true**: Installed.
   * - **false**: Not installed.
   * 
   * @example
   * true
   */
  installed?: boolean;
  /**
   * @remarks
   * The public IP address of the server.
   * 
   * @example
   * 100.100.XXX.XX
   */
  machineInternetIp?: string;
  /**
   * @remarks
   * The private IP address of the server.
   * 
   * @example
   * 10.XXX.XXX.XX
   */
  machineIntranetIp?: string;
  /**
   * @remarks
   * The hostname of the server.
   * 
   * @example
   * npznas05
   */
  machineName?: string;
  /**
   * @remarks
   * The machine type of the instance. Valid values include but are not limited to:
   * - **0**: ECS.
   * - **1**: SLB.
   * 
   * @example
   * 0
   */
  machineType?: number;
  /**
   * @remarks
   * Indicates whether the Security Center agent is online. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * > If the agent is offline, Security Center cannot provide security protection for the server.
   * 
   * @example
   * true
   */
  online?: boolean;
  /**
   * @remarks
   * The name of the plugin.
   * 
   * @example
   * alihips
   */
  pluginName?: string;
  /**
   * @remarks
   * The plugin version.
   * 
   * @example
   * 1.3.1
   */
  pluginVersion?: string;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * @example
   * bc563d2b-2a3d-411b-8bbe-d75b8d3c****
   */
  uuid?: string;
  /**
   * @remarks
   * The instance ID of the server.
   * 
   * @example
   * tpp-cn-2r42njq4y001
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      installed: 'Installed',
      machineInternetIp: 'MachineInternetIp',
      machineIntranetIp: 'MachineIntranetIp',
      machineName: 'MachineName',
      machineType: 'MachineType',
      online: 'Online',
      pluginName: 'PluginName',
      pluginVersion: 'PluginVersion',
      uuid: 'Uuid',
      instanceId: 'instanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMsg: 'string',
      installed: 'boolean',
      machineInternetIp: 'string',
      machineIntranetIp: 'string',
      machineName: 'string',
      machineType: 'number',
      online: 'boolean',
      pluginName: 'string',
      pluginVersion: 'string',
      uuid: 'string',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListClusterPluginInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * c8ca91e0907d94efaba7fb0827eb9****
   */
  clusterId?: string;
  /**
   * @remarks
   * The name of the cluster.
   * 
   * @example
   * lmftest
   */
  clusterName?: string;
  /**
   * @remarks
   * The running status of the cluster. Valid values:
   * - 1: Normal.
   * - 2: Abnormal.
   * - 3: Offline.
   * 
   * @example
   * ABNORMAL
   */
  clusterStatus?: string;
  /**
   * @remarks
   * The list of cluster plugins.
   */
  nodePluginInfoList?: ListClusterPluginInfoResponseBodyDataNodePluginInfoList[];
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      clusterName: 'ClusterName',
      clusterStatus: 'ClusterStatus',
      nodePluginInfoList: 'NodePluginInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterName: 'string',
      clusterStatus: 'string',
      nodePluginInfoList: { 'type': 'array', 'itemType': ListClusterPluginInfoResponseBodyDataNodePluginInfoList },
    };
  }

  validate() {
    if(Array.isArray(this.nodePluginInfoList)) {
      $dara.Model.validateArray(this.nodePluginInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListClusterPluginInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The plugin information.
   */
  data?: ListClusterPluginInfoResponseBodyData[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0B48AB3C-84FC-424D-A01D-B9270EF46038
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListClusterPluginInfoResponseBodyData },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

