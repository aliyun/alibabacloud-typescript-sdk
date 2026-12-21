// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasInstancesResponseBodyInstances extends $dara.Model {
  /**
   * @remarks
   * The access method of the instance. Valid values:
   * - ATTACH: Automatic access.
   * - MANUAL: Manual access.
   * - ACK: ACK access.
   * - SAE: SAE access.
   * 
   * @example
   * ATTACH
   */
  accessMethod?: string;
  /**
   * @remarks
   * The version of the RASP agent.
   * 
   * @example
   * 1.0.1
   */
  agentVersion?: string;
  /**
   * @remarks
   * The application ID.
   * 
   * @example
   * 67c7bf86301e0b331dda69fb
   */
  applicationId?: string;
  /**
   * @remarks
   * The application name.
   * 
   * @example
   * Multi-template application verification
   */
  applicationName?: string;
  /**
   * @remarks
   * Specifies whether protection circuit breaking is triggered. Valid values:
   * - true: Circuit breaking is triggered.
   * - false: Circuit breaking is not triggered.
   * 
   * @example
   * false
   */
  circuitSwitch?: boolean;
  /**
   * @remarks
   * The host ID.
   * 
   * @example
   * 100.120.160.154
   */
  hostId?: string;
  /**
   * @remarks
   * The hostname of the host where the instance resides.
   * 
   * @example
   * myhost
   */
  hostname?: string;
  /**
   * @remarks
   * The IP address.
   * 
   * @example
   * 113.77.105.73
   */
  ip?: string;
  /**
   * @remarks
   * The programming language used by the application. Valid values:
   * - java: Java.
   * - nodejs: Node.js.
   * - php: PHP.
   * - python: Python.
   * 
   * @example
   * php
   */
  language?: string;
  /**
   * @remarks
   * The version of the programming language used by the application.
   * 
   * @example
   * 1.8
   */
  languageVersion?: string;
  /**
   * @remarks
   * The name of the operating system.
   * 
   * @example
   * linux
   */
  osName?: string;
  /**
   * @remarks
   * The version of the operating system. This value is not returned currently.
   * 
   * @example
   * 7.9
   */
  osVersion?: string;
  /**
   * @remarks
   * The process ID of the instance.
   * 
   * @example
   * 12345
   */
  pid?: string;
  /**
   * @remarks
   * The programming language used by the application. Valid values:
   * - java: Java.
   * - nodejs: Node.js.
   * - php: PHP.
   * - python: Python.
   * 
   * @example
   * java
   */
  raspType?: string;
  /**
   * @remarks
   * The authorization status of the instance. Valid values:
   * - 0: Authorized.
   * - 1: Unauthorized.
   * 
   * @example
   * 0
   */
  saleValidity?: number;
  /**
   * @remarks
   * The instance status. Valid values:
   * - online: Online.
   * - offline: Offline.
   * 
   * @example
   * online
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      accessMethod: 'AccessMethod',
      agentVersion: 'AgentVersion',
      applicationId: 'ApplicationId',
      applicationName: 'ApplicationName',
      circuitSwitch: 'CircuitSwitch',
      hostId: 'HostId',
      hostname: 'Hostname',
      ip: 'Ip',
      language: 'Language',
      languageVersion: 'LanguageVersion',
      osName: 'OsName',
      osVersion: 'OsVersion',
      pid: 'Pid',
      raspType: 'RaspType',
      saleValidity: 'SaleValidity',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessMethod: 'string',
      agentVersion: 'string',
      applicationId: 'string',
      applicationName: 'string',
      circuitSwitch: 'boolean',
      hostId: 'string',
      hostname: 'string',
      ip: 'string',
      language: 'string',
      languageVersion: 'string',
      osName: 'string',
      osVersion: 'string',
      pid: 'string',
      raspType: 'string',
      saleValidity: 'number',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSasInstancesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of application protection instances.
   */
  instances?: DescribeSasInstancesResponseBodyInstances[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 43E763AE-E620-50FC-9859-055886036D1A
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of instances that meet the query conditions.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      instances: 'Instances',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instances: { 'type': 'array', 'itemType': DescribeSasInstancesResponseBodyInstances },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

