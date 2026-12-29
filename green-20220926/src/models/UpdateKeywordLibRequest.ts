// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKeywordLibRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the distance limit for combined words. If this parameter is not specified, the configuration is not modified.
   */
  distanceEnabled?: boolean;
  /**
   * @remarks
   * The distance between combined words, which is the maximum number of characters allowed between keywords in a combined word (&). Valid values: 1 to 20000. This parameter takes effect only when DistanceEnabled is set to true. If this parameter is not specified, the configuration is not modified.
   * 
   * @example
   * 20
   */
  distanceValue?: number;
  /**
   * @remarks
   * The ID of the keyword library.
   * 
   * @example
   * custom_6.2193748597
   */
  libId?: string;
  /**
   * @remarks
   * The name of the keyword library.
   * 
   * @example
   * Test library
   */
  libName?: string;
  /**
   * @remarks
   * The matching mode of the keyword library. A value of sentence indicates exact match, where a hit occurs only when the text is exactly the same as the keyword. A value of contain indicates inclusion match, where a hit occurs when the text contains the keyword. If this parameter is not specified, the configuration is not modified. The default value is contain.
   * 
   * @example
   * contain
   */
  matchMode?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The tenant code.
   * 
   * - desensitize: desensitization library.
   * 
   * @example
   * desensitize
   */
  tenantCode?: string;
  static names(): { [key: string]: string } {
    return {
      distanceEnabled: 'DistanceEnabled',
      distanceValue: 'DistanceValue',
      libId: 'LibId',
      libName: 'LibName',
      matchMode: 'MatchMode',
      regionId: 'RegionId',
      tenantCode: 'TenantCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      distanceEnabled: 'boolean',
      distanceValue: 'number',
      libId: 'string',
      libName: 'string',
      matchMode: 'string',
      regionId: 'string',
      tenantCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

