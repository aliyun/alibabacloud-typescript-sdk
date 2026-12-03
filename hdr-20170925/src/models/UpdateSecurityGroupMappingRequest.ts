// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSecurityGroupMappingRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to create the disaster recovery site security group by copying the production site security group.
   */
  autoCreateSecurityGroup?: boolean;
  /**
   * @remarks
   * Specifies whether to automatically synchronize security group rules. If set to true, changes to the rules at the production site are automatically synchronized to the disaster recovery site. Only synchronization from the production site to the disaster recovery site is supported.
   */
  autoSyncRule?: boolean;
  /**
   * @remarks
   * The name specified during the automatic creation of the disaster recovery site security group. If not specified, the name of the production site security group is used.
   * 
   * @example
   * newSG
   */
  createSecurityGroupName?: string;
  /**
   * @remarks
   * The ID of the disaster recovery site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-0005jzh1nb1tnjhhjnt1
   */
  drInfrastructureId?: string;
  /**
   * @remarks
   * The ID of the production site security group.
   * 
   * This parameter is required.
   * 
   * @example
   * sg-bp11lb79hvf513bp9z
   */
  primarySecurityGroupId?: string;
  /**
   * @remarks
   * The ID of the production site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-000ycsaug4umgcaacgmu
   */
  productInfrastructureId?: string;
  /**
   * @remarks
   * The ID of the disaster recovery site security group.
   * 
   * @example
   * sg-j6ccwmiks6qgcem0ka
   */
  secondarySecurityGroupId?: string;
  /**
   * @remarks
   * The ID of the security group mapping.
   * 
   * This parameter is required.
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
      autoCreateSecurityGroup: 'AutoCreateSecurityGroup',
      autoSyncRule: 'AutoSyncRule',
      createSecurityGroupName: 'CreateSecurityGroupName',
      drInfrastructureId: 'DrInfrastructureId',
      primarySecurityGroupId: 'PrimarySecurityGroupId',
      productInfrastructureId: 'ProductInfrastructureId',
      secondarySecurityGroupId: 'SecondarySecurityGroupId',
      securityGroupMappingId: 'SecurityGroupMappingId',
      sitePairId: 'SitePairId',
      siteScopeType: 'SiteScopeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoCreateSecurityGroup: 'boolean',
      autoSyncRule: 'boolean',
      createSecurityGroupName: 'string',
      drInfrastructureId: 'string',
      primarySecurityGroupId: 'string',
      productInfrastructureId: 'string',
      secondarySecurityGroupId: 'string',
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

