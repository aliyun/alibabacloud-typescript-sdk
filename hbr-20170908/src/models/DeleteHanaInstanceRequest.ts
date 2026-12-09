// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteHanaInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The SAP HANA instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cl-000g4z09******9cfc
   */
  clusterId?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmwutpyat2kwy
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The SID of the SAP HANA database. The SID must match the HANA instance, start with a letter, and be exactly 3 characters in length. For more information, see [How to find SID](https://answers.sap.com/questions/555192/how-to-find-sid-user-and-instance-number-of-hana-d.html?).
   * 
   * This parameter is required.
   * 
   * @example
   * HXE
   */
  sid?: string;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * This parameter is required.
   * 
   * @example
   * v-0008n2******ax3
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      resourceGroupId: 'ResourceGroupId',
      sid: 'Sid',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      resourceGroupId: 'string',
      sid: 'string',
      vaultId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

