// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CacheClusterVSwitches extends $dara.Model {
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-bp1thxw8sgypzj2j*****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone of the instance.
   * 
   * @example
   * cn-hangzhou-e
   */
  zone?: string;
  static names(): { [key: string]: string } {
    return {
      vSwitchId: 'vSwitchId',
      zone: 'zone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vSwitchId: 'string',
      zone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CacheCluster extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * @example
   * dc-wqewqr*****
   */
  clusterId?: string;
  /**
   * @remarks
   * The cluster name.
   * 
   * @example
   * cluster_name
   */
  clusterName?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1744970111419
   */
  createdAt?: number;
  /**
   * @remarks
   * The name of the creator.
   * 
   * @example
   * acs:ram::[accountId]:root
   */
  createdBy?: string;
  /**
   * @remarks
   * The deployed instance version.
   * 
   * @example
   * 1.0.0
   */
  deployInstanceVersion?: string;
  /**
   * @remarks
   * The deployed options version.
   * 
   * @example
   * 1
   */
  deployOptionsVersion?: number;
  /**
   * @remarks
   * The instance version.
   * 
   * @example
   * 1.0.0
   */
  instanceVersion?: string;
  /**
   * @remarks
   * The cache cluster configuration.
   * 
   * @example
   * {"worker.replicas":"2"}
   */
  options?: { [key: string]: string };
  /**
   * @remarks
   * The options version.
   * 
   * @example
   * 1
   */
  optionsVersion?: number;
  /**
   * @remarks
   * The cache cluster status. Valid values:
   * - NEW: The cluster is created but not started.
   * - STARTING: The cluster is starting.
   * - START_FAILED: The cluster failed to start.
   * - RUNNING: The cluster is running.
   * - PENDING_RESTART: The cluster is pending a restart.
   * - PENDING_TERMINATE: The cluster is pending termination.
   * - TERMINATING: The cluster is being terminated.
   * - TERMINATE_FAILED: The cluster failed to terminate.
   * - TERMINATED: The cluster is terminated.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1764555848748
   */
  updatedAt?: number;
  /**
   * @remarks
   * The name of the updater.
   * 
   * @example
   * acs:ram::[accountId]:root
   */
  updatedBy?: string;
  /**
   * @remarks
   * The list of vSwitches.
   */
  vSwitches?: CacheClusterVSwitches[];
  /**
   * @remarks
   * VPC ID
   * 
   * @example
   * vpc-2ze****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'clusterId',
      clusterName: 'clusterName',
      createdAt: 'createdAt',
      createdBy: 'createdBy',
      deployInstanceVersion: 'deployInstanceVersion',
      deployOptionsVersion: 'deployOptionsVersion',
      instanceVersion: 'instanceVersion',
      options: 'options',
      optionsVersion: 'optionsVersion',
      status: 'status',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
      vSwitches: 'vSwitches',
      vpcId: 'vpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      clusterName: 'string',
      createdAt: 'number',
      createdBy: 'string',
      deployInstanceVersion: 'string',
      deployOptionsVersion: 'number',
      instanceVersion: 'string',
      options: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      optionsVersion: 'number',
      status: 'string',
      updatedAt: 'number',
      updatedBy: 'string',
      vSwitches: { 'type': 'array', 'itemType': CacheClusterVSwitches },
      vpcId: 'string',
    };
  }

  validate() {
    if(this.options) {
      $dara.Model.validateMap(this.options);
    }
    if(Array.isArray(this.vSwitches)) {
      $dara.Model.validateArray(this.vSwitches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

