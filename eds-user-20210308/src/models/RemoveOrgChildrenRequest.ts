// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveOrgChildrenRequest extends $dara.Model {
  /**
   * @remarks
   * The business channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The ID of the organization to remove.
   * 
   * This parameter is required.
   * 
   * @example
   * org-5yy5icj981xe5****
   */
  orgId?: string;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      orgId: 'OrgId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      orgId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

