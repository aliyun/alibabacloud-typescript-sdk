// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSamlIdpMetadataResponseBody extends $dara.Model {
  /**
   * @remarks
   * The queried SAML IdP metadata.
   * 
   * @example
   * &lt;EntityDescriptor ID********Descriptor&gt;
   */
  data?: string;
  /**
   * @remarks
   * The unique identifier of the API request.
   * 
   * @example
   * A87DBB05-653A-5E4B-B72B-5F4A1E07****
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

