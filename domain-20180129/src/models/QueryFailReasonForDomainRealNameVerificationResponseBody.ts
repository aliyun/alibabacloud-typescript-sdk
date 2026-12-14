// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryFailReasonForDomainRealNameVerificationResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The date. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2017-03-17 11:08:02
   */
  date?: string;
  /**
   * @remarks
   * The naming review status. Valid values:
   * - **NONAUDIT**: Not verified.
   * - **SUCCEED**: Succeeded.
   * - **FAILED**: Review failed.
   * - **AUDITING**: Under review.
   * 
   * @example
   * SUCCEED
   */
  domainNameVerificationStatus?: string;
  /**
   * @remarks
   * The reason for the domain name real-name verification failure.
   * 
   * @example
   * Review failed. The registrant (Chinese) field must contain Chinese characters
   */
  failReason?: string;
  static names(): { [key: string]: string } {
    return {
      date: 'Date',
      domainNameVerificationStatus: 'DomainNameVerificationStatus',
      failReason: 'FailReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
      domainNameVerificationStatus: 'string',
      failReason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryFailReasonForDomainRealNameVerificationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of reasons for domain name real-name verification failures.
   */
  data?: QueryFailReasonForDomainRealNameVerificationResponseBodyData[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 1F1BA893-AD33-4248-8CB8-1657E3733052
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': QueryFailReasonForDomainRealNameVerificationResponseBodyData },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

