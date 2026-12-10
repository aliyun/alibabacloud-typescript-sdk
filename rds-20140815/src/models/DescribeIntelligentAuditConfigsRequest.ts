// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeIntelligentAuditConfigsRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration status filter for discovery mode. If this parameter is not specified, the server processes it as ACTIVE by default.
   * 
   * @example
   * ACTIVE
   */
  auditStatus?: string;
  /**
   * @remarks
   * The list of instance IDs, separated by commas. Up to 100 instances are supported. If this parameter is left empty, the system directly discovers instances that have SQL assets enabled for the current account in the specified region.
   * 
   * @example
   * rm-uf6wjk5xxxxxxx,rm-bp1xxxxxxx
   */
  DBInstanceNames?: string;
  /**
   * @remarks
   * The number of instances per page in discovery mode. If this parameter is not specified, the server processes it as 100 by default. The maximum value is 500.
   * 
   * @example
   * 1
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor for discovery mode. Do not specify this parameter for the first request. For subsequent requests, pass the NextToken value returned in the response as is.
   * 
   * @example
   * opaque-token-from-previous-response
   */
  nextToken?: string;
  /**
   * @remarks
   * The region ID. This parameter is required in discovery mode and recommended in specified instance mode.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      auditStatus: 'AuditStatus',
      DBInstanceNames: 'DBInstanceNames',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditStatus: 'string',
      DBInstanceNames: 'string',
      maxResults: 'number',
      nextToken: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

