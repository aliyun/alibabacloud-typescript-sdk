// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryPayAsYouGoQuotaRuleRequest extends $dara.Model {
  /**
   * @remarks
   * The budget object type. Valid values:
   * 
   * - uid
   * 
   * - workSpaceId
   * 
   * - apiKeyId
   * 
   * This parameter is required.
   * 
   * @example
   * workSpaceId
   */
  accSubObjType?: string;
  /**
   * @remarks
   * The list of budget objects.
   * 
   * - When accSubObjType is set to uid, specify the UID of the Alibaba Cloud account that initiates the request.
   * 
   * - When accSubObjType is set to workSpaceId, specify the workspace ID.
   * 
   * - When accSubObjType is set to apiKeyId, specify the API key ID.
   * 
   * @example
   * ["ws-123abc"]
   */
  accSubObjValues?: string[];
  /**
   * @remarks
   * The billing cycle. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * > 
   * > - If this parameter is left empty, the current time is used by default to locate the billing cycle for rules and cumulative amounts.
   * 
   * @example
   * 2026-12-01 00:00:00
   */
  billTime?: string;
  static names(): { [key: string]: string } {
    return {
      accSubObjType: 'accSubObjType',
      accSubObjValues: 'accSubObjValues',
      billTime: 'billTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accSubObjType: 'string',
      accSubObjValues: { 'type': 'array', 'itemType': 'string' },
      billTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.accSubObjValues)) {
      $dara.Model.validateArray(this.accSubObjValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

