// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateZoneMappingRequest extends $dara.Model {
  /**
   * @remarks
   * idc_2_cloud may not have id yet.
   * 
   * @example
   * cn-hongkong-d
   */
  primaryZoneId?: string;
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
   * The site pair ID.
   * 
   * This parameter is required.
   * 
   * @example
   * s-0007l1j3pd3vpljjlpv3
   */
  sitePairId?: string;
  static names(): { [key: string]: string } {
    return {
      primaryZoneId: 'PrimaryZoneId',
      secondaryZoneId: 'SecondaryZoneId',
      sitePairId: 'SitePairId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      primaryZoneId: 'string',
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

