// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveProtectionEntitiesFromGroupRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable deletion protection. Valid values: true and false.
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The protected instance IDs. Separate multiple IDs with commas. You can specify a maximum of 10 IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * pi-0000000000001
   */
  entityIds?: string;
  /**
   * @remarks
   * The ID of the protection group.
   * 
   * This parameter is required.
   * 
   * @example
   * pg-0000000000001
   */
  groupId?: string;
  static names(): { [key: string]: string } {
    return {
      deletionProtection: 'DeletionProtection',
      entityIds: 'EntityIds',
      groupId: 'GroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deletionProtection: 'boolean',
      entityIds: 'string',
      groupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

