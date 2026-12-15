// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { FindingsStatisticsExternalAccessFindingsStatisticsResourceTypeStatisticsValue } from "./FindingsStatisticsExternalAccessFindingsStatisticsResourceTypeStatisticsValue";


export class GetFindingsStatisticsResponseBodyFindingsStatisticsExternalAccessFindingsStatistics extends $dara.Model {
  /**
   * @remarks
   * The statistics information of analysis results for each resource type.
   * 
   * @example
   * {"ACS::RAM::Role":{"TotalActiveCrossAccount":10,"TotalActivePublic":5}}
   */
  resourceTypeStatistics?: { [key: string]: FindingsStatisticsExternalAccessFindingsStatisticsResourceTypeStatisticsValue };
  /**
   * @remarks
   * The total number of active findings.
   * 
   * @example
   * 100
   */
  totalActiveFindings?: number;
  /**
   * @remarks
   * The total number of archived findings.
   * 
   * @example
   * 50
   */
  totalArchivedFindings?: number;
  /**
   * @remarks
   * The total number of resolved findings.
   * 
   * @example
   * 400
   */
  totalResolvedFindings?: number;
  static names(): { [key: string]: string } {
    return {
      resourceTypeStatistics: 'ResourceTypeStatistics',
      totalActiveFindings: 'TotalActiveFindings',
      totalArchivedFindings: 'TotalArchivedFindings',
      totalResolvedFindings: 'TotalResolvedFindings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceTypeStatistics: { 'type': 'map', 'keyType': 'string', 'valueType': FindingsStatisticsExternalAccessFindingsStatisticsResourceTypeStatisticsValue },
      totalActiveFindings: 'number',
      totalArchivedFindings: 'number',
      totalResolvedFindings: 'number',
    };
  }

