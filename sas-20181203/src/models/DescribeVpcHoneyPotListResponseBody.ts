// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVpcHoneyPotListResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The paging information indicating the number of entries returned on the current page in a paged query.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The paging information indicating the page number of the current page in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The paging information indicating the maximum number of entries returned on each page in a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVpcHoneyPotListResponseBodyVpcHoneyPotDTOListVpcSwitchIdList extends $dara.Model {
  /**
   * @remarks
   * The ID of the vSwitch.
   * 
   * @example
   * vsw-p0wdnyv4wzp6jkuu4****
   */
  vpcSwitchId?: string;
  /**
   * @remarks
   * The name of the vSwitch.
   * 
   * @example
   * abc01
   */
  vpcSwitchName?: string;
  /**
   * @remarks
   * The zone ID of the vSwitch.
   * 
   * @example
   * ap-southeast-2b
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      vpcSwitchId: 'VpcSwitchId',
      vpcSwitchName: 'VpcSwitchName',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vpcSwitchId: 'string',
      vpcSwitchName: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVpcHoneyPotListResponseBodyVpcHoneyPotDTOList extends $dara.Model {
  /**
   * @remarks
   * The CIDR block of the VPC.
   * 
   * @example
   * 192.168.XX.XX/16
   */
  cidrBlock?: string;
  /**
   * @remarks
   * The time when the system starts to create a VPC-connected instance. Unit: milliseconds.
   * 
   * @example
   * 1607365213000
   */
  createTime?: number;
  /**
   * @remarks
   * The status of the server corresponding to the cloud honeypot instance. Valid values:
   * - **Pending**: Creating.
   * - **Running**: Running.
   * - **Starting**: Starting.
   * - **Stopping**: Stopping.
   * - **Stopped**: Stopped.
   * 
   * @example
   * Running
   */
  honeyPotEcsInstanceStatus?: string;
  /**
   * @remarks
   * The instance ID of the network interface controller (NIC) created by the cloud honeypot in the VPC.
   * 
   * @example
   * eni-p0whwgg7bing8b80****
   */
  honeyPotEniInstanceId?: string;
  /**
   * @remarks
   * Specifies whether the cloud honeypot feature is enabled for the VPC-connected instance. Valid values:
   * - **true**: Enabled.
   * - **false**: Disabled.
   * 
   * @example
   * true
   */
  honeyPotExistence?: boolean;
  /**
   * @remarks
   * The instance status of the cloud honeypot. Valid values:
   * - **pending**: Creating.
   * - **deleting**: delete
   * - **off**: shutdown
   * - **suspending**: pause
   * - **on**: Enabled.
   * 
   * @example
   * on
   */
  honeyPotInstanceStatus?: string;
  /**
   * @remarks
   * The ID of the vSwitch to which the ENI used by the cloud honeypot belongs.
   * 
   * @example
   * vsw-p0w7gdcfvn20tvdul****
   */
  honeyPotVpcSwitchId?: string;
  /**
   * @remarks
   * The ID of the VPC where the cloud honeypot instance resides.
   * 
   * @example
   * vpc-p0w223apdl49sr5zv****
   */
  vpcId?: string;
  /**
   * @remarks
   * The name of the VPC where the cloud honeypot instance resides.
   * 
   * @example
   * abc-vpcname
   */
  vpcName?: string;
  /**
   * @remarks
   * The region ID of the VPC where the cloud honeypot instance resides.
   * > For the mappings between region IDs and region names, refer to [Regions and zones](https://help.aliyun.com/document_detail/40654.html).
   * 
   * @example
   * ap-southeast-2
   */
  vpcRegionId?: string;
  /**
   * @remarks
   * The status of the VPC-connected instance. Valid values:
   * - **Available**: active (Normal operating status).
   * - **Pending**: Configuring.
   * 
   * @example
   * Available
   */
  vpcStatus?: string;
  /**
   * @remarks
   * The list of vSwitches in the VPC.
   */
  vpcSwitchIdList?: DescribeVpcHoneyPotListResponseBodyVpcHoneyPotDTOListVpcSwitchIdList[];
  static names(): { [key: string]: string } {
    return {
      cidrBlock: 'CidrBlock',
      createTime: 'CreateTime',
      honeyPotEcsInstanceStatus: 'HoneyPotEcsInstanceStatus',
      honeyPotEniInstanceId: 'HoneyPotEniInstanceId',
      honeyPotExistence: 'HoneyPotExistence',
      honeyPotInstanceStatus: 'HoneyPotInstanceStatus',
      honeyPotVpcSwitchId: 'HoneyPotVpcSwitchId',
      vpcId: 'VpcId',
      vpcName: 'VpcName',
      vpcRegionId: 'VpcRegionId',
      vpcStatus: 'VpcStatus',
      vpcSwitchIdList: 'VpcSwitchIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cidrBlock: 'string',
      createTime: 'number',
      honeyPotEcsInstanceStatus: 'string',
      honeyPotEniInstanceId: 'string',
      honeyPotExistence: 'boolean',
      honeyPotInstanceStatus: 'string',
      honeyPotVpcSwitchId: 'string',
      vpcId: 'string',
      vpcName: 'string',
      vpcRegionId: 'string',
      vpcStatus: 'string',
      vpcSwitchIdList: { 'type': 'array', 'itemType': DescribeVpcHoneyPotListResponseBodyVpcHoneyPotDTOListVpcSwitchIdList },
    };
  }

  validate() {
    if(Array.isArray(this.vpcSwitchIdList)) {
      $dara.Model.validateArray(this.vpcSwitchIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVpcHoneyPotListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: DescribeVpcHoneyPotListResponseBodyPageInfo;
  /**
   * @remarks
   * The unique identifier generated by Alibaba Cloud for the request.
   * 
   * @example
   * 4FEC7F58-FCDA-415F-AE25-CD8BC0931DF2
   */
  requestId?: string;
  /**
   * @remarks
   * The list of cloud honeypot instances.
   */
  vpcHoneyPotDTOList?: DescribeVpcHoneyPotListResponseBodyVpcHoneyPotDTOList[];
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      vpcHoneyPotDTOList: 'VpcHoneyPotDTOList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: DescribeVpcHoneyPotListResponseBodyPageInfo,
      requestId: 'string',
      vpcHoneyPotDTOList: { 'type': 'array', 'itemType': DescribeVpcHoneyPotListResponseBodyVpcHoneyPotDTOList },
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.vpcHoneyPotDTOList)) {
      $dara.Model.validateArray(this.vpcHoneyPotDTOList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

