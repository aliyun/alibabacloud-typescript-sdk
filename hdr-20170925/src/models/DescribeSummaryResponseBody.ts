// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSummaryResponseBodyReplicationDetailsCriticalServersCriticalServer extends $dara.Model {
  connectionStatus?: string;
  instanceId?: string;
  rpo?: number;
  serverId?: string;
  sitePairId?: string;
  status?: string;
  static names(): { [key: string]: string } {
    return {
      connectionStatus: 'ConnectionStatus',
      instanceId: 'InstanceId',
      rpo: 'Rpo',
      serverId: 'ServerId',
      sitePairId: 'SitePairId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionStatus: 'string',
      instanceId: 'string',
      rpo: 'number',
      serverId: 'string',
      sitePairId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSummaryResponseBodyReplicationDetailsCriticalServers extends $dara.Model {
  criticalServer?: DescribeSummaryResponseBodyReplicationDetailsCriticalServersCriticalServer[];
  static names(): { [key: string]: string } {
    return {
      criticalServer: 'criticalServer',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criticalServer: { 'type': 'array', 'itemType': DescribeSummaryResponseBodyReplicationDetailsCriticalServersCriticalServer },
    };
  }

  validate() {
    if(Array.isArray(this.criticalServer)) {
      $dara.Model.validateArray(this.criticalServer);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSummaryResponseBodyReplicationDetailsNotApplicableServersNotApplicableServer extends $dara.Model {
  connectionStatus?: string;
  instanceId?: string;
  rpo?: number;
  serverId?: string;
  sitePairId?: string;
  status?: string;
  static names(): { [key: string]: string } {
    return {
      connectionStatus: 'ConnectionStatus',
      instanceId: 'InstanceId',
      rpo: 'Rpo',
      serverId: 'ServerId',
      sitePairId: 'SitePairId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionStatus: 'string',
      instanceId: 'string',
      rpo: 'number',
      serverId: 'string',
      sitePairId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSummaryResponseBodyReplicationDetailsNotApplicableServers extends $dara.Model {
  notApplicableServer?: DescribeSummaryResponseBodyReplicationDetailsNotApplicableServersNotApplicableServer[];
  static names(): { [key: string]: string } {
    return {
      notApplicableServer: 'notApplicableServer',
    };
  }

  static types(): { [key: string]: any } {
    return {
      notApplicableServer: { 'type': 'array', 'itemType': DescribeSummaryResponseBodyReplicationDetailsNotApplicableServersNotApplicableServer },
    };
  }

  validate() {
    if(Array.isArray(this.notApplicableServer)) {
      $dara.Model.validateArray(this.notApplicableServer);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSummaryResponseBodyReplicationDetailsWarningServersWarningServer extends $dara.Model {
  connectionStatus?: string;
  instanceId?: string;
  rpo?: number;
  serverId?: string;
  sitePairId?: string;
  status?: string;
  static names(): { [key: string]: string } {
    return {
      connectionStatus: 'ConnectionStatus',
      instanceId: 'InstanceId',
      rpo: 'Rpo',
      serverId: 'ServerId',
      sitePairId: 'SitePairId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionStatus: 'string',
      instanceId: 'string',
      rpo: 'number',
      serverId: 'string',
      sitePairId: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSummaryResponseBodyReplicationDetailsWarningServers extends $dara.Model {
  warningServer?: DescribeSummaryResponseBodyReplicationDetailsWarningServersWarningServer[];
  static names(): { [key: string]: string } {
    return {
      warningServer: 'warningServer',
    };
  }

  static types(): { [key: string]: any } {
    return {
      warningServer: { 'type': 'array', 'itemType': DescribeSummaryResponseBodyReplicationDetailsWarningServersWarningServer },
    };
  }

  validate() {
    if(Array.isArray(this.warningServer)) {
      $dara.Model.validateArray(this.warningServer);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSummaryResponseBodyReplicationDetails extends $dara.Model {
  criticalServers?: DescribeSummaryResponseBodyReplicationDetailsCriticalServers;
  notApplicableServers?: DescribeSummaryResponseBodyReplicationDetailsNotApplicableServers;
  warningServers?: DescribeSummaryResponseBodyReplicationDetailsWarningServers;
  static names(): { [key: string]: string } {
    return {
      criticalServers: 'CriticalServers',
      notApplicableServers: 'NotApplicableServers',
      warningServers: 'WarningServers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criticalServers: DescribeSummaryResponseBodyReplicationDetailsCriticalServers,
      notApplicableServers: DescribeSummaryResponseBodyReplicationDetailsNotApplicableServers,
      warningServers: DescribeSummaryResponseBodyReplicationDetailsWarningServers,
    };
  }

  validate() {
    if(this.criticalServers && typeof (this.criticalServers as any).validate === 'function') {
      (this.criticalServers as any).validate();
    }
    if(this.notApplicableServers && typeof (this.notApplicableServers as any).validate === 'function') {
      (this.notApplicableServers as any).validate();
    }
    if(this.warningServers && typeof (this.warningServers as any).validate === 'function') {
      (this.warningServers as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSummaryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The number of database servers.
   * 
   * @example
   * 0
   */
  dbServerCount?: number;
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The replication status statistics information.
   */
  replicationDetails?: DescribeSummaryResponseBodyReplicationDetails;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DE78056B-E82A-52FD-BF5E-F737D8B63845
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of protected servers.
   * 
   * @example
   * 2
   */
  serverCount?: number;
  /**
   * @remarks
   * The number of sites.
   * 
   * @example
   * 4
   */
  siteCount?: number;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of site pairs.
   * 
   * @example
   * 10
   */
  totalSize?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      dbServerCount: 'DbServerCount',
      message: 'Message',
      replicationDetails: 'ReplicationDetails',
      requestId: 'RequestId',
      serverCount: 'ServerCount',
      siteCount: 'SiteCount',
      success: 'Success',
      totalSize: 'TotalSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      dbServerCount: 'number',
      message: 'string',
      replicationDetails: DescribeSummaryResponseBodyReplicationDetails,
      requestId: 'string',
      serverCount: 'number',
      siteCount: 'number',
      success: 'boolean',
      totalSize: 'number',
    };
  }

  validate() {
    if(this.replicationDetails && typeof (this.replicationDetails as any).validate === 'function') {
      (this.replicationDetails as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

