// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyCloudDriveServiceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow users to log on to the cloud disk by using a software client.
   * 
   * @example
   * ON
   */
  allowClientDisplay?: string;
  /**
   * @remarks
   * Specifies whether to automatically create a personal space for a cloud disk user after the user is successfully added in user management.
   * 
   * @example
   * ON
   */
  autoCreateUserEnable?: string;
  /**
   * @remarks
   * The maximum personal space capacity for a user during the automatic creation of a cloud disk user, in bytes.
   * 
   * @example
   * 536870912
   */
  autoCreateUserMaxSize?: number;
  /**
   * @remarks
   * The ID of the Wuying cloud disk.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou+cds-346063****
   */
  cdsId?: string;
  /**
   * @remarks
   * The name of the Wuying cloud disk.
   * 
   * @example
   * Wuying cloud disk
   */
  cdsName?: string;
  /**
   * @remarks
   * The maximum storage capacity of the cloud disk, in bytes.
   * 
   * @example
   * 536870912000
   */
  maxSize?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      allowClientDisplay: 'AllowClientDisplay',
      autoCreateUserEnable: 'AutoCreateUserEnable',
      autoCreateUserMaxSize: 'AutoCreateUserMaxSize',
      cdsId: 'CdsId',
      cdsName: 'CdsName',
      maxSize: 'MaxSize',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowClientDisplay: 'string',
      autoCreateUserEnable: 'string',
      autoCreateUserMaxSize: 'number',
      cdsId: 'string',
      cdsName: 'string',
      maxSize: 'number',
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

