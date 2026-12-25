// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCloudAccountRolesRequestFilter extends $dara.Model {
  /**
   * @remarks
   * The name of the filter field. Valid values:
   * - CloudAccountRoleId: the cloud role ID.
   * - CloudAccountRoleName: the cloud role name.
   * - CloudAccountRoleExternalId: the business identifier of the cloud role.
   * - CloudAccountRoleUsageType: the usage type of the cloud role.
   * 
   * @example
   * CloudAccountRoleId
   */
  name?: string;
  /**
   * @remarks
   * The list of filter field values.
   */
  value?: string[];
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.value)) {
      $dara.Model.validateArray(this.value);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCloudAccountRolesRequest extends $dara.Model {
  /**
   * @remarks
   * The cloud account ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ca_01kmegjc11qa1txxxxx
   */
  cloudAccountId?: string;
  /**
   * @remarks
   * The health status of the cloud role. Valid values: healthy, unhealthy, and unknown. If omitted, this condition is not applied and is intersected with other conditions.
   * 
   * @example
   * healthy
   */
  cloudAccountRoleHealth?: string;
  /**
   * @remarks
   * The prefix of the cloud role name. Matches by name prefix. Wildcards are treated as literal characters. If omitted, this condition is not applied and is intersected with other conditions.
   * 
   * @example
   * prod
   */
  cloudAccountRoleNameStartsWith?: string;
  /**
   * @remarks
   * The filter conditions.
   */
  filter?: ListCloudAccountRolesRequestFilter[];
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * idaas_ue2jvisn35ea5lmthk267xxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page.
   * 
   * - If you do not specify this parameter, the default value is 20.
   * 
   * - The maximum value is 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that specifies the starting position of the next page.
   * 
   * - If you do not specify this parameter, the query starts from the first page by default.
   * 
   * @example
   * NTxxxxxexample
   */
  nextToken?: string;
  /**
   * @remarks
   * The status of the cloud role. Valid values: enabled and disabled. If omitted, this condition is not applied and is intersected with other conditions.
   * 
   * @example
   * enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      cloudAccountId: 'CloudAccountId',
      cloudAccountRoleHealth: 'CloudAccountRoleHealth',
      cloudAccountRoleNameStartsWith: 'CloudAccountRoleNameStartsWith',
      filter: 'Filter',
      instanceId: 'InstanceId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAccountId: 'string',
      cloudAccountRoleHealth: 'string',
      cloudAccountRoleNameStartsWith: 'string',
      filter: { 'type': 'array', 'itemType': ListCloudAccountRolesRequestFilter },
      instanceId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.filter)) {
      $dara.Model.validateArray(this.filter);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

