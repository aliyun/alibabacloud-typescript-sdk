// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BuyPayAsYouGoOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The commodity type. Valid values:
   * - **versionType**: control mode
   * - **SensitiveDataProtection**: sensitive data protection
   * 
   * This parameter is required.
   * 
   * @example
   * SensitiveDataProtection
   */
  commodityType?: string;
  /**
   * @remarks
   * The usage quota for the control mode or sensitive data protection.
   * 
   * > One quota can be used for only one database instance.
   * 
   * This parameter is required.
   * 
   * @example
   * 7
   */
  insNum?: number;
  /**
   * @remarks
   * The tenant ID.
   * 
   * > You can obtain the tenant ID by moving the pointer over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  /**
   * @remarks
   * The type of the control mode. This parameter is required when the commodity type is set to control mode. Valid values:
   * - **stand**: stable change
   * - **safety**: security collaboration
   * 
   * @example
   * stand
   */
  versionType?: string;
  static names(): { [key: string]: string } {
    return {
      commodityType: 'CommodityType',
      insNum: 'InsNum',
      tid: 'Tid',
      versionType: 'VersionType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commodityType: 'string',
      insNum: 'number',
      tid: 'number',
      versionType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

