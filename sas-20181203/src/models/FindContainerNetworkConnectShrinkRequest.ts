// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FindContainerNetworkConnectShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The query type of the element to query. Valid values:
   * 
   * - **NODE**: node information.
   * - **EDGE**: connection information.
   * 
   * > This parameter is required. If this parameter is not provided, the API returns HTTP 400 with the error code -101.
   * 
   * @example
   * EDGE
   */
  criteriaType?: string;
  /**
   * @remarks
   * The number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The destination node information, which is used to filter destination nodes.
   * 
   * > Both **SrcNode** and **DstNode** are required. If either parameter is not provided, the API returns HTTP 400 with the error code -101.
   */
  dstNodeShrink?: string;
  /**
   * @remarks
   * The end time of the network connectivity. The value is a UNIX timestamp in milliseconds.
   * 
   * > Both **StartTime** and **EndTime** are required, and **StartTime** must be earlier than **EndTime**. The interval between the two cannot exceed 7 days. If either parameter is not provided or the requirements are not met, the API returns HTTP 400 with the error code -101.
   * 
   * @example
   * 1649260799999
   */
  endTime?: number;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paged query. Default value: 20. If this parameter is left empty, 20 entries are returned by default.
   * > Do not leave this parameter empty.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The source node information, which is used to filter source nodes.
   * 
   * > Both **SrcNode** and **DstNode** are required. If either parameter is not provided, the API returns HTTP 400 with the error code -101.
   */
  srcNodeShrink?: string;
  /**
   * @remarks
   * The start time of the network connectivity. The value is a UNIX timestamp in milliseconds.
   * 
   * > Both **StartTime** and **EndTime** are required, and **StartTime** must be earlier than **EndTime**. The interval between the two cannot exceed 7 days. If either parameter is not provided or the requirements are not met, the API returns HTTP 400 with the error code -101.
   * 
   * @example
   * 1666886400000
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      criteriaType: 'CriteriaType',
      currentPage: 'CurrentPage',
      dstNodeShrink: 'DstNode',
      endTime: 'EndTime',
      pageSize: 'PageSize',
      srcNodeShrink: 'SrcNode',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteriaType: 'string',
      currentPage: 'number',
      dstNodeShrink: 'string',
      endTime: 'number',
      pageSize: 'number',
      srcNodeShrink: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

