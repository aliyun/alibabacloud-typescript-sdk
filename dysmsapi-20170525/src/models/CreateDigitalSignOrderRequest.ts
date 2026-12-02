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
   * The qualification information. This parameter is required when you create a signature. It is also required when you update a signature and need to change the qualification information.
   * - qualificationCompanyName: the enterprise name. Only the middle dot (·), Chinese brackets ([], ()), English parentheses (()), and spaces are supported. Other symbols or pure numbers are not allowed. The length cannot exceed 150 characters.
   * - qualificationOrganizationCode: the unified social credit code of the enterprise (18 digits). Only the 18-digit code consisting of numbers and uppercase or lowercase English letters is supported.
   * - qualificationAdminName: the name of the handler (in Chinese) or the legal representative.
   * - qualificationAdminIDCard: the ID card number of the handler (18 digits). Only ID cards are supported. The data validation format is the ID card format (18 digits consisting of numbers and letters).
   * - qualificationLegalPersonName: the name of the legal representative or the handler.
   * - qualificationLegalPersonIDCard: the ID card number (18 digits). Only ID cards are supported. The data validation format is the ID card format (18 digits consisting of numbers and letters).
   * 
   * @example
   * {
   *   "qualificationCompanyName": "Alibaba",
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
   * Required. The request type. Specifies the operation to perform on the signature based on the enumerated values. Valid values:
   * - UPDATE_DIGITALSMS_SIGN: Updates the signature.
   * - DELETE_DIGITALSMS_SIGN: Deletes the signature.
   * - CREATE_DIGITALSMS_SIGN: Creates the signature.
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
   * The signature ID, which is the unique identifier of the signature in the system.
   * 
   * @example
   * 80
   */
  signId?: number;
  /**
   * @remarks
   * The industry type. This parameter is required when you create or update a signature, and is optional when you delete a signature. Valid values:
   * - 0: GENERAL.
   * - 1: ECOMMERCE.
   * 
   * @example
   * 0
   */
  signIndustry?: number;
  /**
   * @remarks
   * The signature name. This parameter is required when you create, update, or delete a signature.
   * 
   * 1. Only pure Chinese, Chinese and English, Chinese and numbers, or English and numbers are supported. The length must be 2 to 16 characters.
   * 
   * 2. Input limits:
   * - Special characters are not allowed, including but not limited to "$, &, %, #, @, !, ^, *, (, ), _, +, -, =, {, }, [, ], |, , :, \", ", <, >, ,, ., /, ?, ~, semicolon, and `".
   * - Pure English letters are not supported.
   * - Pure numbers are not supported. Spaces are strictly prohibited, whether single or multiple consecutive spaces.
   * - Emojis are not allowed.
   * 
   * @example
   * Alibaba Cloud Mall
   */
  signName?: string;
  /**
   * @remarks
   * The signature source. This parameter is required when you create or update a signature, and is optional when you delete a signature. Valid values:
   * - 0: enterprise or institution.
   * - 2: app.
   * - 4: e-commerce or flagship store.
   * - 5: trademark name.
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

