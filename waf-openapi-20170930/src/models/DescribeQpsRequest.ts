// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeQpsRequest extends $dara.Model {
  domain?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  endMillisecond?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  field?: string[];
  /**
   * @remarks
   * This parameter is required.
   */
  instanceId?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  interval?: number;
  region?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  startMillisecond?: number;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      endMillisecond: 'EndMillisecond',
      field: 'Field',
      instanceId: 'InstanceId',
      interval: 'Interval',
      region: 'Region',
      resourceOwnerId: 'ResourceOwnerId',
      startMillisecond: 'StartMillisecond',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      endMillisecond: 'number',
      field: { 'type': 'array', 'itemType': 'string' },
      instanceId: 'string',
      interval: 'number',
      region: 'string',
      resourceOwnerId: 'number',
      startMillisecond: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.field)) {
      $dara.Model.validateArray(this.field);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

