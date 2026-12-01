// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveMemberRequest extends $dara.Model {
  /**
   * @remarks
   * The ARN of the user.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:emr::w-7e0fdfd197728bfe:member/300890999414063773
   */
  memberArn?: string;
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
      memberArn: 'memberArn',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      memberArn: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