  validate() {
    if(this.resourceTypeStatistics) {
      $dara.Model.validateMap(this.resourceTypeStatistics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingsStatisticsResponseBodyFindingsStatisticsOverPrivilegedFindingsStatisticsOverPrivilegedTypeStatistics extends $dara.Model {
  /**
   * @remarks
   * The number of active findings for the type.
   * 
   * @example
   * 10
   */
  activeFindingsCount?: number;
  /**
   * @remarks
   * The over-privileged finding type.
   * 
   * @example
   * SuperUser
   */
  overPrivilegedType?: string;
  static names(): { [key: string]: string } {
    return {
      activeFindingsCount: 'ActiveFindingsCount',
      overPrivilegedType: 'OverPrivilegedType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activeFindingsCount: 'number',
      overPrivilegedType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingsStatisticsResponseBodyFindingsStatisticsOverPrivilegedFindingsStatisticsTopAccounts extends $dara.Model {
  /**
   * @remarks
   * The ID of the Alibaba Cloud account.
   * 
   * @example
   * 123456789012345
   */
  accountId?: string;
  /**
   * @remarks
   * The number of active findings for the account.
   * 
   * @example
   * 30
   */
  activeFindingsCount?: number;
  /**
   * @remarks
   * The number of active findings for each finding type.
   * 
   * @example
   * {"SuperUser":10,"SuperRole":3}
   */
  details?: { [key: string]: number };
  static names(): { [key: string]: string } {
    return {
      accountId: 'AccountId',
      activeFindingsCount: 'ActiveFindingsCount',
      details: 'Details',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      activeFindingsCount: 'number',
      details: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
    };
  }

  validate() {
    if(this.details) {
      $dara.Model.validateMap(this.details);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingsStatisticsResponseBodyFindingsStatisticsOverPrivilegedFindingsStatistics extends $dara.Model {
  /**
   * @remarks
   * The list of over-privileged finding types and their counts.
   */
  overPrivilegedTypeStatistics?: GetFindingsStatisticsResponseBodyFindingsStatisticsOverPrivilegedFindingsStatisticsOverPrivilegedTypeStatistics[];
  /**
   * @remarks
   * The information about the top 10 Alibaba Cloud accounts with the most active findings. This parameter is returned only when the scope is set to RD. If the scope is set to Account, an empty value is returned.
   */
  topAccounts?: GetFindingsStatisticsResponseBodyFindingsStatisticsOverPrivilegedFindingsStatisticsTopAccounts[];
  /**
   * @remarks
   * The total number of active findings.
   * 
   * @example
   * 100
   */
  totalActiveFindings?: number;
  /**
   * @remarks
   * The total number of archived findings.
   * 
   * @example
   * 50
   */
  totalArchivedFindings?: number;
  /**
   * @remarks
   * The total number of resolved findings.
   * 
   * @example
   * 400
   */
  totalResolvedFindings?: number;
  static names(): { [key: string]: string } {
    return {
      overPrivilegedTypeStatistics: 'OverPrivilegedTypeStatistics',
      topAccounts: 'TopAccounts',
      totalActiveFindings: 'TotalActiveFindings',
      totalArchivedFindings: 'TotalArchivedFindings',
      totalResolvedFindings: 'TotalResolvedFindings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      overPrivilegedTypeStatistics: { 'type': 'array', 'itemType': GetFindingsStatisticsResponseBodyFindingsStatisticsOverPrivilegedFindingsStatisticsOverPrivilegedTypeStatistics },
      topAccounts: { 'type': 'array', 'itemType': GetFindingsStatisticsResponseBodyFindingsStatisticsOverPrivilegedFindingsStatisticsTopAccounts },
      totalActiveFindings: 'number',
      totalArchivedFindings: 'number',
      totalResolvedFindings: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.overPrivilegedTypeStatistics)) {
      $dara.Model.validateArray(this.overPrivilegedTypeStatistics);
    }
    if(Array.isArray(this.topAccounts)) {
      $dara.Model.validateArray(this.topAccounts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingsStatisticsResponseBodyFindingsStatistics extends $dara.Model {
  /**
   * @remarks
   * The statistics information of analysis results for the ExternalAccess analyzer.
   */
  externalAccessFindingsStatistics?: GetFindingsStatisticsResponseBodyFindingsStatisticsExternalAccessFindingsStatistics;
  /**
   * @remarks
   * The statistics information of analysis results for the OverPrivileged analyzer.
   */
  overPrivilegedFindingsStatistics?: GetFindingsStatisticsResponseBodyFindingsStatisticsOverPrivilegedFindingsStatistics;
  static names(): { [key: string]: string } {
    return {
      externalAccessFindingsStatistics: 'ExternalAccessFindingsStatistics',
      overPrivilegedFindingsStatistics: 'OverPrivilegedFindingsStatistics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      externalAccessFindingsStatistics: GetFindingsStatisticsResponseBodyFindingsStatisticsExternalAccessFindingsStatistics,
      overPrivilegedFindingsStatistics: GetFindingsStatisticsResponseBodyFindingsStatisticsOverPrivilegedFindingsStatistics,
    };
  }

  validate() {
    if(this.externalAccessFindingsStatistics && typeof (this.externalAccessFindingsStatistics as any).validate === 'function') {
      (this.externalAccessFindingsStatistics as any).validate();
    }
    if(this.overPrivilegedFindingsStatistics && typeof (this.overPrivilegedFindingsStatistics as any).validate === 'function') {
      (this.overPrivilegedFindingsStatistics as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingsStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The statistics details of the findings.
   */
  findingsStatistics?: GetFindingsStatisticsResponseBodyFindingsStatistics;
  /**
   * @remarks
   * The last update time of the statistics. The time is in ISO 8601 format and in the UTC time zone.
   * 
   * @example
   * 2024-03-01T10:00:00Z
   */
  lastUpdatedTime?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      findingsStatistics: 'FindingsStatistics',
      lastUpdatedTime: 'LastUpdatedTime',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      findingsStatistics: GetFindingsStatisticsResponseBodyFindingsStatistics,
      lastUpdatedTime: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.findingsStatistics && typeof (this.findingsStatistics as any).validate === 'function') {
      (this.findingsStatistics as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

