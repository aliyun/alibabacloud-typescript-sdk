// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVpcRelatedTransitRouterAttachmentsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries to return per page in a paged query. Valid values: 1 to 100. Default value: 100.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The paging token for a paged query. For the first query, you can omit this parameter or pass an empty character string. To query the next page, pass the non-empty NextToken returned in the previous response as is. Do not construct or modify the token.
   * 
   * @example
   * 97c506063332b770****************
   */
  nextToken?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the region where the transit router is deployed. The example value cn-shanghai applies to the China (Shanghai) region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC) instance for which you want to query associated connections.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-hn3d********ml8i43
   */
  resourceId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The status used to filter transit router connections.
   * 
   * @example
   * Attached
   */
  status?: string;
  /**
   * @remarks
   * The ID of the transit router instance used to filter connections.
   * 
   * @example
   * tr-hn3i********aau
   */
  trInstanceId?: string;
  /**
   * @remarks
   * The ID of the transit router connection to query.
   * 
   * @example
   * tr-attach-l6nm********q4dil
   */
  transitRouterAttachmentId?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceId: 'ResourceId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      status: 'Status',
      trInstanceId: 'TrInstanceId',
      transitRouterAttachmentId: 'TransitRouterAttachmentId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      status: 'string',
      trInstanceId: 'string',
      transitRouterAttachmentId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

