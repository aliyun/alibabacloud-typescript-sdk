// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableReplicationRequest extends $dara.Model {
  /**
   * @remarks
   * The recovery point policy.
   */
  crashConsistentPointPolicy?: string;
  /**
   * @remarks
   * The ID of the vSwitch for the recovery network.
   * 
   * @example
   * vsw-bp1g0s2u3b2kbn46kiy53
   */
  recoveryNetwork?: string;
  /**
   * @remarks
   * The ID of the vSwitch for the replication network.
   * 
   * @example
   * vsw-bp1g0s2u3b2kbn46kiy53
   */
  replicationNetwork?: string;
  /**
   * @remarks
   * Specifies whether the replica instance uses an ESSD.
   * 
   * @example
   * false
   */
  replicationUseEssd?: boolean;
  /**
   * @remarks
   * Specifies whether the replication instance uses standard SSDs.
   * 
   * @example
   * false
   */
  replicationUseSsd?: boolean;
  /**
   * @remarks
   * The ID of the protected server.
   * 
   * @example
   * sr-0005qxusucbo6yomzb9x
   */
  serverId?: string;
  static names(): { [key: string]: string } {
    return {
      crashConsistentPointPolicy: 'CrashConsistentPointPolicy',
      recoveryNetwork: 'RecoveryNetwork',
      replicationNetwork: 'ReplicationNetwork',
      replicationUseEssd: 'ReplicationUseEssd',
      replicationUseSsd: 'ReplicationUseSsd',
      serverId: 'ServerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      crashConsistentPointPolicy: 'string',
      recoveryNetwork: 'string',
      replicationNetwork: 'string',
      replicationUseEssd: 'boolean',
      replicationUseSsd: 'boolean',
      serverId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

