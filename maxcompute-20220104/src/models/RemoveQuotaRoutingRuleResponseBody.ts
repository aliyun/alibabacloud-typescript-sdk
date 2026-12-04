// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveQuotaRoutingRuleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result returned after the routing rule is successfully deleted.
   * 
   * @example
   * success
   */
  data?: string;
  /**
   * @remarks
   * The ID of the request. You can use the request ID to query request logs and troubleshoot issues.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

