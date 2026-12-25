// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeExpressSyncSharesRequest extends $dara.Model {
  /**
   * @remarks
   * A list of express synchronization group IDs. The IDs are separated by commas.
   * 
   * This parameter is required.
   * 
   * @example
   * sync-0002xetjdlxne2sd***,sync-0004agfrbke1l39p***
   */
  expressSyncIds?: string;
  /**
   * @remarks
   * Specifies whether to query the shares that have been added to the express synchronization group. Valid values:
   * 
   * - true: queries the information about shares that can be added to the express synchronization group.
   * - false: queries the information about shares that are in the express synchronization group.
   * 
   * Default value: false.
   * 
   * @example
   * true
   */
  isExternal?: boolean;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      expressSyncIds: 'ExpressSyncIds',
      isExternal: 'IsExternal',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expressSyncIds: 'string',
      isExternal: 'boolean',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

