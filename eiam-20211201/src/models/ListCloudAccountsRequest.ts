// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCloudAccountsRequestFilter extends $dara.Model {
  /**
   * @remarks
   * The name of the filter field. Valid values:
   * - CloudAccountId: the ID of the cloud account.
   * - CloudAccountExternalId: the external unique identifier of the cloud account.
   * - CloudAccountVendorType: the type of the cloud account.
   * 
   * @example
   * CloudAccountId
   */
  name?: string;
  /**
   * @remarks
   * The list of values for the filter field.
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

export class ListCloudAccountsRequest extends $dara.Model {
  /**
   * @remarks
   * The health status of the cloud account. Valid values: healthy, unhealthy, and unknown. If omitted, this condition is not applied and is intersected with other conditions.
   * 
   * @example
   * healthy
   */
  cloudAccountHealth?: string;
  /**
   * @remarks
   * The prefix of the cloud account name. Matches by name prefix. Wildcards are treated as literal characters. If omitted, this condition is not applied and is intersected with other conditions.
   * 
   * @example
   * prod
   */
  cloudAccountNameStartsWith?: string;
  /**
   * @remarks
   * The filter conditions.
   */
  filter?: ListCloudAccountsRequestFilter[];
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
   * The maximum number of entries per page.
   * - If this parameter is not specified, the default value is 20.
   * - The maximum value is 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that specifies the starting position of the next page.
   * - If this parameter is not specified, the query starts from the first page by default.
   * 
   * @example
   * NTxxxxxexample
   */
  nextToken?: string;
  /**
   * @remarks
   * The privilege status. Valid values: enabled and disabled. If omitted, this condition is not applied and is intersected with other conditions.
   * 
   * @example
   * enabled
   */
  privilegeStatus?: string;
  static names(): { [key: string]: string } {
    return {
      cloudAccountHealth: 'CloudAccountHealth',
      cloudAccountNameStartsWith: 'CloudAccountNameStartsWith',
      filter: 'Filter',
      instanceId: 'InstanceId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      privilegeStatus: 'PrivilegeStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAccountHealth: 'string',
      cloudAccountNameStartsWith: 'string',
      filter: { 'type': 'array', 'itemType': ListCloudAccountsRequestFilter },
      instanceId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      privilegeStatus: 'string',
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

