// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeRecoveryPointRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the elastic network interfaces (ENIs) attached to the recovered instance, which acts as a network interface controller (NIC).
   * 
   * @example
   * eip-2zelae2qye2ztjfj82f9z
   */
  eipAddressId?: string;
  /**
   * @remarks
   * The number of CPU cores for the recovered instance.
   * 
   * @example
   * 4
   */
  recoveryCpu?: number;
  /**
   * @remarks
   * The performance level (PL) of the ESSD. The supported PLs are determined based on the minimum cloud disk size.
   * 
   * @example
   * PL1
   */
  recoveryEssdPerformanceLevel?: string;
  /**
   * @remarks
   * The name of the recovered instance.
   * 
   * @example
   * HDR_Recovery-sr-000c9550g8gycc8oi4fb-cpr
   */
  recoveryInstanceName?: string;
  /**
   * @remarks
   * The instance type of the recovered instance.
   * 
   * @example
   * ecs.r6.3xlarge
   */
  recoveryInstanceType?: string;
  /**
   * @remarks
   * The manually specified IP address for the recovered instance.
   * 
   * @example
   * 192.168.2.2
   */
  recoveryIpAddress?: string;
  /**
   * @remarks
   * The memory size of the recovered instance.
   * 
   * @example
   * 4294967296
   */
  recoveryMemory?: number;
  /**
   * @remarks
   * The ID of the vSwitch to which the recovered instance belongs.
   * 
   * @example
   * vsw-uf61v3bg6r790ir22jqv4
   */
  recoveryNetwork?: string;
  /**
   * @remarks
   * The ID of the recovery point.
   * 
   * @example
   * rp-0001625ljmig7ahibe0y
   */
  recoveryPointId?: string;
  /**
   * @remarks
   * The time of the recovery point.
   * 
   * @example
   * 1637002799
   */
  recoveryPointTime?: number;
  /**
   * @remarks
   * The content of the script to be executed after the recovered instance starts.
   * 
   * @example
   * echo \"127.0.0.1 kubernetes.docker.internal\" >> /etc/hosts
   */
  recoveryPostScriptContent?: string;
  /**
   * @remarks
   * The type of the script to be executed after the recovered instance starts.
   * 
   * @example
   * SHELL
   */
  recoveryPostScriptType?: string;
  /**
   * @remarks
   * Specifies whether the recovered instance retains the IP address of the source server.
   * 
   * @example
   * false
   */
  recoveryReserveIp?: boolean;
  /**
   * @remarks
   * Specifies whether the recovered instance uses DHCP to allocate IP addresses.
   * 
   * @example
   * true
   */
  recoveryUseDhcp?: boolean;
  /**
   * @remarks
   * Specifies whether the recovered instance uses ESSDs.
   * 
   * @example
   * false
   */
  recoveryUseEssd?: boolean;
  /**
   * @remarks
   * Specifies whether the recovered instance uses SSDs.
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
   * sr-000bak4sdet6gv8q0c2j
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

