// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVpcRelatedTransitRouterAttachmentsResponseBodyRelatedTransitRouterAttachments extends $dara.Model {
  /**
   * @remarks
   * The ID of the CEN instance to which the connection belongs.
   * 
   * @example
   * cen-nzj7********gw1j3
   */
  cenId?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account to which the Cloud Enterprise Network (CEN) instance of the connection belongs. This account may be different from the account to which the VPC belongs or the account of the caller.
   * 
   * @example
   * 111527******5589
   */
  cenOwnerId?: number;
  /**
   * @remarks
   * The time when the transit router connection was created. The time is displayed in ISO 8601 standard format and in UTC. Format: YYYY-MM-DDThh:mmZ.
   * 
   * @example
   * 2026-09-18T05:35Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The type of the resource associated with the connection. For example, VPC indicates a virtual private cloud.
   * 
   * @example
   * VPC
   */
  resourceType?: string;
  /**
   * @remarks
   * The status of the transit router connection.
   * 
   * @example
   * Attached
   */
  status?: string;
  /**
   * @remarks
   * The description of the transit router connection.
   * 
   * @example
   * Transit router connection used to connect the business VPC
   */
  transitRouterAttachmentDescription?: string;
  /**
   * @remarks
   * The ID of the transit router connection.
   * 
   * @example
   * tr-attach-l6nm********q4dil
   */
  transitRouterAttachmentId?: string;
  /**
   * @remarks
   * The name of the transit router connection.
   * 
   * @example
   * business-vpc-attachment
   */
  transitRouterAttachmentName?: string;
  /**
   * @remarks
   * The ID of the transit router instance to which the connection belongs.
   * 
   * @example
   * tr-hn3i********aau
   */
  transitRouterId?: string;
  static names(): { [key: string]: string } {
    return {
      cenId: 'CenId',
      cenOwnerId: 'CenOwnerId',
      creationTime: 'CreationTime',
      resourceType: 'ResourceType',
      status: 'Status',
      transitRouterAttachmentDescription: 'TransitRouterAttachmentDescription',
      transitRouterAttachmentId: 'TransitRouterAttachmentId',
      transitRouterAttachmentName: 'TransitRouterAttachmentName',
      transitRouterId: 'TransitRouterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cenId: 'string',
      cenOwnerId: 'number',
      creationTime: 'string',
      resourceType: 'string',
      status: 'string',
      transitRouterAttachmentDescription: 'string',
      transitRouterAttachmentId: 'string',
      transitRouterAttachmentName: 'string',
      transitRouterId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVpcRelatedTransitRouterAttachmentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries per page used in this query. This value is consistent with the pagination limit in the request and does not represent the actual number of entries returned on the current page. The number of entries on the current page is the length of the RelatedTransitRouterAttachments array.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for querying the next page. A non-empty string indicates that there is a next page, and this value should be passed as is in the next request. An empty string indicates that the query is complete.
   * 
   * @example
   * 97c506063332b770****************
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of transit router connections associated with the specified VPC.
   */
  relatedTransitRouterAttachments?: ListVpcRelatedTransitRouterAttachmentsResponseBodyRelatedTransitRouterAttachments[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 01A2AADB-****-****-****-********F820
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of connections that meet the query conditions. This value does not change with the current page size.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      relatedTransitRouterAttachments: 'RelatedTransitRouterAttachments',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      relatedTransitRouterAttachments: { 'type': 'array', 'itemType': ListVpcRelatedTransitRouterAttachmentsResponseBodyRelatedTransitRouterAttachments },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.relatedTransitRouterAttachments)) {
      $dara.Model.validateArray(this.relatedTransitRouterAttachments);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

