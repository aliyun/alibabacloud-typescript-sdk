// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAtiRegistrantRequest extends $dara.Model {
  /**
   * @remarks
   * The country.
   * 
   * @example
   * China
   */
  cc?: string;
  /**
   * @remarks
   * The city.
   * 
   * @example
   * Hangzhou
   */
  city?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must make sure that the token is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * If you do not specify this parameter, the system automatically uses the RequestId of the API request as the client token. The RequestId of each API request may be different.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiIsInR5cC.....
   */
  clientToken?: string;
  /**
   * @remarks
   * The identity document number of the registrant. The number cannot exceed 50 characters in length.
   * 
   * @example
   * 11011239900307663x
   */
  documentCode?: string;
  /**
   * @remarks
   * The Base64-encoded image of the identity document of the registrant. The original file size must be 50 KB to 3 MB.
   * 
   * @example
   * Identity document image
   */
  documentImage?: string;
  /**
   * @remarks
   * The type of the identity document of the registrant. For more information, see the appendix for identity document types.
   * 
   * @example
   * SFZ
   */
  documentType?: string;
  /**
   * @remarks
   * The email address. The email address cannot exceed 300 characters in length.
   * 
   * @example
   * example@example.com
   */
  email?: string;
  /**
   * @remarks
   * The name of the registrant. The name cannot exceed 255 characters in length.
   * 
   * @example
   * John Doe
   */
  name?: string;
  /**
   * @remarks
   * The phone number of the registrant. The phone number cannot exceed 128 characters in length. If the country is China, the area code for non-mobile phone numbers must match the city.
   * 
   * @example
   * 13112345678
   */
  phone?: string;
  /**
   * @remarks
   * The ID of the real-name registrant.
   * 
   * @example
   * 2072277378616354816
   */
  registrantId?: string;
  /**
   * @remarks
   * The state.
   * 
   * @example
   * Zhejiang Province
   */
  state?: string;
  /**
   * @remarks
   * The street.
   * 
   * @example
   * XX District, XX Street
   */
  street?: string;
  static names(): { [key: string]: string } {
    return {
      cc: 'Cc',
      city: 'City',
      clientToken: 'ClientToken',
      documentCode: 'DocumentCode',
      documentImage: 'DocumentImage',
      documentType: 'DocumentType',
      email: 'Email',
      name: 'Name',
      phone: 'Phone',
      registrantId: 'RegistrantId',
      state: 'State',
      street: 'Street',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cc: 'string',
      city: 'string',
      clientToken: 'string',
      documentCode: 'string',
      documentImage: 'string',
      documentType: 'string',
      email: 'string',
      name: 'string',
      phone: 'string',
      registrantId: 'string',
      state: 'string',
      street: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

