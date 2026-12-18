// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateConsumerAuthorizationRulesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of consumer authorization rule IDs.
   */
  consumerAuthorizationRuleIds?: string[];
  static names(): { [key: string]: string } {
    return {
      consumerAuthorizationRuleIds: 'consumerAuthorizationRuleIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumerAuthorizationRuleIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.consumerAuthorizationRuleIds)) {
      $dara.Model.validateArray(this.consumerAuthorizationRuleIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateConsumerAuthorizationRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response status code. If the request is successful, Ok is returned.
   * 
   * @example
   * Ok
   */
  code?: string;
  /**
   * @remarks
   * The response data, which contains the list of IDs of the newly created consumer authorization rules.
   */
  data?: CreateConsumerAuthorizationRulesResponseBodyData;
  /**
   * @remarks
   * The response message, which describes the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 3ACFC7A7-45A9-58CF-B2D5-765B60254695
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateConsumerAuthorizationRulesResponseBodyData,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

