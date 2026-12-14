// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeKernelReleaseNotesRequest extends $dara.Model {
  /**
   * @remarks
   * The instance type. Set this parameter to "search" to query the minor version information of search nodes. If you do not specify this parameter, the minor version information of regular nodes in the instance is queried.
   * 
   * @example
   * search
   */
  characterType?: string;
  /**
   * @remarks
   * The minor engine version. Example: **mongodb_20180522_0.4.8**.
   * 
   * You can obtain the **Minor Version** in the **Specifications** section on the **Basic Information** page of the instance in the ApsaraDB for MongoDB console.
   * > This parameter is required. The system returns a list of version numbers that are later than the specified version.
   * 
   * @example
   * mongodb_20180522_0.4.8
   */
  kernelVersion?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      characterType: 'CharacterType',
      kernelVersion: 'KernelVersion',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      characterType: 'string',
      kernelVersion: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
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

