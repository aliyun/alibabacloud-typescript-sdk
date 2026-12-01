// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RevokeRoleFromUsersRequest extends $dara.Model {
  /**
   * @remarks
   * The ARN of the role.
   * 
   * @example
   * acs:emr::w-7e0fdfd197728bfe:role/Owner
   */
  roleArn?: string;
  /**
   * @remarks
   * The list of user ARNs.
   * 
   * @example
   * ["acs:emr::w-7e0fdfd197728bfe:member/300890999414063773","acs:emr::w-7e0fdfd197728bfe:member/200447151544399331"]
   */
  userArns?: string[];
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      roleArn: 'roleArn',
      userArns: 'userArns',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      roleArn: 'string',
      userArns: { 'type': 'array', 'itemType': 'string' },
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.userArns)) {
      $dara.Model.validateArray(this.userArns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

