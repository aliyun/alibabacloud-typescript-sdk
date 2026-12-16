// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePhysicalConnectionsRequestFilter extends $dara.Model {
  /**
   * @remarks
   * The filter key. Valid values:
   * 
   * - **PhysicalConnectionId**: the ID of the Express Connect circuit.
   * 
   * - **AccessPointId**: the ID of the access point.
   * 
   * - **Type**: the type of the Express Connect circuit. This filter condition supports only the **VPC** value.
   * 
   * - **LineOperator**: the Internet service provider (ISP) of the Express Connect circuit. This filter condition supports the following values:
   *     - **CT**: China Telecom
   *     - **CU**: China Unicom
   *     - **CM**: China Mobile
   *     - **CO**: other ISPs in China 
   *     - **Equinix**: Equinix
   *     - **Other**: other ISPs outside China
   * 
   * - **Spec**: the specification of the Express Connect circuit. This filter condition supports the following values:
   *     - **1G and below**
   *     - **10G**
   *     - **40G**
   *     - **100G**
   * >  The **40G** and **100G** specifications are not available by default. Only users who have submitted an application to their account manager and obtained approval can use these filter values.
   * 
   * - **Status**: the status of the Express Connect circuit. This filter condition supports the following values:
   *     - **Initial**: applying
   *     - **Approved**: approved
   *     - **Allocating**: allocating resources
   *     - **Allocated**: constructing access   
   *     - **Confirmed**: pending user confirmation   
   *     - **Enabled**: enabled
   *     - **Rejected**: deny
   *     - **Canceled**: canceled
   *     - **Allocation Failed**: resource allocation failed
   *     - **Terminating**: terminating
   *     - **Terminated**: terminated
   * 
   * - **Name**: the name of the Express Connect circuit
   * - **ProductType**: the connection type. Valid values:
   *     - **VirtualPhysicalConnection**: shared Express Connect circuit
   *     - **PhysicalConnection**: dedicated Express Connect circuit
   *  
   * 
   * 
   * You can specify up to 5 filter conditions at a time. The filter conditions are connected by the **AND** logical operator. Only the Express Connect circuits that meet all the filter conditions are returned.
   * 
   * @example
   * Name
   */
  key?: string;
  /**
   * @remarks
   * The list of filter values.
   * 
   * @example
   * 1
   */
  value?: string[];
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.value)) {
      $dara.Model.validateArray(this.value);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePhysicalConnectionsRequestTags extends $dara.Model {
  /**
   * @remarks
   * The tag key of the resource. You can specify up to 20 tag keys. If you specify this parameter, it cannot be an empty string.
   * 
   * The tag key can be up to 64 characters in length, and can contain digits, periods (.), underscores (_), and hyphens (-). It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * FinanceDept
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the resource. You can specify up to 20 tag values. If you specify this parameter, it can be an empty string.
   * 
   * The tag value can be up to 128 characters in length, and can contain digits, periods (.), underscores (_), and hyphens (-). It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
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

export class DescribePhysicalConnectionsRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can generate the value from your client. Make sure that the value is unique among different requests. The ClientToken parameter supports only ASCII characters.
   * 
   * @example
   * 02fb3da4-130e-11e9-8e44-001
   */
  clientToken?: string;
  /**
   * @remarks
   * The list of filter conditions.
   */
  filter?: DescribePhysicalConnectionsRequestFilter[];
  /**
   * @remarks
   * Specifies whether to return the data of orders that have not taken effect. Valid values:
   * 
   * * **true**: Returns the data.
   * 
   * * **false** (default value): Does not return the data.
   * 
   * @example
   * false
   */
  includeReservationData?: boolean;
  ownerAccount?: string;
  ownerId?: number;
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
   * The number of entries to return on each page. Default value: **10**. Valid values: **1** to **50**.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID of the Express Connect circuit. 
   * 
   * You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to obtain region IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the Express Connect circuit belongs.
   * 
   * @example
   * rg-aek2yvwibxr****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: DescribePhysicalConnectionsRequestTags[];
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      filter: 'Filter',
      includeReservationData: 'IncludeReservationData',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      filter: { 'type': 'array', 'itemType': DescribePhysicalConnectionsRequestFilter },
      includeReservationData: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      tags: { 'type': 'array', 'itemType': DescribePhysicalConnectionsRequestTags },
    };
  }

  validate() {
    if(Array.isArray(this.filter)) {
      $dara.Model.validateArray(this.filter);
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

