// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReversedRegisterServerRequest extends $dara.Model {
  /**
   * @remarks
   * The agent version.
   * 
   * @example
   * 3.7.3
   */
  agentVersion?: string;
  /**
   * @remarks
   * The boot mode.
   * 
   * @example
   * bios
   */
  bootMode?: string;
  /**
   * @remarks
   * The number of CPU cores.
   * 
   * @example
   * 4
   */
  cpu?: number;
  /**
   * @remarks
   * The disk information.
   * 
   * @example
   * [{"id":"/dev/vda","boot":true,"size":21474836480}]
   */
  disks?: string;
  /**
   * @remarks
   * The ID of the gateway.
   * 
   * @example
   * gw-0004ka624vrxrkwvnerl
   */
  gatewayId?: string;
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * test
   */
  hostname?: string;
  /**
   * @remarks
   * The internal IP address.
   * 
   * @example
   * 192.168.2.2
   */
  ipAddress?: string;
  /**
   * @remarks
   * The memory size.
   * 
   * @example
   * 4294967295
   */
  memory?: number;
  /**
   * @remarks
   * The operating system details.
   * 
   * @example
   * CentOS;7.8.2003
   */
  osDetail?: string;
  /**
   * @remarks
   * The operating system type.
   * 
   * @example
   * linux
   */
  osType?: string;
  securityToken?: string;
  /**
   * @remarks
   * The ID of the protected server.
   * 
   * @example
   * sr-000ikcyl8ucxtxl5f7pi
   */
  serverId?: string;
  /**
   * @remarks
   * The UID of the Alibaba Cloud account to which the protected instance belongs.
   * 
   * @example
   * 1234567890123456
   */
  userUid?: number;
  /**
   * @remarks
   * The data volume information.
   * 
   * @example
   * [{"capacity":21473787904,"fsType":"ext4","label":"","used":-1}]
   */
  volumes?: string;
  static names(): { [key: string]: string } {
    return {
      agentVersion: 'AgentVersion',
      bootMode: 'BootMode',
      cpu: 'Cpu',
      disks: 'Disks',
      gatewayId: 'GatewayId',
      hostname: 'Hostname',
      ipAddress: 'IpAddress',
      memory: 'Memory',
      osDetail: 'OsDetail',
      osType: 'OsType',
      securityToken: 'SecurityToken',
      serverId: 'ServerId',
      userUid: 'UserUid',
      volumes: 'Volumes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentVersion: 'string',
      bootMode: 'string',
      cpu: 'number',
      disks: 'string',
      gatewayId: 'string',
      hostname: 'string',
      ipAddress: 'string',
      memory: 'number',
      osDetail: 'string',
      osType: 'string',
      securityToken: 'string',
      serverId: 'string',
      userUid: 'number',
      volumes: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

