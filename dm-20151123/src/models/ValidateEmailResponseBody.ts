// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidateEmailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The domain part of the email address parsed through syntax validation. The value is converted to lowercase.
   * 
   * @example
   * yyy.com
   */
  domainPart?: string;
  /**
   * @remarks
   * Indicates whether the request has been transferred to the server-side asynchronous processing workflow.
   * 
   * @example
   * false
   */
  isAsync?: boolean;
  /**
   * @remarks
   * Indicates whether the address is a free email address.
   * 
   * @example
   * true
   */
  isFreeMail?: boolean;
  /**
   * @remarks
   * The local part of the email address parsed through syntax validation. The value is converted to lowercase and the plus sign part is removed.
   * 
   * @example
   * bsldzpdfugo734
   */
  localPart?: string;
  /**
   * @remarks
   * The email provider category of the address.
   * 
   * @example
   * Gmail
   */
  provider?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * xxxx-xxxx-xxxx-xxxx
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the validated email address.
   * 
   * This parameter is required.
   * 
   * @example
   * VALID
   */
  status?: string;
  /**
   * @remarks
   * The substatus of the validated email address, which provides a detailed description of the status.
   * 
   * This parameter is required.
   * 
   * @example
   * UNSPECIFIED
   */
  subStatus?: string;
  static names(): { [key: string]: string } {
    return {
      domainPart: 'DomainPart',
      isAsync: 'IsAsync',
      isFreeMail: 'IsFreeMail',
      localPart: 'LocalPart',
      provider: 'Provider',
      requestId: 'RequestId',
      status: 'Status',
      subStatus: 'SubStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainPart: 'string',
      isAsync: 'boolean',
      isFreeMail: 'boolean',
      localPart: 'string',
      provider: 'string',
      requestId: 'string',
      status: 'string',
      subStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

