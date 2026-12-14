// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryFailReasonForRegistrantProfileRealNameVerificationResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The date of the verification. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2017-03-17 11:08:02
   */
  date?: string;
  /**
   * @remarks
   * The reason for the real-name verification failure.
   * 
   * For more information about how to handle a real-name verification failure, see [Reasons for real-name verification failures and solutions](https://help.aliyun.com/document_detail/35885.html).
   * 
   * @example
   * Unqualified electronic information verification of the identity document
   */
  failReason?: string;
  static names(): { [key: string]: string } {
    return {
      date: 'Date',
      failReason: 'FailReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      date: 'string',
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

export class QueryFailReasonForRegistrantProfileRealNameVerificationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of reasons for the real-name verification failure.
   */
  data?: QueryFailReasonForRegistrantProfileRealNameVerificationResponseBodyData[];
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 548C407F-AEA2-4B5D-90DF-EC11EBB1D76F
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
      data: { 'type': 'array', 'itemType': QueryFailReasonForRegistrantProfileRealNameVerificationResponseBodyData },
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

