// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeProtectionModuleCodeConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The specific configurations of region codes, represented as a string converted from a JSON array. Each element in the JSON array represents a type of region code and contains the following fields:
   * 
   * - **code**: Integer | The type of the region code. Valid values: **0** (region codes for regions inside the Chinese mainland) and **1** (region codes for regions outside the Chinese mainland).
   * 
   * - **name**: String | All region codes of this type. Multiple region codes are separated by commas (,). For more information about the specific meanings of region codes, see the descriptions below the **Response parameters** table.
   * 
   * - **env**: String | Indicates whether the region code is available. Valid values: **online** (available) and **offline** (unavailable).
   * 
   * @example
   * [{"code":0,"name":"310000,530000,150000,110000,TW_01,220000,510000,120000,640000,340000,370000,140000,440000,450000,650000,320000,360000,130000,410000,330000,460000,420000,430000,MO_01,620000,350000,540000,520000,210000,500000,610000,630000,HK_01,230000","env":"online"}]
   */
  codeConfigs?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * BE3911B8-9D96-5B39-8875-503BBC9DA4BF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      codeConfigs: 'CodeConfigs',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codeConfigs: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

