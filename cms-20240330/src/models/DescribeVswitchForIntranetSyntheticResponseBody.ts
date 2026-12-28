// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVswitchForIntranetSyntheticResponseBodyVswitches extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the zone where the vSwitch resides supports internal network probing. A value of `true` indicates that internal network probing is supported. A value of `false` indicates that internal network probing is not supported.
   */
  available?: boolean;
  /**
   * @remarks
   * The ID of the vSwitch.
   * 
   * @example
   * vsw-25bcdxs7pv1****
   */
  vswitchId?: string;
  /**
   * @remarks
   * The name of the vSwitch.
   * 
   * @example
   * vSwitch
   */
  vswitchName?: string;
  /**
   * @remarks
   * The zone ID of the vSwitch.
   * 
   * @example
   * cn-hangzhou-d
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      available: 'available',
      vswitchId: 'vswitchId',
      vswitchName: 'vswitchName',
      zoneId: 'zoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      available: 'boolean',
      vswitchId: 'string',
      vswitchName: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVswitchForIntranetSyntheticResponseBody extends $dara.Model {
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
   * The page number of the query result. When `queryAll=true` and pagination information is returned, this value is 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in a paged query. When `queryAll=true`, this value is the number of vSwitches returned in the current response.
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
   * 12A3B45C-D67E-48F9-A012-3456789BCD01
   */
  requestId?: string;
  /**
   * @remarks
   * The processing status returned by the API operation. A value of `true` indicates success, and a value of `false` indicates failure.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of vSwitches that meet the query conditions. When `queryAll=true`, this value is the number of vSwitches returned in the current response.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  /**
   * @remarks
   * The list of vSwitches that meet the query conditions. Each item includes the vSwitch ID, name, zone, and availability status for internal network probing.
   */
  vswitches?: DescribeVswitchForIntranetSyntheticResponseBodyVswitches[];
  static names(): { [key: string]: string } {
    return {
      message: 'message',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      requestId: 'requestId',
      success: 'success',
      totalCount: 'totalCount',
      vswitches: 'vswitches',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
      vswitches: { 'type': 'array', 'itemType': DescribeVswitchForIntranetSyntheticResponseBodyVswitches },
    };
  }

  validate() {
    if(Array.isArray(this.vswitches)) {
      $dara.Model.validateArray(this.vswitches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

