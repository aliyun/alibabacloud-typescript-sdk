// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAlertEventIntegrationPoliciesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the integration.
   * 
   * @example
   * 123123123123123
   */
  alertEventIntegrationPolicyId?: string;
  /**
   * @remarks
   * The name of the integration.
   * 
   * @example
   * Integration name
   */
  alertEventIntegrationPolicyName?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * - **asc**: Ascending order.
   * - **desc**: Descending order.
   * 
   * > A forward query indicates that the results are sorted in ascending chronological order.
   * 
   * @example
   * asc
   */
  direction?: string;
  /**
   * @remarks
   * Specifies whether the integration is enabled.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The maximum number of records to return in a single request.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * OCAQV0pBqldexv7EidbIZw==
   */
  nextToken?: string;
  /**
   * @remarks
   * The field by which to sort the results.
   * 
   * @example
   * enable
   */
  orderBy?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      alertEventIntegrationPolicyId: 'alertEventIntegrationPolicyId',
      alertEventIntegrationPolicyName: 'alertEventIntegrationPolicyName',
      direction: 'direction',
      enable: 'enable',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      orderBy: 'orderBy',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertEventIntegrationPolicyId: 'string',
      alertEventIntegrationPolicyName: 'string',
      direction: 'string',
      enable: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      orderBy: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

