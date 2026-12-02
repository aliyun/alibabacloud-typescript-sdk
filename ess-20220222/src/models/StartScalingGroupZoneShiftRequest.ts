// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartScalingGroupZoneShiftRequest extends $dara.Model {
  /**
   * @remarks
   * Ensures the idempotence of the request. Generate a parameter value from your client to ensure that the value is unique across different requests. The value can contain only ASCII characters and cannot exceed 64 characters in length. For more information, see How to ensure idempotence.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * The expiration time of the zone migration. When the time expires, the system automatically ends the migration and restores the related zones. Specify the time in the ISO 8601 standard in the YYYY-MM-DDThh:mmZ format. The time must be in UTC. The value must be later than the current time and cannot be more than 3 days after the current time.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-01-01T12:05Z
   */
  expiryTime?: string;
  /**
   * @remarks
   * The IDs of the impaired zones. Valid values of N: 1 to 5.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou-g
   */
  impairedZoneIds?: string[];
  /**
   * @remarks
   * The ID of the region to which the scaling group belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the scaling group.
   * 
   * This parameter is required.
   * 
   * @example
   * asg-bp14wlu85wrpchm0****
   */
  scalingGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      expiryTime: 'ExpiryTime',
      impairedZoneIds: 'ImpairedZoneIds',
      regionId: 'RegionId',
      scalingGroupId: 'ScalingGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      expiryTime: 'string',
      impairedZoneIds: { 'type': 'array', 'itemType': 'string' },
      regionId: 'string',
      scalingGroupId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.impairedZoneIds)) {
      $dara.Model.validateArray(this.impairedZoneIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

