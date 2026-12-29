// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDiskPoolAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that uniquely identifies the request.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * The ID of the disk pool.
   * 
   * This parameter is required.
   * 
   * @example
   * dp-xxxx
   */
  diskPoolId?: string;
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
   * Specifies whether to enable automatic capacity expansion.
   * 
   * @example
   * true
   */
  enableAutoExpand?: boolean;
  /**
   * @remarks
   * The expansion step for automatic capacity expansion. The expanded capacity equals the total capacity of the disk pool multiplied by the expansion step. Valid values: 0.1 to 1, which indicates 10% to 100%.
   * 
   * @example
   * 0.1
   */
  expandTargetThreshold?: number;
  /**
   * @remarks
   * The percentage of remaining capacity in the disk pool that triggers automatic expansion. When the remaining capacity percentage is less than or equal to this threshold, automatic expansion is triggered. Valid values: 0.1 to 0.5, which indicates 10% to 50%.
   * 
   * @example
   * 0.2
   */
  expandTriggerFreeThreshold?: number;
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
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      diskPoolId: 'DiskPoolId',
      diskPoolName: 'DiskPoolName',
      enableAutoExpand: 'EnableAutoExpand',
      expandTargetThreshold: 'ExpandTargetThreshold',
      expandTriggerFreeThreshold: 'ExpandTriggerFreeThreshold',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      diskPoolId: 'string',
      diskPoolName: 'string',
      enableAutoExpand: 'boolean',
      expandTargetThreshold: 'number',
      expandTriggerFreeThreshold: 'number',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

