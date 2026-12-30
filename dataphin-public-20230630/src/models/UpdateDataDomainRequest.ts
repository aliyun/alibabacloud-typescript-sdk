// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDataDomainRequestUpdateCommand extends $dara.Model {
  /**
   * @remarks
   * The abbreviation of the data domain.
   * 
   * This parameter is required.
   * 
   * @example
   * dm_code_name
   */
  abbreviation?: string;
  /**
   * @remarks
   * The business unit ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 545844456
   */
  bizUnitId?: number;
  /**
   * @remarks
   * Specifies whether to clear the parent relationship. If you omit this parameter or set it to false, the parent relationship is not cleared. If you set it to true, the data domain is moved to the root level. In this case, you must omit ParentId. Otherwise, the request fails.
   * 
   * @example
   * true
   */
  clearParent?: boolean;
  /**
   * @remarks
   * The data domain ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1241844456
   */
  dataDomainId?: number;
  /**
   * @remarks
   * The description of the data domain.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The display name of the data domain.
   * 
   * This parameter is required.
   * 
   * @example
   * Data domain test
   */
  displayName?: string;
  /**
   * @remarks
   * The data domain code.
   * 
   * This parameter is required.
   * 
   * @example
   * dm_code_name
   */
  name?: string;
  /**
   * @remarks
   * The ID of the parent data domain.
   * 
   * @example
   * 10232311
   */
  parentId?: number;
  static names(): { [key: string]: string } {
    return {
      abbreviation: 'Abbreviation',
      bizUnitId: 'BizUnitId',
      clearParent: 'ClearParent',
      dataDomainId: 'DataDomainId',
      description: 'Description',
      displayName: 'DisplayName',
      name: 'Name',
      parentId: 'ParentId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abbreviation: 'string',
      bizUnitId: 'number',
      clearParent: 'boolean',
      dataDomainId: 'number',
      description: 'string',
      displayName: 'string',
      name: 'string',
      parentId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateDataDomainRequest extends $dara.Model {
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * The update request.
   * 
   * This parameter is required.
   */
  updateCommand?: UpdateDataDomainRequestUpdateCommand;
  static names(): { [key: string]: string } {
    return {
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      updateCommand: 'UpdateCommand',
    };
  }

  static types(): { [key: string]: any } {
    return {
      opTenantId: 'number',
      opUserId: 'string',
      updateCommand: UpdateDataDomainRequestUpdateCommand,
    };
  }

  validate() {
    if(this.updateCommand && typeof (this.updateCommand as any).validate === 'function') {
      (this.updateCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

