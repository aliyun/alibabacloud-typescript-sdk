// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryGateVerifyStatisticPublicRequest extends $dara.Model {
  /**
   * @remarks
   * The authentication method. Valid values:
   * 
   * - **1**: One-click logon.
   * 
   * - **2**: Local phone number verification (including H5 local phone number verification).
   * 
   * - **3**: SMS authentication.
   * 
   * - **4**: Liveness detection.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  authenticationType?: number;
  /**
   * @remarks
   * The end date. The format is YYYYMMDD, such as 20220106.
   * 
   * This parameter is required.
   * 
   * @example
   * 20220106
   */
  endDate?: string;
  /**
   * @remarks
   * The operating system type. Valid values:
   * 
   * - **Android**
   * 
   * - **iOS**
   * 
   * @example
   * Android
   */
  osType?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The solution code.
   * 
   * @example
   * FC100000038194004
   */
  sceneCode?: string;
  /**
   * @remarks
   * The start date. The format is YYYYMMDD, such as 20220101.
   * 
   * This parameter is required.
   * 
   * @example
   * 20220101
   */
  startDate?: string;
  static names(): { [key: string]: string } {
    return {
      authenticationType: 'AuthenticationType',
      endDate: 'EndDate',
      osType: 'OsType',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      sceneCode: 'SceneCode',
      startDate: 'StartDate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authenticationType: 'number',
      endDate: 'string',
      osType: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      sceneCode: 'string',
      startDate: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

