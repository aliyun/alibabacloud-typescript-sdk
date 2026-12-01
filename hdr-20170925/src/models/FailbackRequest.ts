// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FailbackRequest extends $dara.Model {
  /**
   * @remarks
   * Number of CPU cores for the disaster recovery instance
   * 
   * @example
   * 4
   */
  recoveryCpu?: number;
  /**
   * @remarks
   * Recovery site infrastructure ID
   * 
   * @example
   * is-0007rvzart0rz2byr2x0
   */
  recoveryInfrastructureId?: string;
  /**
   * @remarks
   * Instance name for disaster recovery
   * 
   * @example
   * HDR_Recovery-sr-0007rvzart0rz2bv9fzm
   */
  recoveryInstanceName?: string;
  /**
   * @remarks
   * Instance type for disaster recovery. If not specified, the system automatically selects an available instance type based on the number of CPU cores and memory size.
   * 
   * @example
   * ecs.c5.2xlarge
   */
  recoveryInstanceType?: string;
  /**
   * @remarks
   * Manually set the IP address for the failback instance
   * 
   * @example
   * 192.168.2.2
   */
  recoveryIpAddress?: string;
  /**
   * @remarks
   * Memory size for the disaster recovery instance, in MB
   * 
   * @example
   * 4294967296
   */
  recoveryMemory?: number;
  /**
   * @remarks
   * VSwitch ID of the failback instance
   * 
   * @example
   * vsw-bp1xmea0mkjtxqoubk7q8
   */
  recoveryNetwork?: string;
  /**
   * @remarks
   * Recovery point ID
   * 
   * @example
   * rp-0001625ljmig7ahibe0y
   */
  recoveryPointId?: string;
  /**
   * @remarks
   * Script content to run after the failback instance starts
   * 
   * @example
   * "echo \"127.0.0.1 kubernetes.docker.internal\" >> /etc/hosts"
   */
  recoveryPostScriptContent?: string;
  /**
   * @remarks
   * Script type to run after the failback instance starts
   * 
   * @example
   * SHELL
   */
  recoveryPostScriptType?: string;
  /**
   * @remarks
   * Retain the original IP address for the failback instance
   * 
   * @example
   * true
   */
  recoveryReserveIp?: boolean;
  /**
   * @remarks
   * Use DHCP to assign an IP address to the failback instance
   * 
   * @example
   * false
   */
  recoveryUseDhcp?: boolean;
  securityToken?: string;
  /**
   * @remarks
   * Protected server ID
   * 
   * @example
   * sr-000bzkmmlwghj95tnx15
   */
  serverId?: string;
  static names(): { [key: string]: string } {
    return {
      recoveryCpu: 'RecoveryCpu',
      recoveryInfrastructureId: 'RecoveryInfrastructureId',
      recoveryInstanceName: 'RecoveryInstanceName',
      recoveryInstanceType: 'RecoveryInstanceType',
      recoveryIpAddress: 'RecoveryIpAddress',
      recoveryMemory: 'RecoveryMemory',
      recoveryNetwork: 'RecoveryNetwork',
      recoveryPointId: 'RecoveryPointId',
      recoveryPostScriptContent: 'RecoveryPostScriptContent',
      recoveryPostScriptType: 'RecoveryPostScriptType',
      recoveryReserveIp: 'RecoveryReserveIp',
      recoveryUseDhcp: 'RecoveryUseDhcp',
      securityToken: 'SecurityToken',
      serverId: 'ServerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      recoveryCpu: 'number',
      recoveryInfrastructureId: 'string',
      recoveryInstanceName: 'string',
      recoveryInstanceType: 'string',
      recoveryIpAddress: 'string',
      recoveryMemory: 'number',
      recoveryNetwork: 'string',
      recoveryPointId: 'string',
      recoveryPostScriptContent: 'string',
      recoveryPostScriptType: 'string',
      recoveryReserveIp: 'boolean',
      recoveryUseDhcp: 'boolean',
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

