// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSecurityGroupMappingRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to create the security group for the disaster recovery site by copying the security group from the production site.
   */
  autoCreateSecurityGroup?: boolean;
  /**
   * @remarks
   * Specifies whether to automatically synchronize security group rules. If set to true, changes to the rules at the production site are automatically synchronized to the disaster recovery site. Only synchronization from the production site to the disaster recovery site is supported.
   */
  autoSyncRule?: boolean;
  /**
   * @remarks
   * The name specified during the automatic creation of the security group for the disaster recovery site. If not specified, the name of the production site security group is used.
   * 
   * @example
   * newSG
   */
  createSecurityGroupName?: string;
  /**
   * @remarks
   * The infrastructure ID of the production site. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-000ycsaug4umgcaacgmu
   */
  primaryInfrastructureId?: string;
  /**
   * @remarks
   * The security group ID of the production site.
   * 
   * This parameter is required.
   * 
   * @example
   * sg-bp11lb79hvf513bp9z
   */
  primarySecurityGroupId?: string;
  /**
   * @remarks
   * The infrastructure ID of the disaster recovery site. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-0005jzh1nb1tnjhhjnt1
   */
  secondaryInfrastructureId?: string;
  /**
   * @remarks
   * The security group ID of the disaster recovery site.
   * 
   * @example
   * sg-j6ccwmiks6qgcem0ka
   */
  secondarySecurityGroupId?: string;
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
  /**
   * @remarks
   * PRODUCT: non-cloud to aliyun, DR: product site on aliyun, also disaster site, DRILL
   * 
   * @example
   * DR
   */
  siteScopeType?: string;
  /**
   * @remarks
   * The zone mapping ID.
   * 
   * @example
   * zm-000zdtbvh5vnhdbbdhnv
   */
  zoneMappingId?: string;
  static names(): { [key: string]: string } {
    return {
      autoCreateSecurityGroup: 'AutoCreateSecurityGroup',
      autoSyncRule: 'AutoSyncRule',
      createSecurityGroupName: 'CreateSecurityGroupName',
      primaryInfrastructureId: 'PrimaryInfrastructureId',
      primarySecurityGroupId: 'PrimarySecurityGroupId',
      secondaryInfrastructureId: 'SecondaryInfrastructureId',
      secondarySecurityGroupId: 'SecondarySecurityGroupId',
      sitePairId: 'SitePairId',
      siteScopeType: 'SiteScopeType',
      zoneMappingId: 'ZoneMappingId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoCreateSecurityGroup: 'boolean',
      autoSyncRule: 'boolean',
      createSecurityGroupName: 'string',
      primaryInfrastructureId: 'string',
      primarySecurityGroupId: 'string',
      secondaryInfrastructureId: 'string',
      secondarySecurityGroupId: 'string',
      sitePairId: 'string',
      siteScopeType: 'string',
      zoneMappingId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

