// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePairDrillsRequest extends $dara.Model {
  /**
   * @remarks
   * The drill ID.
   * 
   * @example
   * drill-xxxx
   */
  drillId?: string;
  /**
   * @remarks
   * The maximum number of entries to return in the current call. This parameter can be used together with the NextToken parameter.
   * 
   * Valid values: 1 to 500.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The query token. The value is the NextToken parameter value returned by the previous call to this operation. You do not need to specify this parameter for the first call. If NextToken is specified, the PageSize and PageNumber request parameters become invalid, and the TotalCount value in the response data is invalid.
   * 
   * @example
   * AAAAAdDWBF2****
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number for a paging query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of rows per page for a paging query. Valid values: 1 to 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The replication pair ID. You can call the [DescribeDiskReplicaPairs](https://help.aliyun.com/document_detail/354206.html) operation to query the list of asynchronous replication pairs and obtain the replication pair ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pair-xxxx
   */
  pairId?: string;
  /**
   * @remarks
   * The region ID of the primary or secondary disk in the asynchronous replication pair. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/354276.html) operation to query the regions that support the asynchronous replication feature.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      drillId: 'DrillId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      pairId: 'PairId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      drillId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      pairId: 'string',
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

