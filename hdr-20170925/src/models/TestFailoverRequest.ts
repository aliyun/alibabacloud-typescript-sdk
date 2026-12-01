// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TestFailoverRequest extends $dara.Model {
  /**
   * @remarks
   * Elastic IP Address ID bound to the drill instance
   * 
   * @example
   * eip-bp1nf283u9p060q4gim7m
   */
  eipAddressId?: string;
  /**
   * @remarks
   * Number of CPU cores for the drill instance
   * 
   * @example
   * 2
   */
  recoveryCpu?: number;
  /**
   * @remarks
   * PL level of the ESSD disk. Supported PL levels are determined by the minimum cloud disk size.
   * 
   * @example
   * PL3
   */
  recoveryEssdPerformanceLevel?: string;
  /**
   * @remarks
   * Instance name for the drill
   * 
   * @example
   * test-failover-instance
   */
  recoveryInstanceName?: string;
  /**
   * @remarks
   * Instance type for the drill. If not specified, the system automatically finds an available instance type based on the specified number of CPU cores and memory size.
   * 
   * @example
   * ecs.c5.large
   */
  recoveryInstanceType?: string;
  /**
   * @remarks
   * IP address of the drill instance
   * 
   * @example
   * 10.10.10.10
   */
  recoveryIpAddress?: string;
  /**
   * @remarks
   * Memory size of the drill instance, in MB
   * 
   * @example
   * 4294967296
   */
  recoveryMemory?: number;
  /**
   * @remarks
   * VSwitch ID where the drill instance resides
   * 
   * @example
   * vsw-bp1g0s2u3b2kbn46kiy53
   */
  recoveryNetwork?: string;
  /**
   * @remarks
   * Recovery point ID used by the drill instance
   * 
   * @example
   * rp-0001cgurtbrvrkj2p2pp
   */
  recoveryPointId?: string;
  /**
   * @remarks
   * Recovery point time. If the recovery point ID is not specified, query available recovery points based on the recovery point time.
   * 
   * @example
   * 1646046000
   */
  recoveryPointTime?: number;
  /**
   * @remarks
   * Script to execute after the drill instance starts
   * 
   * @example
   * echo \"127.0.0.1 kubernetes.docker.internal\" >> /etc/hosts
   */
  recoveryPostScriptContent?: string;
  /**
   * @remarks
   * Script type to execute after the drill instance starts. Options: SHELL
   * 
   * @example
   * SHELL
   */
  recoveryPostScriptType?: string;
  /**
   * @remarks
   * Whether the drill instance retains the source machine\"s IP address (requires the VSwitch where the drill runs to include the corresponding CIDR block)
   * 
   * @example
   * false
   */
  recoveryReserveIp?: boolean;
  /**
   * @remarks
   * Whether the drill instance uses DHCP to assign an IP address
   * 
   * @example
   * false
   */
  recoveryUseDhcp?: boolean;
  /**
   * @remarks
   * Whether the drill instance uses ESSD cloud disks
   * 
   * @example
   * false
   */
  recoveryUseEssd?: boolean;
  /**
   * @remarks
   * Whether the drill instance uses SSD cloud disks
   * 
   * @example
   * false
   */
  recoveryUseSsd?: boolean;
  securityToken?: string;
  /**
   * @remarks
   * Protected server ID
   * 
   * @example
   * sr-000cvyfewfi7eudxml1a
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

