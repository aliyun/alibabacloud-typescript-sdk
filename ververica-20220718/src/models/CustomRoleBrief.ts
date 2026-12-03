// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CustomRoleBrief extends $dara.Model {
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1714058507
   */
  createdAt?: number;
  /**
   * @remarks
   * The role description.
   * 
   * @example
   * Custom development role
   */
  description?: string;
  /**
   * @remarks
   * The last modification time. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1714058843
   */
  modifiedAt?: number;
  /**
   * @remarks
   * The project namespace name.
   * 
   * @example
   * default-namespace
   */
  namespace?: string;
  /**
   * @remarks
   * Indicates whether the role is predefined.
   */
  preDefined?: boolean;
  /**
   * @remarks
   * The role ID.
   * 
   * @example
   * 5f2d9a8c-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   */
  roleId?: string;
  /**
   * @remarks
   * The role name.
   * 
   * This parameter is required.
   * 
   * @example
   * developer-role
   */
  roleName?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * a14bd5d90a****
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      description: 'description',
      modifiedAt: 'modifiedAt',
      namespace: 'namespace',
      preDefined: 'preDefined',
      roleId: 'roleId',
      roleName: 'roleName',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'number',
      description: 'string',
      modifiedAt: 'number',
      namespace: 'string',
      preDefined: 'boolean',
      roleId: 'string',
      roleName: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

