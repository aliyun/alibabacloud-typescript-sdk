// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReversedEnableReplicationRequest extends $dara.Model {
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  appConsistentPointPolicy?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  crashConsistentPointPolicy?: string;
  /**
   * @remarks
   * VSwitch ID of the recovery network for reverse replication.
   * 
   * @example
   * vsw-bp1xmea0mkjtxqoubk7q8
   */
  recoveryNetwork?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  replicationComputeResource?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  replicationDatastore?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  replicationDns?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  replicationGateway?: string;
  /**
   * @remarks
   * Target site infrastructure ID.
   * 
   * @example
   * is-000bzkmmlwgibbduuoff
   */
  replicationInfrastructureId?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  replicationIpAddress?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  replicationLocation?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  replicationNetMask?: string;
  /**
   * @remarks
   * VSwitch ID of the replication network for reverse replication.
   * 
   * @example
   * vsw-bp1ii4x07tey6sisg4blp
   */
  replicationNetwork?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  replicationUseDhcp?: boolean;
  /**
   * @remarks
   * Use the source instance for reverse replication.
   * 
   * @example
   * false
   */
  replicationUseOriginalInstance?: boolean;
  securityToken?: string;
  /**
   * @remarks
   * Protected server ID.
   * 
   * @example
   * sr-000cm9ax8sh2381wa7kv
   */
  serverId?: string;
  /**
   * @remarks
   * -
   * 
   * @example
   * -
   */
  shadowInstanceType?: string;
  static names(): { [key: string]: string } {
    return {
      appConsistentPointPolicy: 'AppConsistentPointPolicy',
      crashConsistentPointPolicy: 'CrashConsistentPointPolicy',
      recoveryNetwork: 'RecoveryNetwork',
      replicationComputeResource: 'ReplicationComputeResource',
      replicationDatastore: 'ReplicationDatastore',
      replicationDns: 'ReplicationDns',
      replicationGateway: 'ReplicationGateway',
      replicationInfrastructureId: 'ReplicationInfrastructureId',
      replicationIpAddress: 'ReplicationIpAddress',
      replicationLocation: 'ReplicationLocation',
      replicationNetMask: 'ReplicationNetMask',
      replicationNetwork: 'ReplicationNetwork',
      replicationUseDhcp: 'ReplicationUseDhcp',
      replicationUseOriginalInstance: 'ReplicationUseOriginalInstance',
      securityToken: 'SecurityToken',
      serverId: 'ServerId',
      shadowInstanceType: 'ShadowInstanceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appConsistentPointPolicy: 'string',
      crashConsistentPointPolicy: 'string',
      recoveryNetwork: 'string',
      replicationComputeResource: 'string',
      replicationDatastore: 'string',
      replicationDns: 'string',
      replicationGateway: 'string',
      replicationInfrastructureId: 'string',
      replicationIpAddress: 'string',
      replicationLocation: 'string',
      replicationNetMask: 'string',
      replicationNetwork: 'string',
      replicationUseDhcp: 'boolean',
      replicationUseOriginalInstance: 'boolean',
      securityToken: 'string',
      serverId: 'string',
      shadowInstanceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

