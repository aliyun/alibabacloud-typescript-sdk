// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDigitalSignOrderRequest extends $dara.Model {
  /**
   * @remarks
   * Optional.
   * 
   * @example
   * example
   */
  extendMessage?: string;
  /**
   * @remarks
   * The qualification information. This parameter is required when you create a signature. It is also required when you update a signature and change the qualification information.
   * - qualificationCompanyName: the enterprise name. Only the middle dot (·), Chinese brackets (【】 and （）), English parentheses (()), and spaces are supported. Other symbols or number-only names are not allowed. The length cannot exceed 150 characters.
   * - qualificationOrganizationCode: the unified social credit code of the enterprise. Only an 18-character unified social credit code consisting of digits and uppercase or lowercase English letters is supported.
   * - qualificationAdminName: the name of the handler (in Chinese) or the legal representative.
   * - qualificationAdminIDCard: the ID card number of the handler. Only 18-character ID card numbers consisting of digits and letters are supported.
   * - qualificationLegalPersonName: the name of the legal representative or the handler.
   * - qualificationLegalPersonIDCard: the ID card number of the legal representative. Only 18-character ID card numbers consisting of digits and letters are supported.
   * 
   * @example
   * {
   *   "qualificationCompanyName": "Ali Aba",
   *   "qualificationOrganizationCode": "91330106MA2A0XABCD",
   *   "qualificationLegalPersonName": "Zhang San",
   *   "qualificationLegalPersonIDCard": "110105199001011234",
   *   "qualificationAdminName": "Li Si",
   *   "qualificationAdminIDCard": "11010519900101****"
   * }
   */
  orderContext?: { [key: string]: any };
  /**
   * @remarks
   * Required. The request type. Specifies the signature management operation to perform based on the enumerated values: create, update, or delete.
   * - UPDATE_DIGITALSMS_SIGN (Update)
   * - DELETE_DIGITALSMS_SIGN (Delete)
   * - CREATE_DIGITALSMS_SIGN (Create)
   * 
   * @example
   * CREATE_DIGITALSMS_SIGN
   */
  orderType?: string;
  ownerId?: number;
  /**
   * @remarks
   * Optional.
   * 
   * @example
   * 41
   */
  qualificationId?: number;
  /**
   * @remarks
   * Optional.
   * 
   * @example
   * 49
   */
  qualificationVersion?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The signature ID. The unique identifier of the signature in the system.
   * 
   * @example
   * 80
   */
  signId?: number;
  /**
   * @remarks
   * The industry type. Valid values:
   * - 0: General.
   * - 1: E-commerce retail.
   * This parameter is required when you create or update a signature. It is optional when you delete a signature.
   * 
   * @example
   * 0
   */
  signIndustry?: number;
  /**
   * @remarks
   * The signature name. This parameter is required when you create, update, or delete a signature.
   * 1. The signature name can contain only Chinese characters, a combination of Chinese and English characters, a combination of Chinese characters and numbers, or a combination of English characters and numbers. The length must be 2 to 16 characters.
   * 2. Input limits:
   * - Special characters are not allowed, including but not limited to $, &, %, #, @, !, ^, *, (, ), _, +, -, =, {, }, [, ], |, ;, :, \", ", <, >, ,, ., /, ?, ~, and `.
   * - Names containing only English letters are not supported.
   * - Names containing only numbers are not supported. Spaces are strictly prohibited, including single or multiple consecutive spaces.
   * - Emojis are not allowed.
   * 
   * @example
   * 阿里云商城
   */
  signName?: string;
  /**
   * @remarks
   * The signature source. Valid values:
   * - 0: Enterprise or institution.
   * - 2: App.
   * - 4: E-commerce or flagship store.
   * - 5: Trademark name.
   * This parameter is required when you create or update a signature. It is optional when you delete a signature.
   * 
   * @example
   * 0
   */
  signSource?: number;
  /**
   * @remarks
   * Optional.
   * 
   * @example
   * 110000001750080
   */
  submitter?: string;
  static names(): { [key: string]: string } {
    return {
      extendMessage: 'ExtendMessage',
      orderContext: 'OrderContext',
      orderType: 'OrderType',
      ownerId: 'OwnerId',
      qualificationId: 'QualificationId',
      qualificationVersion: 'QualificationVersion',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      signId: 'SignId',
      signIndustry: 'SignIndustry',
      signName: 'SignName',
      signSource: 'SignSource',
      submitter: 'Submitter',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extendMessage: 'string',
      orderContext: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      orderType: 'string',
      ownerId: 'number',
      qualificationId: 'number',
      qualificationVersion: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      signId: 'number',
      signIndustry: 'number',
      signName: 'string',
      signSource: 'number',
      submitter: 'string',
    };
  }

  validate() {
    if(this.orderContext) {
      $dara.Model.validateMap(this.orderContext);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

