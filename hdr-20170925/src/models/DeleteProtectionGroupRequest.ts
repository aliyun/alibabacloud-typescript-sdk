// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteProtectionGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the protection group.
   * 
   * This parameter is required.
   * 
   * @example
   * pg-0006k0i2oc2uokiikou2
   */
  groupId?: string;
  /**
   * @remarks
   * The ID of the site pair.
   * 
   * @example
   * s-0000000000001
   */
  sitePairId?: string;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      sitePairId: 'SitePairId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      sitePairId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

