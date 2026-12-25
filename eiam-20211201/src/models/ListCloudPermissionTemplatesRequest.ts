// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCloudPermissionTemplatesRequest extends $dara.Model {
  /**
   * @remarks
   * The approval exemption status. Valid values: enabled and disabled. If this parameter is not specified, this condition is not applied and is intersected with other conditions.
   * 
   * @example
   * enabled
   */
  approvalExemptStatus?: string;
  /**
   * @remarks
   * The ID of the cloud account.
   * 
   * This parameter is required.
   * 
   * @example
   * ca_01kmegjc11qa1txxxxx
   */
  cloudAccountId?: string;
  /**
   * @remarks
   * The prefix of the template name used for matching.
   * 
   * @example
   * AdminAccess
   */
  cloudPermissionTemplateNamePrefix?: string;
  /**
   * @remarks
   * The sharing mode of the permission template used for filtering. Valid values: shared and exclusive. If this parameter is not specified, no filtering is applied.
   * 
   * @example
   * shared
   */
  cloudPermissionTemplateSharingMode?: string;
  /**
   * @remarks
   * The usage type of the permission template used for filtering. Valid values: user (privilege escalation for human users) and application (privilege escalation for M2M applications).
   * 
   * @example
   * user
   */
  cloudPermissionTemplateUsageType?: string;
  /**
   * @remarks
   * The creator type used for filtering. Valid values: idaas_admin and idaas_user.
   * 
   * @example
   * idaas_user
   */
  creatorType?: string;
  /**
   * @remarks
   * The ID of the IDaaS EIAM instance.
   * 
   * This parameter is required.
   * 
   * @example
   * idaas_ue2jvisn35ea5lmthk267xxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paged query. This parameter is used for paging. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Set this parameter to the value of NextToken returned from the previous API call.
   * 
   * @example
   * NTxxxxxexample
   */
  nextToken?: string;
  /**
   * @remarks
   * The status of the permission template. Valid values: initializing, init_failed, enabled, disabled, and updating. If this parameter is not specified, this condition is not applied and is intersected with other conditions.
   * 
   * @example
   * initializing
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      approvalExemptStatus: 'ApprovalExemptStatus',
      cloudAccountId: 'CloudAccountId',
      cloudPermissionTemplateNamePrefix: 'CloudPermissionTemplateNamePrefix',
      cloudPermissionTemplateSharingMode: 'CloudPermissionTemplateSharingMode',
      cloudPermissionTemplateUsageType: 'CloudPermissionTemplateUsageType',
      creatorType: 'CreatorType',
      instanceId: 'InstanceId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalExemptStatus: 'string',
      cloudAccountId: 'string',
      cloudPermissionTemplateNamePrefix: 'string',
      cloudPermissionTemplateSharingMode: 'string',
      cloudPermissionTemplateUsageType: 'string',
      creatorType: 'string',
      instanceId: 'string',
      maxResults: 'number',
      nextToken: 'string',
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

