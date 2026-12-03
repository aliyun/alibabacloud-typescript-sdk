// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSecurityGroupMappingRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to create a secondary site security group by copying the primary site security group.
   */
  autoCreateSecurityGroup?: boolean;
  /**
   * @remarks
   * Specifies whether to automatically synchronize security group rules. If set to true, changes to the primary site rules are automatically synchronized to the secondary site. Only synchronization from the primary site to the secondary site is supported.
   */
  autoSyncRule?: boolean;
  /**
   * @remarks
   * The name specified for automatic creation of the secondary site security group. If not specified, the name of the primary site security group is used.
   * 
   * @example
   * newSG
   */
  createSecurityGroupName?: string;
  /**
   * @remarks
   * The ID of the primary site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-000ycsaug4umgcaacgmu
   */
  primaryInfrastructureId?: string;
  /**
   * @remarks
   * The ID of the primary site security group.
   * 
   * This parameter is required.
   * 
   * @example
   * sg-bp11lb79hvf513bp9z
   */
  primarySecurityGroupId?: string;
  /**
   * @remarks
   * The ID of the secondary site infrastructure. Used for non-cloud disaster recovery.
   * 
   * @example
   * is-0005jzh1nb1tnjhhjnt1
   */
  secondaryInfrastructureId?: string;
  /**
   * @remarks
   * The ID of the secondary site security group.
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
   * The resource mapping type. Valid values: DR for primary to secondary, DRILL for primary to drill, and PRODUCT for non-cloud to Alibaba Cloud. Default value: DR.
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

