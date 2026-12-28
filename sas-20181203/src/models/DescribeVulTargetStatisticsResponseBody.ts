// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVulTargetStatisticsResponseBodyTargetStatsTargets extends $dara.Model {
  /**
   * @remarks
   * The configuration application type. Valid values:
   * 
   * - **add**: Applies to the server.
   * - **del**: Does not apply to the server.
   * 
   * @example
   * add
   */
  flag?: string;
  /**
   * @remarks
   * The group ID or UUID of the asset to which the configuration applies.
   * 
   * @example
   * 0011ea53-738c-4bff-93be-ce6a1cc9****
   */
  target?: string;
  /**
   * @remarks
   * The target type. Valid values:
   * 
   * - **uuid**: asset
   * - **groupId**: server group
   * 
   * @example
   * uuid
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      flag: 'Flag',
      target: 'Target',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      flag: 'string',
      target: 'string',
      targetType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVulTargetStatisticsResponseBodyTargetStats extends $dara.Model {
  /**
   * @remarks
   * The list of target servers for the assets.
   */
  targets?: DescribeVulTargetStatisticsResponseBodyTargetStatsTargets[];
  /**
   * @remarks
   * The total number of queried assets.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  /**
   * @remarks
   * The number of servers to which the configuration applies.
   * 
   * @example
   * 1
   */
  uuidCount?: number;
  /**
   * @remarks
   * The type of the vulnerability to query. Valid values:
   * 
   * - cve: Linux vulnerability
   * - sys: Windows vulnerability
   * - cms: Web-CMS vulnerability
   * - emg: Emergency vulnerability
   * 
   * @example
   * cve
   */
  vulType?: string;
  static names(): { [key: string]: string } {
    return {
      targets: 'Targets',
      totalCount: 'TotalCount',
      uuidCount: 'UuidCount',
      vulType: 'VulType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      targets: { 'type': 'array', 'itemType': DescribeVulTargetStatisticsResponseBodyTargetStatsTargets },
      totalCount: 'number',
      uuidCount: 'number',
      vulType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.targets)) {
      $dara.Model.validateArray(this.targets);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVulTargetStatisticsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries returned per page in a paging query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 23AD0BD2-8771-5647-819E-6BA51E212F80
   */
  requestId?: string;
  /**
   * @remarks
   * The statistical results of the vulnerability configurations.
   */
  targetStats?: DescribeVulTargetStatisticsResponseBodyTargetStats[];
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      targetStats: 'TargetStats',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      pageSize: 'number',
      requestId: 'string',
      targetStats: { 'type': 'array', 'itemType': DescribeVulTargetStatisticsResponseBodyTargetStats },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.targetStats)) {
      $dara.Model.validateArray(this.targetStats);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

