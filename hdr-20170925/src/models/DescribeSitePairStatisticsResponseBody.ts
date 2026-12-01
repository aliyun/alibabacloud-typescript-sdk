// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSitePairStatisticsResponseBodyPrimarySiteGatewayInfo extends $dara.Model {
  /**
   * @remarks
   * Gateway ID.
   * 
   * @example
   * gw-000bzkmmlwgzptnzsdnh
   */
  gatewayId?: string;
  /**
   * @remarks
   * Timestamp of the last gateway heartbeat.
   * 
   * @example
   * 1642562996
   */
  heartbeatedTime?: number;
  /**
   * @remarks
   * Gateway status.
   * 
   * @example
   * connected
   */
  status?: string;
  /**
   * @remarks
   * Gateway version.
   * 
   * @example
   * 3.7.3
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      heartbeatedTime: 'HeartbeatedTime',
      status: 'Status',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      heartbeatedTime: 'number',
      status: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSitePairStatisticsResponseBodyPrimarySiteServersServer extends $dara.Model {
  agentVersion?: string;
  connectionStatus?: string;
  ipAddress?: string;
  serverId?: string;
  static names(): { [key: string]: string } {
    return {
      agentVersion: 'AgentVersion',
      connectionStatus: 'ConnectionStatus',
      ipAddress: 'IpAddress',
      serverId: 'ServerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentVersion: 'string',
      connectionStatus: 'string',
      ipAddress: 'string',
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

export class DescribeSitePairStatisticsResponseBodyPrimarySiteServers extends $dara.Model {
  server?: DescribeSitePairStatisticsResponseBodyPrimarySiteServersServer[];
  static names(): { [key: string]: string } {
    return {
      server: 'server',
    };
  }

  static types(): { [key: string]: any } {
    return {
      server: { 'type': 'array', 'itemType': DescribeSitePairStatisticsResponseBodyPrimarySiteServersServer },
    };
  }

  validate() {
    if(Array.isArray(this.server)) {
      $dara.Model.validateArray(this.server);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSitePairStatisticsResponseBodySecondarySiteGatewayInfo extends $dara.Model {
  /**
   * @remarks
   * Gateway ID.
   * 
   * @example
   * gw-0005qxusucbigzug9wpe
   */
  gatewayId?: string;
  /**
   * @remarks
   * Timestamp of the last gateway heartbeat.
   * 
   * @example
   * 1642562996
   */
  heartbeatedTime?: number;
  /**
   * @remarks
   * Gateway status.
   * 
   * @example
   * connected
   */
  status?: string;
  /**
   * @remarks
   * Gateway version.
   * 
   * @example
   * 3.7.3
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayId: 'GatewayId',
      heartbeatedTime: 'HeartbeatedTime',
      status: 'Status',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayId: 'string',
      heartbeatedTime: 'number',
      status: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSitePairStatisticsResponseBodySecondarySiteServersServer extends $dara.Model {
  agentVersion?: string;
  connectionStatus?: string;
  ipAddress?: string;
  serverId?: string;
  static names(): { [key: string]: string } {
    return {
      agentVersion: 'AgentVersion',
      connectionStatus: 'ConnectionStatus',
      ipAddress: 'IpAddress',
      serverId: 'ServerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentVersion: 'string',
      connectionStatus: 'string',
      ipAddress: 'string',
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

export class DescribeSitePairStatisticsResponseBodySecondarySiteServers extends $dara.Model {
  server?: DescribeSitePairStatisticsResponseBodySecondarySiteServersServer[];
  static names(): { [key: string]: string } {
    return {
      server: 'server',
    };
  }

  static types(): { [key: string]: any } {
    return {
      server: { 'type': 'array', 'itemType': DescribeSitePairStatisticsResponseBodySecondarySiteServersServer },
    };
  }

  validate() {
    if(Array.isArray(this.server)) {
      $dara.Model.validateArray(this.server);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSitePairStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * Status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * Response message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * Information about the primary site gateway.
   */
  primarySiteGatewayInfo?: DescribeSitePairStatisticsResponseBodyPrimarySiteGatewayInfo;
  primarySiteServers?: DescribeSitePairStatisticsResponseBodyPrimarySiteServers;
  /**
   * @remarks
   * Request ID.
   * 
   * @example
   * C0D9AAEE-8A21-5693-BCBD-8548914E4F3B
   */
  requestId?: string;
  /**
   * @remarks
   * Information about the secondary site gateway.
   */
  secondarySiteGatewayInfo?: DescribeSitePairStatisticsResponseBodySecondarySiteGatewayInfo;
  secondarySiteServers?: DescribeSitePairStatisticsResponseBodySecondarySiteServers;
  /**
   * @remarks
   * Indicates whether the request succeeded.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      primarySiteGatewayInfo: 'PrimarySiteGatewayInfo',
      primarySiteServers: 'PrimarySiteServers',
      requestId: 'RequestId',
      secondarySiteGatewayInfo: 'SecondarySiteGatewayInfo',
      secondarySiteServers: 'SecondarySiteServers',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      primarySiteGatewayInfo: DescribeSitePairStatisticsResponseBodyPrimarySiteGatewayInfo,
      primarySiteServers: DescribeSitePairStatisticsResponseBodyPrimarySiteServers,
      requestId: 'string',
      secondarySiteGatewayInfo: DescribeSitePairStatisticsResponseBodySecondarySiteGatewayInfo,
      secondarySiteServers: DescribeSitePairStatisticsResponseBodySecondarySiteServers,
      success: 'boolean',
    };
  }

  validate() {
    if(this.primarySiteGatewayInfo && typeof (this.primarySiteGatewayInfo as any).validate === 'function') {
      (this.primarySiteGatewayInfo as any).validate();
    }
    if(this.primarySiteServers && typeof (this.primarySiteServers as any).validate === 'function') {
      (this.primarySiteServers as any).validate();
    }
    if(this.secondarySiteGatewayInfo && typeof (this.secondarySiteGatewayInfo as any).validate === 'function') {
      (this.secondarySiteGatewayInfo as any).validate();
    }
    if(this.secondarySiteServers && typeof (this.secondarySiteServers as any).validate === 'function') {
      (this.secondarySiteServers as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

