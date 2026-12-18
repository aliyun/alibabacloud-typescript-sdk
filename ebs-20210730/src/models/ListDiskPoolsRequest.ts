// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDiskPoolsRequest extends $dara.Model {
  /**
   * @remarks
   * The client token, which is a string used as an identifier for the client request.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * The IDs of the DiskPool instances.
   * 
   * @example
   * []
   */
  diskPoolIds?: string[];
  /**
   * @remarks
   * The name of the DiskPool.
   * 
   * @example
   * test
   */
  diskPoolName?: string;
  /**
   * @remarks
   * The maximum number of results to return for a token-based query.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The query token. The value is the NextToken value returned by the previous API call.
   * 
   * @example
   * e71d8a535bd9c****
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The paging settings for the number of entries per page in a paged query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The statuses of the DiskPool instances.
   * 
   * @example
   * []
   */
  status?: string[];
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-shanghai-f
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      diskPoolIds: 'DiskPoolIds',
      diskPoolName: 'DiskPoolName',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      status: 'Status',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      diskPoolIds: { 'type': 'array', 'itemType': 'string' },
      diskPoolName: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      status: { 'type': 'array', 'itemType': 'string' },
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.diskPoolIds)) {
      $dara.Model.validateArray(this.diskPoolIds);
    }
    if(Array.isArray(this.status)) {
      $dara.Model.validateArray(this.status);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

