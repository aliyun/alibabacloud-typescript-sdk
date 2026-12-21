// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item.
   * > You can call the [ListCheckResult](~~ListCheckResult~~) operation to retrieve this data.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  checkId?: number;
  /**
   * @remarks
   * Specifies the language type for the request and response messages. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the region where the instance resides.
   * > You can call the [ListCloudAssetInstances](~~ListCloudAssetInstances~~) operation to retrieve this data.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      checkId: 'CheckId',
      lang: 'Lang',
      regionId: 'RegionId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkId: 'number',
      lang: 'string',
      regionId: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

