// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CloneStandardGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the destination security rule set.
   * 
   * This parameter is required.
   * 
   * @example
   * Group for instances in finance production environment
   */
  description?: string;
  /**
   * @remarks
   * The name of the destination security rule set.
   * 
   * This parameter is required.
   * 
   * @example
   * finance-production
   */
  groupName?: string;
  /**
   * @remarks
   * The ID of the source security rule set.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  sourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      groupName: 'GroupName',
      sourceGroupId: 'SourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      groupName: 'string',
      sourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

