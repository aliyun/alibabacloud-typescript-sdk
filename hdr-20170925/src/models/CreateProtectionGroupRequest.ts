// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateProtectionGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The storage set ID of the production site.
   * 
   * @example
   * ss-000000000002
   */
  drStorageSetId?: string;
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
   * The infrastructure ID of the production site. This parameter is used for non-cloud disaster recovery.
   * 
   * @example
   * is-000ycsaug4umgcaacgmu
   */
  primaryInfrastructureId?: string;
  /**
   * @remarks
   * The zone ID of the production site.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hongkong-d
   */
  primaryZoneId?: string;
  /**
   * @remarks
   * The storage set ID of the production site.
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
   * The expected recovery point objective (RPO) of the protection group, in seconds. Valid values: 120 to 604800. Default value: 900.
   * 
   * @example
   * 900
   */
  rpo?: number;
  /**
   * @remarks
   * The infrastructure ID of the disaster recovery site. This parameter is used for non-cloud disaster recovery.
   * 
   * @example
   * is-0005jzh1nb1tnjhhjnt1
   */
  secondaryInfrastructureId?: string;
  /**
   * @remarks
   * The zone ID of the disaster recovery site.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hongkong-c
   */
  secondaryZoneId?: string;
  /**
   * @remarks
   * The ID of the site pair.
   * 
   * This parameter is required.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  static names(): { [key: string]: string } {
    return {
      drStorageSetId: 'DrStorageSetId',
      name: 'Name',
      primaryInfrastructureId: 'PrimaryInfrastructureId',
      primaryZoneId: 'PrimaryZoneId',
      productStorageSetId: 'ProductStorageSetId',
      replicaBandwidth: 'ReplicaBandwidth',
      rpo: 'Rpo',
      secondaryInfrastructureId: 'SecondaryInfrastructureId',
      secondaryZoneId: 'SecondaryZoneId',
      sitePairId: 'SitePairId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      drStorageSetId: 'string',
      name: 'string',
      primaryInfrastructureId: 'string',
      primaryZoneId: 'string',
      productStorageSetId: 'string',
      replicaBandwidth: 'number',
      rpo: 'number',
      secondaryInfrastructureId: 'string',
      secondaryZoneId: 'string',
      sitePairId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

