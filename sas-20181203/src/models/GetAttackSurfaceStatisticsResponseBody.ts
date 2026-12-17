// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAttackSurfaceStatisticsResponseBodyStatisticsAssetInfo extends $dara.Model {
  /**
   * @remarks
   * The type of the cloud service asset.
   * 
   * @example
   * 0
   */
  assetType?: number;
  /**
   * @remarks
   * The ID of the cloud service asset instance.
   * 
   * @example
   * i-bp18ifsr1tu1dx39****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the instance.
   * 
   * @example
   * db-server-01
   */
  instanceName?: string;
  /**
   * @remarks
   * The vendor of the cloud service asset.
   * 
   * @example
   * 0
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetType: 'AssetType',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetType: 'number',
      instanceId: 'string',
      instanceName: 'string',
      vendor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceStatisticsResponseBodyStatisticsAssetTypeCatalog extends $dara.Model {
  /**
   * @remarks
   * The list of asset types.
   */
  assetTypes?: number[];
  /**
   * @remarks
   * The vendor of the cloud service asset.
   * 
   * @example
   * 0
   */
  vendor?: number;
  static names(): { [key: string]: string } {
    return {
      assetTypes: 'AssetTypes',
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetTypes: { 'type': 'array', 'itemType': 'number' },
      vendor: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.assetTypes)) {
      $dara.Model.validateArray(this.assetTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceStatisticsResponseBodyStatisticsPathInfo extends $dara.Model {
  /**
   * @remarks
   * The ID of the attack path event.
   * > You can call the [ListAttackPathEvent](~~ListAttackPathEvent~~) operation to query the event ID.
   * 
   * @example
   * 123
   */
  eventId?: number;
  /**
   * @remarks
   * The number of attack paths.
   * 
   * @example
   * 10
   */
  pathCnt?: number;
  /**
   * @remarks
   * The path score. The value is a decimal number ranging from 0 to 10 and is rounded to two decimal places. A larger value indicates a higher path risk.
   * 
   * @example
   * 8.50
   */
  pathScore?: number;
  /**
   * @remarks
   * The list of path types.
   */
  pathType?: string[];
  /**
   * @remarks
   * The ID of the risky asset.
   * 
   * @example
   * 12345
   */
  riskAssetId?: number;
  /**
   * @remarks
   * The number of risks.
   * 
   * @example
   * 5
   */
  riskCnt?: number;
  /**
   * @remarks
   * The risk level. Valid values:
   * - **high**: high-risk
   * - **medium**: medium-risk
   * - **low**: low-risk
   * 
   * @example
   * high
   */
  riskLevel?: string;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
      pathCnt: 'PathCnt',
      pathScore: 'PathScore',
      pathType: 'PathType',
      riskAssetId: 'RiskAssetId',
      riskCnt: 'RiskCnt',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'number',
      pathCnt: 'number',
      pathScore: 'number',
      pathType: { 'type': 'array', 'itemType': 'string' },
      riskAssetId: 'number',
      riskCnt: 'number',
      riskLevel: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.pathType)) {
      $dara.Model.validateArray(this.pathType);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceStatisticsResponseBodyStatisticsStatusInfo extends $dara.Model {
  /**
   * @remarks
   * The number of confirmed (ASSIGNED) events.
   * 
   * @example
   * 1
   */
  confirmedCnt?: number;
  /**
   * @remarks
   * The number of unconfirmed (UNCONFIRMED) events.
   * 
   * @example
   * 2
   */
  unconfirmedCnt?: number;
  /**
   * @remarks
   * The number of events under investigation (UNDER_INVESTIGATION).
   * 
   * @example
   * 3
   */
  uninvestigatedCnt?: number;
  static names(): { [key: string]: string } {
    return {
      confirmedCnt: 'ConfirmedCnt',
      unconfirmedCnt: 'UnconfirmedCnt',
      uninvestigatedCnt: 'UninvestigatedCnt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confirmedCnt: 'number',
      unconfirmedCnt: 'number',
      uninvestigatedCnt: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceStatisticsResponseBodyStatistics extends $dara.Model {
  /**
   * @remarks
   * The asset information.
   */
  assetInfo?: GetAttackSurfaceStatisticsResponseBodyStatisticsAssetInfo;
  /**
   * @remarks
   * The asset type catalog information.
   */
  assetTypeCatalog?: GetAttackSurfaceStatisticsResponseBodyStatisticsAssetTypeCatalog;
  /**
   * @remarks
   * The statistical count.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The key of the statistical item. The value varies based on the statistical scenario. For example, the value can be Shadow, OuterCloud, or InnerCloud in the domain name asset or public IP address distribution scenario.
   * 
   * @example
   * OuterCloud
   */
  key?: string;
  /**
   * @remarks
   * The attack path information.
   */
  pathInfo?: GetAttackSurfaceStatisticsResponseBodyStatisticsPathInfo;
  /**
   * @remarks
   * The statistical ratio. The value is a decimal number ranging from 0 to 1.
   * 
   * @example
   * 0.5
   */
  ratio?: number;
  /**
   * @remarks
   * The statistical scenario.
   * 
   * @example
   * DomainAsset
   */
  scene?: string;
  /**
   * @remarks
   * The attack path event status statistics.
   */
  statusInfo?: GetAttackSurfaceStatisticsResponseBodyStatisticsStatusInfo;
  static names(): { [key: string]: string } {
    return {
      assetInfo: 'AssetInfo',
      assetTypeCatalog: 'AssetTypeCatalog',
      count: 'Count',
      key: 'Key',
      pathInfo: 'PathInfo',
      ratio: 'Ratio',
      scene: 'Scene',
      statusInfo: 'StatusInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetInfo: GetAttackSurfaceStatisticsResponseBodyStatisticsAssetInfo,
      assetTypeCatalog: GetAttackSurfaceStatisticsResponseBodyStatisticsAssetTypeCatalog,
      count: 'number',
      key: 'string',
      pathInfo: GetAttackSurfaceStatisticsResponseBodyStatisticsPathInfo,
      ratio: 'number',
      scene: 'string',
      statusInfo: GetAttackSurfaceStatisticsResponseBodyStatisticsStatusInfo,
    };
  }

  validate() {
    if(this.assetInfo && typeof (this.assetInfo as any).validate === 'function') {
      (this.assetInfo as any).validate();
    }
    if(this.assetTypeCatalog && typeof (this.assetTypeCatalog as any).validate === 'function') {
      (this.assetTypeCatalog as any).validate();
    }
    if(this.pathInfo && typeof (this.pathInfo as any).validate === 'function') {
      (this.pathInfo as any).validate();
    }
    if(this.statusInfo && typeof (this.statusInfo as any).validate === 'function') {
      (this.statusInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. This ID is generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * 89AD16CC-97EE-50F3-9B12-9E28E5C8****
   */
  requestId?: string;
  /**
   * @remarks
   * The list of attack surface statistics information.
   */
  statistics?: GetAttackSurfaceStatisticsResponseBodyStatistics[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      statistics: 'Statistics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      statistics: { 'type': 'array', 'itemType': GetAttackSurfaceStatisticsResponseBodyStatistics },
    };
  }

  validate() {
    if(Array.isArray(this.statistics)) {
      $dara.Model.validateArray(this.statistics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

