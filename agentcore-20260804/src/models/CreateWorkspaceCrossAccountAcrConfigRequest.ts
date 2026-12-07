// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkspaceCrossAccountAcrConfigRequestBody extends $dara.Model {
  /**
   * @remarks
   * The ACR Enterprise instance ID of the account that owns the image. The instance must be in the same region as the current workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * cri-example
   */
  instanceId?: string;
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
      instanceId: 'instanceId',
      pullRoleArn: 'pullRoleArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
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

export class CreateWorkspaceCrossAccountAcrConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the ACR Enterprise instance ID and RAM pull role ARN of the account that owns the image for shared use in the current workspace.
   * 
   * This parameter is required.
   */
  body?: CreateWorkspaceCrossAccountAcrConfigRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateWorkspaceCrossAccountAcrConfigRequestBody,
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

