// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDiskPoolRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the resource. Valid values of N: 1 to 20. The tag key cannot be an empty string. It can be up to 128 characters in length and cannot start with aliyun or acs:. It cannot contain http:// or https://.
   * 
   * @example
   * tag-key
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the resource. Valid values of N: 1 to 20. The tag value can be an empty string. It can be up to 128 characters in length and cannot start with acs:. It cannot contain http:// or https://.
   * 
   * @example
   * tag-value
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

export class CreateDiskPoolRequest extends $dara.Model {
  /**
   * @remarks
   * The capacity of the disk pool in GiB.
   * 
   * This parameter is required.
   * 
   * @example
   * 10240
   */
  capacityGb?: number;
  /**
   * @remarks
   * The client token used to identify the request.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * The name of the disk pool.
   * 
   * @example
   * test
   */
  diskPoolName?: string;
  /**
   * @remarks
   * Specifies whether to enable automatic capacity expansion. Default value: true.
   */
  enableAutoExpand?: boolean;
  /**
   * @remarks
   * The automatic scaling capacity equals the total capacity of the DiskPool multiplied by the scaling increment. The scaling increment ranges from 10% to 100% and must be an integer between 10 and 100. Default value: 10.
   * 
   * @example
   * 10
   */
  expandTargetThreshold?: number;
  /**
   * @remarks
   * The percentage of remaining capacity in the disk pool that triggers expansion. When the percentage of remaining capacity in the disk pool is less than or equal to this threshold, automatic expansion of the disk pool is triggered. Valid values: 10 to 50. The value must be an integer. Default value: 20.
   * 
   * @example
   * 20
   */
  expandTriggerFreeThreshold?: number;
  /**
   * @remarks
   * The billing method. Currently, only the pay-as-you-go billing method is supported. Default value: POSTPAY.
   * 
   * @example
   * POSTPAY
   */
  paymentType?: string;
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
   * The ID of the resource group. This parameter is not supported.
   * 
   * @example
   * rg-aekz*****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The tag key-value pairs of the resource. This parameter is not supported.
   * 
   * @example
   * []
   */
  tag?: CreateDiskPoolRequestTag[];
  /**
   * @remarks
   * The type of the disk pool. Valid values:
   * - Standard: Basic.
   * 
   * This parameter is required.
   * 
   * @example
   * Standard
   */
  type?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai-f
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      capacityGb: 'CapacityGb',
      clientToken: 'ClientToken',
      diskPoolName: 'DiskPoolName',
      enableAutoExpand: 'EnableAutoExpand',
      expandTargetThreshold: 'ExpandTargetThreshold',
      expandTriggerFreeThreshold: 'ExpandTriggerFreeThreshold',
      paymentType: 'PaymentType',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      tag: 'Tag',
      type: 'Type',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capacityGb: 'number',
      clientToken: 'string',
      diskPoolName: 'string',
      enableAutoExpand: 'boolean',
      expandTargetThreshold: 'number',
      expandTriggerFreeThreshold: 'number',
      paymentType: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      tag: { 'type': 'array', 'itemType': CreateDiskPoolRequestTag },
      type: 'string',
      zoneId: 'string',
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

