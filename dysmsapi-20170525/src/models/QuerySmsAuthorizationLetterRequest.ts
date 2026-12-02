// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySmsAuthorizationLetterRequest extends $dara.Model {
  /**
   * @remarks
   * The list of authorization letter IDs.
   */
  authorizationLetterIdList?: number[];
  /**
   * @remarks
   * The unified social credit code of the authorizing party. The length cannot exceed 150 characters.
   * 
   * @example
   * 9****************A
   */
  organizationCode?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The signature name. If the authorization scope includes multiple signatures when you create the authorization letter, the authorization letters that contain this signature are returned.
   * 
   * @example
   * Cainiao Network
   */
  signName?: string;
  /**
   * @remarks
   * The review status of the authorization letter, which is related to the signature review status. Valid values:
   * - **INT**: Pending review. The authorization letter is created and enters the review process after you submit a signature application.
   * - **PASSED**: Approved. When a signature in the authorized signature scope of the authorization letter is approved, the status of the authorization letter changes to PASSED.
   * 
   * @example
   * PASSED
   */
  state?: string;
  /**
   * @remarks
   * The availability status of the authorization letter, which is related to the validity period of the authorization letter. Valid values:
   * 
   * - **VALID**: Available. The authorization letter is within its validity period.
   * - **INVALID**: Unavailable. The authorization letter has expired.
   * 
   * @example
   * VALID
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      authorizationLetterIdList: 'AuthorizationLetterIdList',
      organizationCode: 'OrganizationCode',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      signName: 'SignName',
      state: 'State',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorizationLetterIdList: { 'type': 'array', 'itemType': 'number' },
      organizationCode: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      signName: 'string',
      state: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.authorizationLetterIdList)) {
      $dara.Model.validateArray(this.authorizationLetterIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

