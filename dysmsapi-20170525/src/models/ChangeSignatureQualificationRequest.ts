// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChangeSignatureQualificationRequest extends $dara.Model {
  /**
   * @remarks
   * The authorization letter ID.
   * 
   * @example
   * 1000********1234
   */
  authorizationLetterId?: number;
  ownerId?: number;
  /**
   * @remarks
   * The qualification ID returned when you applied for the qualification. You can obtain the qualification ID of the current account on the [Qualification Management](https://dysms.console.aliyun.com/domestic/text/qualification) page in the China SMS section of the console.
   * 
   * This parameter is required.
   * 
   * @example
   * 1*****2
   */
  qualificationId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The SMS signature.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud.
   */
  signatureName?: string;
  static names(): { [key: string]: string } {
    return {
      authorizationLetterId: 'AuthorizationLetterId',
      ownerId: 'OwnerId',
      qualificationId: 'QualificationId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      signatureName: 'SignatureName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorizationLetterId: 'number',
      ownerId: 'number',
      qualificationId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      signatureName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

