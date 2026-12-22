// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVpcConnectionsResponseBodyVpcConnectionsManagedVpc extends $dara.Model {
  /**
   * @remarks
   * The CIDR block of the managed VPC.
   * 
   * @example
   * 10.0.0.0/8
   */
  vpcCidr?: string;
  /**
   * @remarks
   * The ID of the managed VPC.
   * 
   * @example
   * vpc-xxx
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      vpcCidr: 'VpcCidr',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vpcCidr: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVpcConnectionsResponseBodyVpcConnectionsUserVpc extends $dara.Model {
  /**
   * @remarks
   * The CIDR block of the user VPC.
   * 
   * @example
   * 10.0.0.0/8
   */
  vpcCidr?: string;
  /**
   * @remarks
   * The ID of the user VPC.
   * 
   * @example
   * vpc-xxx
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      vpcCidr: 'VpcCidr',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vpcCidr: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVpcConnectionsResponseBodyVpcConnections extends $dara.Model {
  /**
   * @remarks
   * The creation time of the network connection.
   * 
   * @example
   * 2026-11-25 16:25:31
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the network connection.
   * 
   * @example
   * connection1
   */
  description?: string;
  /**
   * @remarks
   * The VPC information on the managed side.
   */
  managedVpc?: ListVpcConnectionsResponseBodyVpcConnectionsManagedVpc;
  /**
   * @remarks
   * The name of the network connection.
   * 
   * @example
   * vpcconnection
   */
  name?: string;
  /**
   * @remarks
   * The status of the network connection.
   * 
   * @example
   * Available
   */
  status?: string;
  /**
   * @remarks
   * The update time of the network connection.
   * 
   * @example
   * 2026-11-25 16:25:31
   */
  updateTime?: string;
  /**
   * @remarks
   * The VPC information on the user side.
   */
  userVpc?: ListVpcConnectionsResponseBodyVpcConnectionsUserVpc;
  /**
   * @remarks
   * The ID of the network connection.
   * 
   * @example
   * vc-xxx
   */
  vpcConnectionId?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      description: 'Description',
      managedVpc: 'ManagedVpc',
      name: 'Name',
      status: 'Status',
      updateTime: 'UpdateTime',
      userVpc: 'UserVpc',
      vpcConnectionId: 'VpcConnectionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      description: 'string',
      managedVpc: ListVpcConnectionsResponseBodyVpcConnectionsManagedVpc,
      name: 'string',
      status: 'string',
      updateTime: 'string',
      userVpc: ListVpcConnectionsResponseBodyVpcConnectionsUserVpc,
      vpcConnectionId: 'string',
    };
  }

  validate() {
    if(this.managedVpc && typeof (this.managedVpc as any).validate === 'function') {
      (this.managedVpc as any).validate();
    }
    if(this.userVpc && typeof (this.userVpc as any).validate === 'function') {
      (this.userVpc as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVpcConnectionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 896D338C-E4F4-41EC-A154-D605E5DE****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that meet the request conditions. This parameter is optional and is not returned by default.
   * 
   * @example
   * 40
   */
  totalCount?: number;
  /**
   * @remarks
   * The array of network connections.
   */
  vpcConnections?: ListVpcConnectionsResponseBodyVpcConnections[];
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      vpcConnections: 'VpcConnections',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
      vpcConnections: { 'type': 'array', 'itemType': ListVpcConnectionsResponseBodyVpcConnections },
    };
  }

  validate() {
    if(Array.isArray(this.vpcConnections)) {
      $dara.Model.validateArray(this.vpcConnections);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

