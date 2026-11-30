// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDomainPackageCountRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  domainPackageCount?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  instanceId?: string;
  region?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      domainPackageCount: 'DomainPackageCount',
      instanceId: 'InstanceId',
      region: 'Region',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainPackageCount: 'number',
      instanceId: 'string',
      region: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

