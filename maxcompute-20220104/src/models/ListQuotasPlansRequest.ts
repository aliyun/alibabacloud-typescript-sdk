// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListQuotasPlansRequest extends $dara.Model {
  /**
   * @remarks
   * The destination region ID. If Settings are not specified, the contextual region of the current invoke is used.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * The tenant ID. If Settings are not specified, the contextual tenant of the current invoke is used.
   * 
   * @example
   * 478403690625249
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      region: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

