// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIpamsResponseBodyIpamsTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * FinanceDept
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * FinanceJoshua
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIpamsResponseBodyIpams extends $dara.Model {
  /**
   * @remarks
   * The time when the IPAM was created. The time follows the ISO 8601 standard and is in the UTC time zone.
   * 
   * @example
   * 2022-07-01T02:05:23Z
   */
  createTime?: string;
  /**
   * @remarks
   * The ID of the default resource discovery association.
   * 
   * @example
   * ipam-res-disco-assoc-jt5fac8twugdbbgip****
   */
  defaultResourceDiscoveryAssociationId?: string;
  /**
   * @remarks
   * The instance ID of the default resource discovery.
   * 
   * @example
   * ipam-res-disco-jt5f2af2u6nk2z321****
   */
  defaultResourceDiscoveryId?: string;
  /**
   * @remarks
   * The description of the IPAM.
   * 
   * @example
   * test description
   */
  ipamDescription?: string;
  /**
   * @remarks
   * The instance ID of the IPAM.
   * 
   * @example
   * ipam-ccxbnsbhew0d6t****
   */
  ipamId?: string;
  /**
   * @remarks
   * The name of the IPAM.
   * 
   * @example
   * test
   */
  ipamName?: string;
  /**
   * @remarks
   * The status of the IPAM instance. Valid values:
   * 
   * - **Creating**: The instance is being created.
   * - **Created**: The instance is created.
   * - **Deleting**: The instance is being deleted.
   * - **Deleted**: The instance is deleted.
   * 
   * @example
   * Created
   */
  ipamStatus?: string;
  /**
   * @remarks
   * The list of effective regions for the IPAM.
   */
  operatingRegionList?: string[];
  /**
   * @remarks
   * The Alibaba Cloud account of the resource owner of the IPAM instance.
   * 
   * @example
   * 1210123456******
   */
  ownerId?: number;
  /**
   * @remarks
   * The ID of the default private IPAM scope created by the system after the IPAM is created.
   * 
   * @example
   * ipam-scope-okoerbco6unqfr****
   */
  privateDefaultScopeId?: string;
  /**
   * @remarks
   * The ID of the default public IPAM scope created by the system after the IPAM is created.
   * 
   * @example
   * ipam-scope-ovb76p1g1m19dr****
   */
  publicDefaultScopeId?: string;
  /**
   * @remarks
   * The region ID of the queried IPAM instance.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The number of resource discovery.
   * 
   * @example
   * 1
   */
  resourceDiscoveryAssociationCount?: number;
  /**
   * @remarks
   * The ID of the resource group to which the IPAM belongs.
   * 
   * @example
   * rg-aek2dbprgpt****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The number of IPAM scopes. Valid values: **2 to 5**.
   * 
   * @example
   * 2
   */
  scopeCount?: number;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: ListIpamsResponseBodyIpamsTags[];
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      defaultResourceDiscoveryAssociationId: 'DefaultResourceDiscoveryAssociationId',
      defaultResourceDiscoveryId: 'DefaultResourceDiscoveryId',
      ipamDescription: 'IpamDescription',
      ipamId: 'IpamId',
      ipamName: 'IpamName',
      ipamStatus: 'IpamStatus',
      operatingRegionList: 'OperatingRegionList',
      ownerId: 'OwnerId',
      privateDefaultScopeId: 'PrivateDefaultScopeId',
      publicDefaultScopeId: 'PublicDefaultScopeId',
      regionId: 'RegionId',
      resourceDiscoveryAssociationCount: 'ResourceDiscoveryAssociationCount',
      resourceGroupId: 'ResourceGroupId',
      scopeCount: 'ScopeCount',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      defaultResourceDiscoveryAssociationId: 'string',
      defaultResourceDiscoveryId: 'string',
      ipamDescription: 'string',
      ipamId: 'string',
      ipamName: 'string',
      ipamStatus: 'string',
      operatingRegionList: { 'type': 'array', 'itemType': 'string' },
      ownerId: 'number',
      privateDefaultScopeId: 'string',
      publicDefaultScopeId: 'string',
      regionId: 'string',
      resourceDiscoveryAssociationCount: 'number',
      resourceGroupId: 'string',
      scopeCount: 'number',
      tags: { 'type': 'array', 'itemType': ListIpamsResponseBodyIpamsTags },
    };
  }

  validate() {
    if(Array.isArray(this.operatingRegionList)) {
      $dara.Model.validateArray(this.operatingRegionList);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIpamsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of entries returned for the paginated query.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The list of IPAM instances.
   */
  ipams?: ListIpamsResponseBodyIpams[];
  /**
   * @remarks
   * The maximum number of entries to return for a paginated query. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. Valid values:
   * - If **NextToken** is empty, no next query is to be sent.
   * - If **NextToken** has a return value, the value indicates the token used to start the next query.
   * 
   * @example
   * FFmyTO70tTpLG6I3FmYAXGKPd****
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 23CA0A0B-B0F5-5495-B355-7D9A9203A46B
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      ipams: 'Ipams',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      ipams: { 'type': 'array', 'itemType': ListIpamsResponseBodyIpams },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ipams)) {
      $dara.Model.validateArray(this.ipams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

