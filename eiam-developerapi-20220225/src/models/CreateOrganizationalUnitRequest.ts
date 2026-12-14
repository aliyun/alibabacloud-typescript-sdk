// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOrganizationalUnitRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the organizational unit. The maximum length is 128 characters.
   * 
   * @example
   * Test organizational unit
   */
  description?: string;
  /**
   * @remarks
   * The external ID of the organizational unit. This ID is used to map external data to IDaaS organizational units. Default value: the ID of the IDaaS organizational unit. The maximum length is 64 characters.
   * 
   * @example
   * ou_wovwffm62xifdziem7an7xxxxx
   */
  organizationalUnitExternalId?: string;
  /**
   * @remarks
   * The name of the organizational unit. The maximum length is 64 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * name001
   */
  organizationalUnitName?: string;
  /**
   * @remarks
   * The ID of the parent organizational unit.
   * 
   * This parameter is required.
   * 
   * @example
   * ou_wovwffm62xifdziem7an7xxxxx
   */
  parentId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      organizationalUnitExternalId: 'organizationalUnitExternalId',
      organizationalUnitName: 'organizationalUnitName',
      parentId: 'parentId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      organizationalUnitExternalId: 'string',
      organizationalUnitName: 'string',
      parentId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

