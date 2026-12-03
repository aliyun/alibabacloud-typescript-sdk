// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateZoneMappingRequest extends $dara.Model {
  /**
   * @remarks
   * The zone ID of the production site. In non-cloud-to-Alibaba Cloud (onpremise2cloud) scenarios, the production site may not have a zone ID.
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

