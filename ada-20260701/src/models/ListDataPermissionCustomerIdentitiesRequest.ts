// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataPermissionCustomerIdentitiesRequest extends $dara.Model {
  /**
   * @remarks
   * Specify either this parameter or IntegrationId.
   * 
   * @example
   * conn_01j8example001
   */
  connectorId?: string;
  /**
   * @remarks
   * Optional. Filters by department or custom group. A value of __ungrouped__ indicates ungrouped.
   * 
   * @example
   * a1b2c3d4
   */
  groupId?: string;
  /**
   * @remarks
   * Specify either this parameter or ConnectorId.
   * 
   * @example
   * dpint_01j8example001
   */
  integrationId?: string;
  /**
   * @remarks
   * Optional. Performs a full text search by ADA ID, member name, DPI engine account, or business system user ID.
   * 
   * @example
   * 084102
   */
  keyword?: string;
  /**
   * @remarks
   * Optional. Valid values: all (all members), mapped (bound members), and unmapped (unbound members).
   * 
   * @example
   * mapped
   */
  mappingStatus?: string;
  /**
   * @remarks
   * Minimum value: 1. Default value: 100. If the value exceeds 100, it is processed as 100. Explicitly passing 0 results in a parameter error.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * Do not pass this parameter for the first request. For subsequent requests, pass the value returned from the previous page and keep the filter conditions consistent. An empty string indicates the last page.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ
   */
  nextToken?: string;
  /**
   * @remarks
   * Optional. Specifies the business user table used to view the binding status.
   * 
   * @example
   * dpus_01j8example001
   */
  userSourceId?: string;
  static names(): { [key: string]: string } {
    return {
      connectorId: 'ConnectorId',
      groupId: 'GroupId',
      integrationId: 'IntegrationId',
      keyword: 'Keyword',
      mappingStatus: 'MappingStatus',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      userSourceId: 'UserSourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectorId: 'string',
      groupId: 'string',
      integrationId: 'string',
      keyword: 'string',
      mappingStatus: 'string',
      maxResults: 'number',
      nextToken: 'string',
      userSourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

