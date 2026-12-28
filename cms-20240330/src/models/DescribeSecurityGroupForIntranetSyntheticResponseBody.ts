// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSecurityGroupForIntranetSyntheticResponseBodySecurityGroups extends $dara.Model {
  /**
   * @remarks
   * The ID of the security group.
   * 
   * @example
   * sg-bp67acfmxazb4p****
   */
  securityGroupId?: string;
  /**
   * @remarks
   * The name of the security group.
   * 
   * @example
   * SGTestName
   */
  securityGroupName?: string;
  static names(): { [key: string]: string } {
    return {
      securityGroupId: 'securityGroupId',
      securityGroupName: 'securityGroupName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityGroupId: 'string',
      securityGroupName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSecurityGroupForIntranetSyntheticResponseBody extends $dara.Model {
  /**
   * @remarks
   * The message returned by the API operation.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number of the returned results. The page number for aggregated results is 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page for paginated responses. The number of security groups returned in the current response for aggregated responses.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 12A3B45C-D678-4012-ABC3-456D7E8901FA
   */
  requestId?: string;
  /**
   * @remarks
   * The list of unmanaged security groups that meet the query conditions. Each item includes the security group ID and name.
   */
  securityGroups?: DescribeSecurityGroupForIntranetSyntheticResponseBodySecurityGroups[];
  /**
   * @remarks
   * The result status returned by the API operation. A value of `true` indicates success, and a value of `false` indicates failure.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of security groups in the ECS query results for paginated responses. The total number of security groups returned in the current response for aggregated responses.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      message: 'message',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      requestId: 'requestId',
      securityGroups: 'securityGroups',
      success: 'success',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      securityGroups: { 'type': 'array', 'itemType': DescribeSecurityGroupForIntranetSyntheticResponseBodySecurityGroups },
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.securityGroups)) {
      $dara.Model.validateArray(this.securityGroups);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

