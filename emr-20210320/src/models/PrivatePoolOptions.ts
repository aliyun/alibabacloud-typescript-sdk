// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrivatePoolOptions extends $dara.Model {
  /**
   * @remarks
   * The private pool capacity options for instance startup. After an elasticity assurance or capacity reservation takes effect, private pool capacity is generated for you to select when starting instances. Valid values:
   * - Open: open mode. The system automatically matches open private pool capacity. If no eligible private pool capacity is available, public pool resources are used. In this mode, you do not need to specify the PrivatePoolIds parameter.
   * - Target: targeted mode. The instance is started by using the specified private pool capacity. If the specified private pool capacity is unavailable, the instance fails to start. In this mode, you must specify a private pool ID, which means the PrivatePoolIds parameter is required.
   * - None: no private pool mode. The instance is started without using private pool capacity.
   * Default value: None.
   * 
   * @example
   * Open
   */
  matchCriteria?: string;
  /**
   * @remarks
   * The list of private pool IDs.
   * 
   * @example
   * ["eap-bp67acfmxazb4****"]
   */
  privatePoolIds?: string[];
  static names(): { [key: string]: string } {
    return {
      matchCriteria: 'MatchCriteria',
      privatePoolIds: 'PrivatePoolIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      matchCriteria: 'string',
      privatePoolIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.privatePoolIds)) {
      $dara.Model.validateArray(this.privatePoolIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

