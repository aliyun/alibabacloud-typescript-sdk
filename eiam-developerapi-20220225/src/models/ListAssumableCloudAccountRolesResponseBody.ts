// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAssumableCloudAccountRolesResponseBodyEntities extends $dara.Model {
  /**
   * @remarks
   * The description of the managed cloud account. This field is empty if the description is not configured or obtained.
   * 
   * @example
   * Cloud account for the production environment
   */
  cloudAccountDescription?: string;
  /**
   * @remarks
   * The ID of the managed cloud account in IDaaS. This is different from the account identifier assigned by the cloud provider.
   * 
   * @example
   * ca_01kmegjc11qa1txxxxx
   */
  cloudAccountId?: string;
  /**
   * @remarks
   * The name of the managed cloud account configured in IDaaS. This field is empty if the name is not obtained.
   * 
   * @example
   * Production account
   */
  cloudAccountName?: string;
  /**
   * @remarks
   * The description of the cloud role itself, which is independent of the permission template description. This field is empty if the description is not configured or obtained.
   * 
   * @example
   * Read-only role for the production environment
   */
  cloudAccountRoleDescription?: string;
  /**
   * @remarks
   * The unique identifier of the role on the cloud provider side. For Alibaba Cloud RAM roles, the role ARN is returned. Pass this value as is when exchanging for temporary access credentials.
   * 
   * @example
   * acs:ram::xxx:role/role-test
   */
  cloudAccountRoleExternalId?: string;
  /**
   * @remarks
   * The ID of the cloud role in IDaaS. This field is used for deduplication during merged queries.
   * 
   * @example
   * carole_01kmek49aqxxxx
   */
  cloudAccountRoleId?: string;
  /**
   * @remarks
   * The name of the cloud role.
   * 
   * @example
   * role-test
   */
  cloudAccountRoleName?: string;
  /**
   * @remarks
   * The cloud provider to which the cloud account belongs. For example, alibaba_cloud indicates Alibaba Cloud, aws indicates AWS, and tencent_cloud indicates Tencent Cloud.
   * 
   * @example
   * alibaba_cloud
   */
  cloudAccountVendorType?: string;
  /**
   * @remarks
   * The description of the permission template associated with the role. This field is empty if the description is not configured or obtained.
   * 
   * @example
   * Allows viewing production environment resources
   */
  cloudPermissionTemplateDescription?: string;
  /**
   * @remarks
   * The ID of the permission template associated with the role. This field is empty if no template is associated or the association information is not obtained. An associated template does not mean that the current principal obtained authorization through this template.
   * 
   * @example
   * cpt_mkv7rgt4d7i4u7zqtzev2mxxxx
   */
  cloudPermissionTemplateId?: string;
  /**
   * @remarks
   * The name of the permission template associated with the role. This field is empty if no template is associated or the name is not obtained.
   * 
   * @example
   * Read-only template
   */
  cloudPermissionTemplateName?: string;
  /**
   * @remarks
   * Specifies whether the role is created by a permission template. true indicates that the role is created by a template, and false indicates that it is not. If this field is not returned or is empty, the creation method is unknown. This field cannot be used to determine how the current principal obtained the authorization.
   */
  createdByPermissionTemplate?: boolean;
  /**
   * @remarks
   * The status of the cloud role. enabled indicates that the role is enabled, and disabled indicates that the role is disabled. Disabled roles may appear in the list but cannot be used for credential exchange.
   * 
   * @example
   * enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      cloudAccountDescription: 'cloudAccountDescription',
      cloudAccountId: 'cloudAccountId',
      cloudAccountName: 'cloudAccountName',
      cloudAccountRoleDescription: 'cloudAccountRoleDescription',
      cloudAccountRoleExternalId: 'cloudAccountRoleExternalId',
      cloudAccountRoleId: 'cloudAccountRoleId',
      cloudAccountRoleName: 'cloudAccountRoleName',
      cloudAccountVendorType: 'cloudAccountVendorType',
      cloudPermissionTemplateDescription: 'cloudPermissionTemplateDescription',
      cloudPermissionTemplateId: 'cloudPermissionTemplateId',
      cloudPermissionTemplateName: 'cloudPermissionTemplateName',
      createdByPermissionTemplate: 'createdByPermissionTemplate',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAccountDescription: 'string',
      cloudAccountId: 'string',
      cloudAccountName: 'string',
      cloudAccountRoleDescription: 'string',
      cloudAccountRoleExternalId: 'string',
      cloudAccountRoleId: 'string',
      cloudAccountRoleName: 'string',
      cloudAccountVendorType: 'string',
      cloudPermissionTemplateDescription: 'string',
      cloudPermissionTemplateId: 'string',
      cloudPermissionTemplateName: 'string',
      createdByPermissionTemplate: 'boolean',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAssumableCloudAccountRolesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of cloud roles on the current page. An empty array is returned if no matching roles are found.
   */
  entities?: ListAssumableCloudAccountRolesResponseBodyEntities[];
  /**
   * @remarks
   * The maximum number of roles to return per page. The actual number of roles returned on the current page is subject to the length of entities.
   * 
   * @example
   * 2
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token for the next page. If this field is empty or not returned, it indicates that the last page has been reached.
   * 
   * @example
   * NTxxxxxexample
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of records that meet the query conditions. For merged queries, this is the number of deduplicated roles.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      entities: 'entities',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entities: { 'type': 'array', 'itemType': ListAssumableCloudAccountRolesResponseBodyEntities },
      maxResults: 'number',
      nextToken: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.entities)) {
      $dara.Model.validateArray(this.entities);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

