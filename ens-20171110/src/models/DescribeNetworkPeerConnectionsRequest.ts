// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNetworkPeerConnectionsRequest extends $dara.Model {
  /**
   * @remarks
   * The ENS edge zone ID.
   * 
   * @example
   * cn-xian-unicom
   */
  ensRegionId?: string;
  /**
   * @remarks
   * The instance ID of the network peer connection.
   * 
   * @example
   * pcc-5inkeimcipxk26yqtzm4q****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the network peer connection.
   * 
   * @example
   * test0
   */
  name?: string;
  /**
   * @remarks
   * Filters the results by the network IDs of both ends, without distinguishing between the initiator and acceptor.
   */
  networkIds?: string[];
  /**
   * @remarks
   * The page number. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page in the paging Settings for a paged query. Default value: 10. Valid values: **10** to **100**.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      ensRegionId: 'EnsRegionId',
      instanceId: 'InstanceId',
      name: 'Name',
      networkIds: 'NetworkIds',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ensRegionId: 'string',
      instanceId: 'string',
      name: 'string',
      networkIds: { 'type': 'array', 'itemType': 'string' },
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.networkIds)) {
      $dara.Model.validateArray(this.networkIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

