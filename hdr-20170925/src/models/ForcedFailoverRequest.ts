// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ForcedFailoverRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the elastic network interface (ENI) that is attached to the instance for failover.
   * 
   * @example
   * eip-bp1x7nua6eab8m4vsis9k
   */
  eipAddressId?: string;
  /**
   * @remarks
   * The number of vCPUs for the failover instance.
   * 
   * @example
   * 4
   */
  recoveryCpu?: number;
  /**
   * @remarks
   * The performance level (PL) of the ESSD. The supported PL is determined by the minimum cloud disk size.
   * 
   * @example
   * PL2
   */
  recoveryEssdPerformanceLevel?: string;
  /**
   * @remarks
   * The name of the failover instance.
   * 
   * @example
   * HDR_Recovery-sr-000bzkmmlwghq3soqry2
   */
  recoveryInstanceName?: string;
  /**
   * @remarks
   * The instance type of the failover instance.
   * 
   * @example
   * ecs.r5.3xlarge
   */
  recoveryInstanceType?: string;
  /**
   * @remarks
   * The IP address that is manually specified for the failover instance.
   * 
   * @example
   * 192.168.2.2
   */
  recoveryIpAddress?: string;
  /**
   * @remarks
   * The memory size of the failover instance.
   * 
   * @example
   * 4294967296
   */
  recoveryMemory?: number;
  /**
   * @remarks
   * The ID of the vSwitch where the failover instance is located.
   * 
   * @example
   * vsw-bp1fh05y7ybq9kep6rtwu
   */
  recoveryNetwork?: string;
  /**
   * @remarks
   * The recovery point ID.
   * 
   * @example
   * rp-000184qxs690bth6jyqn
   */
  recoveryPointId?: string;
  /**
   * @remarks
   * The time of the recovery point.
   * 
   * @example
   * 1636526948
   */
  recoveryPointTime?: number;
  /**
   * @remarks
   * The content of the script to execute after the failover instance starts.
   * 
   * @example
   * echo \"127.0.0.1 kubernetes.docker.internal\" >> /etc/hosts
   */
  recoveryPostScriptContent?: string;
  /**
   * @remarks
   * The type of the script to execute after the failover instance starts.
   * 
   * @example
   * SHELL
   */
  recoveryPostScriptType?: string;
  /**
   * @remarks
   * Indicates whether the failover instance retains the IP address of the source server.
   * 
   * @example
   * false
   */
  recoveryReserveIp?: boolean;
  /**
   * @remarks
   * Indicates whether the failover instance uses Dynamic Host Configuration Protocol (DHCP) to assign an IP address.
   * 
   * @example
   * false
   */
  recoveryUseDhcp?: boolean;
  /**
   * @remarks
   * Indicates whether the cloud disks of the failover instance are Enhanced SSDs (ESSDs).
   * 
   * @example
   * false
   */
  recoveryUseEssd?: boolean;
  /**
   * @remarks
   * Indicates whether the cloud disks of the failover instance are solid-state drives (SSDs).
   * 
   * @example
   * false
   */
  recoveryUseSsd?: boolean;
  securityToken?: string;
  /**
   * @remarks
   * The ID of the protected server.
   * 
   * @example
   * sr-000ih1rl47q6hksc910d
   */
  serverId?: string;
  static names(): { [key: string]: string } {
    return {
      eipAddressId: 'EipAddressId',
      recoveryCpu: 'RecoveryCpu',
      recoveryEssdPerformanceLevel: 'RecoveryEssdPerformanceLevel',
      recoveryInstanceName: 'RecoveryInstanceName',
      recoveryInstanceType: 'RecoveryInstanceType',
      recoveryIpAddress: 'RecoveryIpAddress',
      recoveryMemory: 'RecoveryMemory',
      recoveryNetwork: 'RecoveryNetwork',
      recoveryPointId: 'RecoveryPointId',
      recoveryPointTime: 'RecoveryPointTime',
      recoveryPostScriptContent: 'RecoveryPostScriptContent',
      recoveryPostScriptType: 'RecoveryPostScriptType',
      recoveryReserveIp: 'RecoveryReserveIp',
      recoveryUseDhcp: 'RecoveryUseDhcp',
      recoveryUseEssd: 'RecoveryUseEssd',
      recoveryUseSsd: 'RecoveryUseSsd',
      securityToken: 'SecurityToken',
      serverId: 'ServerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eipAddressId: 'string',
      recoveryCpu: 'number',
      recoveryEssdPerformanceLevel: 'string',
      recoveryInstanceName: 'string',
      recoveryInstanceType: 'string',
      recoveryIpAddress: 'string',
      recoveryMemory: 'number',
      recoveryNetwork: 'string',
      recoveryPointId: 'string',
      recoveryPointTime: 'number',
      recoveryPostScriptContent: 'string',
      recoveryPostScriptType: 'string',
      recoveryReserveIp: 'boolean',
      recoveryUseDhcp: 'boolean',
      recoveryUseEssd: 'boolean',
      recoveryUseSsd: 'boolean',
      securityToken: 'string',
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

