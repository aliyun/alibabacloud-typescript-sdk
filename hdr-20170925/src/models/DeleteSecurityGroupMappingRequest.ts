// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSecurityGroupMappingRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the security group mapping.
   * 
   * @example
   * nm-000s6m4oayoga6446ago
   */
  securityGroupMappingId?: string;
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
  /**
   * @remarks
   * The resource mapping type. Valid values:
   * - DR: production to disaster recovery
   * - DRILL: production to drill
   * - PRODUCT: non-cloud to Alibaba Cloud
   * Default value: DR.
   * 
   * @example
   * DR
   */
  siteScopeType?: string;
  static names(): { [key: string]: string } {
    return {
      securityGroupMappingId: 'SecurityGroupMappingId',
      sitePairId: 'SitePairId',
      siteScopeType: 'SiteScopeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      securityGroupMappingId: 'string',
      sitePairId: 'string',
      siteScopeType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

