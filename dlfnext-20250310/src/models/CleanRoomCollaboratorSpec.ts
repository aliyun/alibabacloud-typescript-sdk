// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomCollaboratorSpec extends $dara.Model {
  /**
   * @remarks
   * The unique alias of the invited participant in the Clean Room. The alias must match the regular expression [a-z][a-z0-9_]{0,63}, cannot be the same as the alias of the creator or other participants, and cannot be modified after creation.
   * 
   * This parameter is required.
   * 
   * @example
   * partner_b
   */
  alias?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud account of the invited collaborator. The value must be a positive integer and cannot be the same as the ID of the creator or other invited participants.
   * 
   * This parameter is required.
   * 
   * @example
   * 9876543210987654
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      tenantId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

