// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCertMatchStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the certificate and private key match.
   * 
   * @example
   * false
   */
  matchStatus?: boolean;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-6B19****5EB0
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      matchStatus: 'MatchStatus',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      matchStatus: 'boolean',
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

