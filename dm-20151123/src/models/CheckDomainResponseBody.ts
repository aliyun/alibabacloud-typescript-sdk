// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckDomainResponseBody extends $dara.Model {
  /**
   * @remarks
   * The domain name status. Indicates whether the verification is successful. Valid values:
   * - **1**: Unavailable. The verification failed.
   * - **Other than 1**: Available. The verification succeeded. For historical reasons, the actual returned value may be 0, 2, 3, or 4. Any value other than 1 indicates that the verification succeeded.
   * 
   * @example
   * 1
   */
  domainStatus?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F0B82E83-A1D9-4FE6-97D2-F4B231F80B02
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      domainStatus: 'DomainStatus',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domainStatus: 'number',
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

