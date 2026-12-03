// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AssumeUserInfo extends $dara.Model {
  /**
   * @remarks
   * The AccessKey ID of the temporary access credential.
   * 
   * @example
   * STS.L4aBSCSJVMuKg5U1****
   */
  accessKeyId?: string;
  /**
   * @remarks
   * The ID of the assumed user.
   * 
   * @example
   * 123456***
   */
  id?: string;
  /**
   * @remarks
   * The temporary security token.
   * 
   * @example
   * CAISggJ1q6Ft5B2yf***************aAaDf+bmceH2MNtNe9XtmTXJytadQ2T0RT8uOA+4kSypOPxSHjdjmnQjbdA/Q9MyNtTErQ/m45RNsg==
   */
  securityToken?: string;
  /**
   * @remarks
   * The identity type of the assumed user.
   * 
   * @example
   * C
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      accessKeyId: 'AccessKeyId',
      id: 'Id',
      securityToken: 'SecurityToken',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessKeyId: 'string',
      id: 'string',
      securityToken: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

