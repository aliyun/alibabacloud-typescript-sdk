// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The access method of the instance. Valid values:
   * - ATTACH: Automatic access.
   * - MANUAL: Manual access.
   * - ACK: ACK access.
   * - SAE: SAE access.
   * 
   * @example
   * MANUAL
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
   * 67e283ee866f097cf07d07bf
   */
  applicationId?: string;
  /**
   * @remarks
   * Specifies whether to query only instances that have triggered circuit breaking for protection. If you set this parameter to true, only instances with circuit breaking triggered are returned. If you set this parameter to false or do not specify this parameter, instances are not filtered by circuit breaking status.
   * 
   * @example
   * false
   */
  circuitSwitch?: boolean;
  /**
   * @remarks
   * The list of host IDs.
   */
  hostIdList?: string[];
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * myhost
   */
  hostName?: string;
  /**
   * @remarks
   * The compatibility parameter. This parameter does not take effect. Use HostName instead.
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
   * 172.20.80.18
   */
  ip?: string;
  /**
   * @remarks
   * The page number to query. Pages start from 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Valid values: 1 to 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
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
      circuitSwitch: 'CircuitSwitch',
      hostIdList: 'HostIdList',
      hostName: 'HostName',
      hostname: 'Hostname',
      ip: 'Ip',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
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
      circuitSwitch: 'boolean',
      hostIdList: { 'type': 'array', 'itemType': 'string' },
      hostName: 'string',
      hostname: 'string',
      ip: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      raspType: 'string',
      saleValidity: 'number',
      state: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.hostIdList)) {
      $dara.Model.validateArray(this.hostIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

