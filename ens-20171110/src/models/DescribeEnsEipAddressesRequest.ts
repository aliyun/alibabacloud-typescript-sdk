// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeEnsEipAddressesRequest extends $dara.Model {
  /**
   * @remarks
   * The instance IDs of the EIP instances to query. You can specify up to 50 EIP instance IDs, separated by commas (,).
   * 
   * @example
   * eip-5q9uwkd9bznjpxz8hr6cirnjk
   */
  allocationId?: string;
  /**
   * @remarks
   * The instance ID of the cloud service.
   * 
   * @example
   * lb-5t18quoohsrc3xkf86spmnu77
   */
  associatedInstanceId?: string;
  /**
   * @remarks
   * The type of the cloud service instance to attach. Valid values: 
   * 
   * - **EnsInstance**: VPC-connected ENS instance.
   * 
   * - **SlbInstance**: load balancing instance.
   * 
   * @example
   * SlbInstance
   */
  associatedInstanceType?: string;
  /**
   * @remarks
   * The IP addresses of the EIPs to query. You can specify up to 50 IP addresses, separated by commas (,).
   * 
   * @example
   * 120.XXX.XXX.4
   */
  eipAddress?: string;
  /**
   * @remarks
   * The name of the EIP.
   * 
   * @example
   * test
   */
  eipName?: string;
  /**
   * @remarks
   * The ID of the ENS edge zone.
   * 
   * @example
   * cn-chengdu-telecom
   */
  ensRegionId?: string;
  /**
   * @remarks
   * The array of ENS edge zone IDs. Array length: 1 to 100.
   */
  ensRegionIds?: string[];
  /**
   * @remarks
   * Specifies whether to enable ICMP echo reply. Valid values:
   * 
   * - **true** (default): Enabled.
   * 
   * - **false**: Disabled.
   * 
   * @example
   * false
   */
  icmpReplyEnabled?: boolean;
  /**
   * @remarks
   * The lock reason. Valid values:
   * 
   * - financial: The instance is locked due to overdue payments.
   * 
   * @example
   * financial
   */
  lockReason?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page for paging in a paged query. Maximum value: 100. Default value: 10.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * Specifies whether the EIP is a standby EIP. Valid values:
   * 
   * - **true**: The EIP is a standby EIP.
   * 
   * - **false**: The EIP is not a standby EIP.
   * 
   * @example
   * true
   */
  standby?: string;
  /**
   * @remarks
   * The status of the EIP. Valid values:
   * 
   * - **Associating**: Being associated.
   * 
   * - **Unassociating**: Being disassociated.
   * 
   * - **InUse**: Allocated.
   * 
   * - **Available**: Available.
   * 
   * @example
   * InUse
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      allocationId: 'AllocationId',
      associatedInstanceId: 'AssociatedInstanceId',
      associatedInstanceType: 'AssociatedInstanceType',
      eipAddress: 'EipAddress',
      eipName: 'EipName',
      ensRegionId: 'EnsRegionId',
      ensRegionIds: 'EnsRegionIds',
      icmpReplyEnabled: 'IcmpReplyEnabled',
      lockReason: 'LockReason',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      standby: 'Standby',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allocationId: 'string',
      associatedInstanceId: 'string',
      associatedInstanceType: 'string',
      eipAddress: 'string',
      eipName: 'string',
      ensRegionId: 'string',
      ensRegionIds: { 'type': 'array', 'itemType': 'string' },
      icmpReplyEnabled: 'boolean',
      lockReason: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      standby: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.ensRegionIds)) {
      $dara.Model.validateArray(this.ensRegionIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

