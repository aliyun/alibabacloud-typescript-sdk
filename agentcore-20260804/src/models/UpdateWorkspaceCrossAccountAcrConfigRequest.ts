// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWorkspaceCrossAccountAcrConfigRequestBody extends $dara.Model {
  /**
   * @remarks
   * The original credential obtained from the associated agent list during user confirmation. This parameter is required even if the number of associated agents is zero.
   * 
   * This parameter is required.
   * 
   * @example
   * opaque-confirmation
   */
  impactToken?: string;
  /**
   * @remarks
   * The RAM pull role ARN of the account that owns the image. The role must trust agentcore.aliyuncs.com and have permissions to query the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::1234567890123456:role/acr-pull
   */
  pullRoleArn?: string;
  static names(): { [key: string]: string } {
    return {
      impactToken: 'impactToken',
      pullRoleArn: 'pullRoleArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      impactToken: 'string',
      pullRoleArn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateWorkspaceCrossAccountAcrConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specify the new RAM pull role ARN and pass the impactToken obtained when the user confirms the list of associated agents. This credential must be provided even if the list is empty.
   * 
   * This parameter is required.
   */
  body?: UpdateWorkspaceCrossAccountAcrConfigRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: UpdateWorkspaceCrossAccountAcrConfigRequestBody,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

