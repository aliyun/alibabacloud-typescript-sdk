// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertEventIntegrationPolicyForView } from "./AlertEventIntegrationPolicyForView";


export class ListAlertEventIntegrationPoliciesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of integrations.
   */
  alertEventIntegrationPolicyList?: AlertEventIntegrationPolicyForView[];
  /**
   * @remarks
   * The maximum number of results returned.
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
   * The request ID.
   * 
   * @example
   * 264C3E89-BE6E-5F82-A484-CE9C2196C7DC
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      alertEventIntegrationPolicyList: 'alertEventIntegrationPolicyList',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertEventIntegrationPolicyList: { 'type': 'array', 'itemType': AlertEventIntegrationPolicyForView },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.alertEventIntegrationPolicyList)) {
      $dara.Model.validateArray(this.alertEventIntegrationPolicyList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

