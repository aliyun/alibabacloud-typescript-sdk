// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddPipelineRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the MPS queue. The maximum length is 128 bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * test-pipeline
   */
  name?: string;
  /**
   * @remarks
   * The MNS notification configuration.
   * 
   * @example
   * {"Topic":"mts-topic-1"}
   */
  notifyConfig?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The role.
   * 
   * @example
   * AliyunMTSDefaultRole
   */
  role?: string;
  /**
   * @remarks
   * The type of the MPS queue. Valid values:
   * 
   * - **Boost**: Boost transcoding.
   * - **Standard**: Standard MPS queue.
   * - **NarrowBandHDV2**: Narrowband HD 2.0.
   * - **AIVideoCover**: Intelligent snapshot.
   * - **AIVideoTag**: Video tagging (supported in the China (Shanghai), China (Beijing), and China (Hangzhou) regions).
   * 
   * Default value: **Standard**.
   * 
   * @example
   * Standard
   */
  speed?: string;
  /**
   * @remarks
   * The level of the MPS queue. Valid values: **[1,3\]**.
   * 
   * @example
   * 1
   */
  speedLevel?: number;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      notifyConfig: 'NotifyConfig',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      role: 'Role',
      speed: 'Speed',
      speedLevel: 'SpeedLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      notifyConfig: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      role: 'string',
      speed: 'string',
      speedLevel: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

