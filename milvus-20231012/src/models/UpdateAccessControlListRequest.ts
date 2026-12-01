// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAccessControlListRequest extends $dara.Model {
  /**
   * @remarks
   * The public network access control ID.
   * 
   * @example
   * acl-123xxx
   */
  aclId?: string;
  /**
   * @remarks
   * The CIDR block.
   */
  cidr?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * c-123xxx
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      aclId: 'AclId',
      cidr: 'Cidr',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aclId: 'string',
      cidr: 'string',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

