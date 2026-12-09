// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeFlussInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The Fluss instance ID used to filter results.
   * 
   * @example
   * fluss-cn-xxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The maximum number of instances to return in this query.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to continue the paging query. This parameter is not currently supported.
   * 
   * @example
   * placeholder
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number to query. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageIndex?: number;
  /**
   * @remarks
   * The maximum number of data records to read in this request.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID of the Fluss instances to query.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageIndex: 'PageIndex',
      pageSize: 'PageSize',
      region: 'Region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageIndex: 'number',
      pageSize: 'number',
      region: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

