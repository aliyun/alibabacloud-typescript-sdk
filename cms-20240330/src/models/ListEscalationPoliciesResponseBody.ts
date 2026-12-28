// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IncidentEscalationPolicyForView } from "./IncidentEscalationPolicyForView";


export class ListEscalationPoliciesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of alert escalation policies returned on the current page.
   */
  escalationPolicyList?: IncidentEscalationPolicyForView[];
  /**
   * @remarks
   * The maximum number of entries returned in the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to query the next page. To query the next page, pass this value to the nextToken request parameter. If the token is empty, the pagination ends. Even if the number of entries on the current page reaches the value of maxResults, the next page may still be empty.
   * 
   * @example
   * ZXhhbXBsZS1jdXJzb3ItMQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * cms_7c4b26d4eb314f7b829ae2fe78965103
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      escalationPolicyList: 'escalationPolicyList',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      escalationPolicyList: { 'type': 'array', 'itemType': IncidentEscalationPolicyForView },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.escalationPolicyList)) {
      $dara.Model.validateArray(this.escalationPolicyList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

