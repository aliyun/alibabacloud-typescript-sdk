// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVSwitchCidrReservationRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the resource. You can specify up to 20 tag keys. If you specify this parameter, you cannot enter an empty string.
   * 
   * A tag key can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
   * 
   * @example
   * FinanceDept
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the resource. You can specify up to 20 tag values. If you specify this parameter, you can enter an empty string.
   * 
   * A tag value can be up to 128 characters in length. It cannot start with `aliyun` or `acs:`, and cannot contain `http://` or `https://`.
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

export class CreateVSwitchCidrReservationRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must ensure that it is unique among different requests. The client token can contain only ASCII characters.
   * 
   * > If you do not specify this parameter, the system automatically uses the **RequestId** of the API request as the **ClientToken**. The **RequestId** of each API request is unique.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether it is a dry run for the request. Valid values:
   * - **true**: The system performs a dry run without creating the reserved CIDR block for a vSwitch. The system checks whether required parameters are specified, the request format, and service limits. If the request fails the dry run, the system returns an error. If the request passes the dry run, the system returns the `DryRunOperation` error code.
   * - **false** (default): The system sends a normal request. If the request passes the dry run, the system returns an HTTP 2xx status code and creates the reserved CIDR block.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The expected number of reserved IP prefixes. Valid values: 1 to 32.
   * 
   * @example
   * 1
   */
  ipPrefixNumber?: number;
  /**
   * @remarks
   * The IP version of the reserved CIDR block for a vSwitch. Valid values:
   * 
   * - **IPv4** (default)
   * - **IPv6**
   * 
   * > This parameter is optional when you create a reserved IPv4 CIDR block, and is required when you create a reserved IPv6 CIDR block.
   * 
   * @example
   * IPv4
   */
  ipVersion?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID of the vSwitch.
   * 
   * You can call the [DescribeRegions](https://help.aliyun.com/document_detail/36063.html) operation to query the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The resource tags.
   */
  tag?: CreateVSwitchCidrReservationRequestTag[];
  /**
   * @remarks
   * The reserved CIDR block for a vSwitch.
   * 
   * - If **IpVersion** is set to **IPv4**, the reserved CIDR block for a vSwitch must be a proper subset of the IPv4 CIDR block of the vSwitch, and the mask length cannot exceed 28.
   * - If **IpVersion** is set to **IPv6**, the reserved CIDR block for a vSwitch must be a proper subset of the IPv6 CIDR block of the vSwitch, and the mask length cannot exceed 80.
   * 
   * > - You must specify either **VSwitchCidrReservationMask** or **VSwitchCidrReservationCidr**.
   * > - The reserved CIDR block cannot contain the system reserved IP addresses of the vSwitch to which it belongs.
   * 
   * @example
   * 192.168.1.64/28
   */
  vSwitchCidrReservationCidr?: string;
  /**
   * @remarks
   * The description of the reserved CIDR block for a vSwitch. If you do not specify this parameter, it is left empty. Default value: empty.
   * 
   * The description must be 1 to 256 characters in length. It must start with a letter or a Chinese character and cannot start with `http://` or `https://`.
   * 
   * @example
   * ReservationDescription
   */
  vSwitchCidrReservationDescription?: string;
  /**
   * @remarks
   * The mask of the reserved CIDR block for a vSwitch.
   * 
   * - If **IpVersion** is set to **IPv4**, the mask length of the reserved CIDR block for a vSwitch must be at least 2 bits greater than the mask length of the IPv4 CIDR block of the vSwitch, and cannot exceed 28.
   * - If **IpVersion** is set to **IPv6**, the mask length of the reserved CIDR block for a vSwitch must be greater than the mask length of the IPv6 CIDR block of the vSwitch, and cannot exceed 80.
   * 
   * > - You must specify either **VSwitchCidrReservationMask** or **VSwitchCidrReservationCidr**.
   * > - The reserved CIDR block cannot contain the system reserved IP addresses of the vSwitch to which it belongs.
   * 
   * @example
   * 28
   */
  vSwitchCidrReservationMask?: string;
  /**
   * @remarks
   * The name of the reserved CIDR block for a vSwitch.
   * 
   * The name must be 1 to 128 characters in length. It must start with a letter or a Chinese character and can contain digits, underscores (_), and hyphens (-). It cannot start with `http://` or `https://`.
   * 
   * @example
   * ReservationName
   */
  vSwitchCidrReservationName?: string;
  /**
   * @remarks
   * The type of the reserved CIDR block for a vSwitch. Valid value: **prefix**, which indicates that addresses are allocated by prefix.
   * 
   * > When users and cloud services automatically allocate CIDR blocks for elastic network interfaces (ENIs), the addresses must be allocated from the reserved CIDR block. If all addresses in the reserved CIDR block are allocated, the system returns an error.
   * 
   * @example
   * prefix
   */
  vSwitchCidrReservationType?: string;
  /**
   * @remarks
   * The ID of the vSwitch to which the reserved CIDR block for a vSwitch to be created belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * vsw-25navfgbue4g****
   */
  vSwitchId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
      ipPrefixNumber: 'IpPrefixNumber',
      ipVersion: 'IpVersion',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      tag: 'Tag',
      vSwitchCidrReservationCidr: 'VSwitchCidrReservationCidr',
      vSwitchCidrReservationDescription: 'VSwitchCidrReservationDescription',
      vSwitchCidrReservationMask: 'VSwitchCidrReservationMask',
      vSwitchCidrReservationName: 'VSwitchCidrReservationName',
      vSwitchCidrReservationType: 'VSwitchCidrReservationType',
      vSwitchId: 'VSwitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      dryRun: 'boolean',
      ipPrefixNumber: 'number',
      ipVersion: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      tag: { 'type': 'array', 'itemType': CreateVSwitchCidrReservationRequestTag },
      vSwitchCidrReservationCidr: 'string',
      vSwitchCidrReservationDescription: 'string',
      vSwitchCidrReservationMask: 'string',
      vSwitchCidrReservationName: 'string',
      vSwitchCidrReservationType: 'string',
      vSwitchId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

