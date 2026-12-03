// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateProtectionGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the storage set at the production site.
   * 
   * @example
   * ss-000000000002
   */
  drStorageSetId?: string;
  /**
   * @remarks
   * The ID of the protection group.
   * 
   * This parameter is required.
   * 
   * @example
   * pg-0006k0i2oc2uokiikou2
   */
  groupId?: string;
  /**
   * @remarks
   * The name of the protection group. The name must be 2 to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * PG-hkg-example
   */
  name?: string;
  /**
   * @remarks
   * The ID of the storage set at the production site.
   * 
   * @example
   * ss-000000000001
   */
  productStorageSetId?: string;
  /**
   * @remarks
   * The maximum replication bandwidth, in Mbit/s. Valid values: 80 to 640. The value must be a multiple of 8. Default value: 640.
   * 
   * @example
   * 640
   */
  replicaBandwidth?: number;
  /**
   * @remarks
   * The expected recovery point objective (RPO) of the protection group, in seconds. Valid values: 120 to 604800. Default value: 900 for the production site.
   * 
   * This parameter is required.
   * 
   * @example
   * 900
   */
  rpo?: number;
  static names(): { [key: string]: string } {
    return {
      drStorageSetId: 'DrStorageSetId',
      groupId: 'GroupId',
      name: 'Name',
      productStorageSetId: 'ProductStorageSetId',
      replicaBandwidth: 'ReplicaBandwidth',
      rpo: 'Rpo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      drStorageSetId: 'string',
      groupId: 'string',
      name: 'string',
      productStorageSetId: 'string',
      replicaBandwidth: 'number',
      rpo: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

